import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import {
  createDecision,
  extractLearnedRule,
  listDecisions,
  updateOutcome,
} from '../services/decision.service.js';

const PhaseEnum = z.enum(['mineracao', 'hipotese', 'teste', 'financeiro', 'geral']);
const CategoryEnum = z.enum([
  'threshold',
  'diagnostic',
  'risk',
  'creative',
  'supplier',
  'pricing',
  'other',
]);

const ListQuery = z.object({
  phase: PhaseEnum.optional(),
  category: CategoryEnum.optional(),
  decision_maker: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(500).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

const CreateBody = z
  .object({
    decision_maker: z.string().min(1),
    product: z.string().optional().nullable(),
    phase: PhaseEnum.optional(),
    situation: z.string().min(1),
    ai_suggestion: z.string().min(1),
    human_decision: z.string().min(1),
    agreed: z.boolean(),
    reason: z.string().optional().nullable(),
    category: CategoryEnum.optional(),
    confidence_score: z.number().int().min(0).max(100).optional(),
    metrics_before: z.record(z.unknown()).optional().nullable(),
  })
  .refine((d) => d.agreed || !!d.reason, {
    message: 'reason obrigatorio quando agreed=false',
    path: ['reason'],
  });

const OutcomeBody = z.object({
  outcome: z.string().min(1),
  metrics_after: z.record(z.unknown()).optional().nullable(),
});

export async function decisionsRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/decisions', async (req) => {
    const params = ListQuery.parse(req.query);
    return listDecisions(params);
  });

  app.post('/api/decisions', async (req, reply) => {
    const body = CreateBody.parse(req.body);
    const decision = await createDecision(body);
    if (!decision.agreed) {
      await extractLearnedRule(decision.id);
    }
    reply.status(201).send(decision);
  });

  app.patch('/api/decisions/:id/outcome', async (req, reply) => {
    const { id } = z.object({ id: z.coerce.number().int() }).parse(req.params);
    const body = OutcomeBody.parse(req.body);
    const decision = await updateOutcome(id, body.outcome, body.metrics_after ?? null);
    if (!decision) {
      reply.status(404).send({ error: 'NotFound', message: `decision ${id} nao existe` });
      return;
    }
    return decision;
  });
}
