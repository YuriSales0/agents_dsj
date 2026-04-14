import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import {
  calculateKpis,
  calculatePnL,
  checkDesescaladaTriggers,
} from '../services/financial.service.js';

const PnLBody = z.object({
  produto: z.string().min(1),
  periodo: z.object({ from: z.string(), to: z.string() }),
  receita_bruta: z.number(),
  custo_produto: z.number(),
  frete_fornecedor: z.number(),
  frete_cliente: z.number(),
  taxa_gateway: z.number(),
  gasto_ads: z.number(),
  reembolsos: z.number(),
  chargebacks: z.number(),
  embalagem: z.number(),
  taxa_plataforma: z.number(),
});

const KpisBody = z.object({
  gasto_ads: z.number(),
  receita: z.number(),
  pedidos: z.number(),
  custo_total_unitario: z.number(),
  margem_bruta_unitaria: z.number(),
  chargebacks: z.number(),
  reembolsos: z.number(),
  ltv: z.number().optional(),
});

const DesescaladaBody = KpisBody.extend({
  margem_liquida_pct: z.number().optional(),
  conv_pagina_pct: z.number().optional(),
});

export async function financialRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/financial/pnl', async (req) => {
    const body = PnLBody.parse(req.body);
    return calculatePnL(body);
  });

  app.post('/api/financial/kpis', async (req) => {
    const body = KpisBody.parse(req.body);
    return calculateKpis(body);
  });

  app.get('/api/financial/kpis', async () => {
    // Stub: em producao busca MSync + Meta e agrega.
    // Para o desenvolvimento retorna estrutura vazia.
    return {
      cpa: 0,
      roas: 0,
      ticket_medio: 0,
      markup: 0,
      break_even_cpa: 0,
      cac_ltv_ratio: null,
      chargeback_rate_pct: 0,
      refund_rate_pct: 0,
      note: 'Aguardando integracao MSync + Meta',
    };
  });

  app.post('/api/financial/desescalada', async (req) => {
    const body = DesescaladaBody.parse(req.body);
    const kpis = calculateKpis(body);
    const triggers = await checkDesescaladaTriggers({
      ...kpis,
      margem_liquida_pct: body.margem_liquida_pct,
      conv_pagina_pct: body.conv_pagina_pct,
    });
    return { kpis, triggers };
  });
}
