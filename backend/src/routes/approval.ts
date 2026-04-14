import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { createApproval, decide, listPending } from '../services/approval.service.js';

const RoleEnum = z.enum(['head_geral', 'head_ops', 'head_mkt', 'designer', 'coord_pos']);
const StatusEnum = z.enum(['approved', 'declined', 'adjust']);

const CreateBody = z.object({
  flow: z.string().min(1),
  decision_key: z.string().min(1),
  role_required: RoleEnum,
  product: z.string().optional(),
  context: z.string().optional(),
  ai_output: z.record(z.unknown()).optional(),
});

const DecideBody = z
  .object({
    status: StatusEnum,
    decided_by: z.string().min(1),
    adjustment_notes: z.string().optional(),
  })
  .refine((d) => d.status !== 'declined' || !!d.adjustment_notes, {
    message: 'adjustment_notes obrigatorio ao rejeitar',
    path: ['adjustment_notes'],
  });

export async function approvalRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/approval', async (req) => {
    const { role } = z.object({ role: RoleEnum.optional() }).parse(req.query);
    return listPending(role);
  });

  app.post('/api/approval', async (req, reply) => {
    const body = CreateBody.parse(req.body);
    const item = await createApproval(body);
    reply.status(201).send(item);
  });

  app.patch('/api/approval/:id', async (req, reply) => {
    const { id } = z.object({ id: z.coerce.number().int() }).parse(req.params);
    const body = DecideBody.parse(req.body);
    const item = await decide(id, body);
    if (!item) {
      reply.status(404).send({ error: 'NotFound', message: `approval ${id} nao existe` });
      return;
    }
    return item;
  });
}
