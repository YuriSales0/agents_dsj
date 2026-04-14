import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { createDecision } from '../services/decision.service.js';

const OrderBody = z.object({
  order_id: z.string(),
  product: z.string(),
  amount: z.number(),
  customer: z.unknown().optional(),
});

const ChargebackBody = z.object({
  chargeback_id: z.string(),
  order_id: z.string(),
  amount: z.number(),
  reason: z.string(),
});

const RefundBody = z.object({
  refund_id: z.string(),
  order_id: z.string(),
  amount: z.number(),
  reason: z.string(),
});

const MiningBody = z.object({
  phase: z.literal('mineracao'),
  products: z.unknown(),
});

export async function webhookRoutes(app: FastifyInstance): Promise<void> {
  // MSync: on-order
  app.post('/api/webhooks/on-order', async (req, reply) => {
    const body = OrderBody.parse(req.body);
    req.log.info({ order: body.order_id }, 'webhook on-order');
    reply.status(202).send({ received: true });
  });

  // MSync: on-chargeback
  app.post('/api/webhooks/on-chargeback', async (req, reply) => {
    const body = ChargebackBody.parse(req.body);
    // Chargeback >1.5% e regra critical. Registra decisao para monitoramento.
    await createDecision({
      decision_maker: 'msync_webhook',
      phase: 'financeiro',
      situation: `chargeback recebido: ${body.reason}`,
      ai_suggestion: 'avaliar gatilho de pausa conforme regra chargeback > 1.5%',
      human_decision: 'pendente',
      agreed: false,
      reason: body.reason,
      category: 'risk',
      metrics_before: body as unknown as Record<string, unknown>,
    });
    reply.status(202).send({ received: true });
  });

  // MSync: on-refund
  app.post('/api/webhooks/on-refund', async (req, reply) => {
    const body = RefundBody.parse(req.body);
    req.log.info({ refund: body.refund_id }, 'webhook on-refund');
    reply.status(202).send({ received: true });
  });

  // N8N: mineracao -> notificar dashboard
  app.post('/api/webhooks/mining', async (req, reply) => {
    const body = MiningBody.parse(req.body);
    req.log.info({ phase: body.phase }, 'webhook mining');
    reply.status(202).send({ received: true });
  });
}
