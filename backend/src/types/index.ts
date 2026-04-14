export * from '@agents-dsj/database/schema';

export interface PaginationQuery {
  limit?: number;
  offset?: number;
}

export interface ApiError {
  error: string;
  message: string;
  details?: unknown;
}

/** P&L por produto (spec secao 3). */
export interface PnL {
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
  lucro_liquido: number;
  margem_liquida_pct: number;
}

export interface Kpis {
  cpa: number;
  roas: number;
  ticket_medio: number;
  markup: number;
  break_even_cpa: number;
  cac_ltv_ratio: number | null;
  chargeback_rate_pct: number;
  refund_rate_pct: number;
}

export interface DesescaladaTrigger {
  rule_id: number;
  metric: string;
  condition: string;
  value: string;
  period: string | null;
  action: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  triggered_value: number | string;
}
