import type { FastifyInstance } from 'fastify';
import { query } from '@agents-dsj/database';
import { z } from 'zod';
import type { StoreGateItem, Role } from '../types/index.js';

const UpdateBody = z.object({
  approved: z.boolean(),
  approved_by: z.string().min(1),
});

export async function storeGateRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/store-gate', async () => {
    const { rows } = await query<StoreGateItem>('SELECT * FROM store_gate ORDER BY category, id');
    const grouped: Record<string, StoreGateItem[]> = {};
    for (const item of rows) {
      grouped[item.category] ??= [];
      grouped[item.category]!.push(item);
    }
    return grouped;
  });

  app.get('/api/store-gate/check', async () => {
    const { rows } = await query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM store_gate WHERE approved = FALSE`,
    );
    const pending = Number(rows[0]?.count ?? 0);
    return { all_approved: pending === 0, pending_count: pending };
  });

  app.patch('/api/store-gate/:id', async (req, reply) => {
    const { id } = z.object({ id: z.string().min(1) }).parse(req.params);
    const body = UpdateBody.parse(req.body);

    // Verifica se o approver tem permissao (role do header bate com approver do item)
    const { rows: current } = await query<StoreGateItem>(
      'SELECT * FROM store_gate WHERE id = $1',
      [id],
    );
    const item = current[0];
    if (!item) {
      reply.status(404).send({ error: 'NotFound', message: `gate item ${id} nao existe` });
      return;
    }
    const userRole = (req as { userRole?: Role }).userRole;
    if (userRole && userRole !== item.approver) {
      reply.status(403).send({
        error: 'Forbidden',
        message: `apenas ${item.approver} pode aprovar este item`,
      });
      return;
    }

    const { rows } = await query<StoreGateItem>(
      `
      UPDATE store_gate
         SET approved = $2,
             approved_by = $3,
             approved_at = CASE WHEN $2 THEN NOW() ELSE NULL END
       WHERE id = $1
       RETURNING *
      `,
      [id, body.approved, body.approved_by],
    );
    return rows[0];
  });
}
