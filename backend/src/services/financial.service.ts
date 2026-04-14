import { query } from '@agents-dsj/database';
import type { DesescaladaTrigger, Kpis, PnL, Rule } from '../types/index.js';

export interface PnLInput {
  produto: string;
  periodo: { from: string; to: string };
  receita_bruta: number;
  custo_produto: number;
  frete_fornecedor: number;
  frete_cliente: number;
  taxa_gateway: number;
  gasto_ads: number;
  reembolsos: number;
  chargebacks: number;
  embalagem: number;
  taxa_plataforma: number;
}

/** Template P&L exato da spec secao 3. */
export function calculatePnL(input: PnLInput): PnL {
  const lucro_liquido =
    input.receita_bruta -
    input.custo_produto -
    input.frete_fornecedor -
    input.frete_cliente -
    input.taxa_gateway -
    input.gasto_ads -
    input.reembolsos -
    input.chargebacks -
    input.embalagem -
    input.taxa_plataforma;
  const margem_liquida_pct =
    input.receita_bruta > 0 ? (lucro_liquido / input.receita_bruta) * 100 : 0;
  return {
    ...input,
    lucro_liquido: round2(lucro_liquido),
    margem_liquida_pct: round2(margem_liquida_pct),
  };
}

export interface KpisInput {
  gasto_ads: number;
  receita: number;
  pedidos: number;
  custo_total_unitario: number;
  margem_bruta_unitaria: number;
  chargebacks: number;
  reembolsos: number;
  ltv?: number;
}

export function calculateKpis(input: KpisInput): Kpis {
  const cpa = input.pedidos > 0 ? input.gasto_ads / input.pedidos : 0;
  const roas = input.gasto_ads > 0 ? input.receita / input.gasto_ads : 0;
  const ticket_medio = input.pedidos > 0 ? input.receita / input.pedidos : 0;
  const markup =
    input.custo_total_unitario > 0 ? ticket_medio / input.custo_total_unitario : 0;
  const break_even_cpa = input.margem_bruta_unitaria;
  const cac_ltv_ratio = input.ltv && cpa > 0 ? input.ltv / cpa : null;
  const chargeback_rate_pct =
    input.pedidos > 0 ? (input.chargebacks / input.pedidos) * 100 : 0;
  const refund_rate_pct = input.pedidos > 0 ? (input.reembolsos / input.pedidos) * 100 : 0;
  return {
    cpa: round2(cpa),
    roas: round2(roas),
    ticket_medio: round2(ticket_medio),
    markup: round2(markup),
    break_even_cpa: round2(break_even_cpa),
    cac_ltv_ratio: cac_ltv_ratio !== null ? round2(cac_ltv_ratio) : null,
    chargeback_rate_pct: round2(chargeback_rate_pct),
    refund_rate_pct: round2(refund_rate_pct),
  };
}

/** Avalia KPIs atuais contra as regras ativas e retorna gatilhos de desescalada. */
export async function checkDesescaladaTriggers(
  kpis: Kpis & { margem_liquida_pct?: number; conv_pagina_pct?: number },
): Promise<DesescaladaTrigger[]> {
  const { rows: rules } = await query<Rule>(
    `SELECT * FROM rules WHERE active = TRUE ORDER BY severity`,
  );
  const triggers: DesescaladaTrigger[] = [];
  for (const rule of rules) {
    const triggered = evaluateRule(rule, kpis);
    if (triggered.matched) {
      triggers.push({
        rule_id: rule.id,
        metric: rule.metric,
        condition: rule.condition,
        value: rule.value,
        period: rule.period,
        action: rule.action,
        severity: rule.severity ?? 'medium',
        triggered_value: triggered.value,
      });
    }
  }
  return triggers;
}

function evaluateRule(
  rule: Rule,
  kpis: Kpis & { margem_liquida_pct?: number; conv_pagina_pct?: number },
): { matched: boolean; value: number | string } {
  const metricValue = kpiFromMetric(rule.metric, kpis);
  if (metricValue === null) return { matched: false, value: 'n/a' };
  const threshold = parseFloat(rule.value);
  if (Number.isNaN(threshold)) return { matched: false, value: metricValue };
  switch (rule.condition) {
    case '<':
      return { matched: metricValue < threshold, value: metricValue };
    case '>':
      return { matched: metricValue > threshold, value: metricValue };
    case '<=':
      return { matched: metricValue <= threshold, value: metricValue };
    case '>=':
      return { matched: metricValue >= threshold, value: metricValue };
    default:
      return { matched: false, value: metricValue };
  }
}

function kpiFromMetric(
  metric: string,
  kpis: Kpis & { margem_liquida_pct?: number; conv_pagina_pct?: number },
): number | null {
  const m = metric.toLowerCase();
  if (m === 'roas') return kpis.roas;
  if (m === 'cpa') return kpis.cpa;
  if (m.includes('chargeback')) return kpis.chargeback_rate_pct;
  if (m.includes('reembolso')) return kpis.refund_rate_pct;
  if (m.includes('margem liquida') || m.includes('margem_liquida')) {
    return kpis.margem_liquida_pct ?? null;
  }
  if (m.includes('conversao pagina') || m.includes('conversao_pagina')) {
    return kpis.conv_pagina_pct ?? null;
  }
  return null;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
