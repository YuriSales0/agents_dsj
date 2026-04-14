import type { FastifyInstance } from 'fastify';
import { query } from '@agents-dsj/database';
import { z } from 'zod';
import type { Rule } from '../types/index.js';

const SeverityEnum = z.enum(['critical', 'high', 'medium', 'low']);
const SourceEnum = z.enum(['manual', 'learned']);

const CreateRule = z.object({
  metric: z.string().min(1),
  condition: z.string().min(1),
  value: z.string().min(1),
  period: z.string().nullable().optional(),
  action: z.string().min(1),
  severity: SeverityEnum,
  source: SourceEnum.default('manual'),
  approved_by: z.string().optional(),
});

const UpdateRule = z.object({
  action: z.string().optional(),
  severity: SeverityEnum.optional(),
  active: z.boolean().optional(),
  auto_approved: z.boolean().optional(),
  approved_by: z.string().optional(),
});

export async function rulesRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/rules', async (req) => {
    const params = z
      .object({
        active: z.coerce.boolean().optional(),
        severity: SeverityEnum.optional(),
        source: SourceEnum.optional(),
      })
      .parse(req.query);
    const where: string[] = [];
    const values: unknown[] = [];
    if (params.active !== undefined) {
      values.push(params.active);
      where.push(`active = $${values.length}`);
    }
    if (params.severity) {
      values.push(params.severity);
      where.push(`severity = $${values.length}`);
    }
    if (params.source) {
      values.push(params.source);
      where.push(`source = $${values.length}`);
    }
    const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const { rows } = await query<Rule>(
      `SELECT * FROM rules ${clause} ORDER BY severity, id`,
      values,
    );
    return rows;
  });

  app.post('/api/rules', async (req, reply) => {
    const body = CreateRule.parse(req.body);
    const { rows } = await query<Rule>(
      `
      INSERT INTO rules (metric, condition, value, period, action, severity, source, approved_by)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
      `,
      [
        body.metric,
        body.condition,
        body.value,
        body.period ?? null,
        body.action,
        body.severity,
        body.source,
        body.approved_by ?? null,
      ],
    );
    reply.status(201).send(rows[0]);
  });

  app.patch('/api/rules/:id', async (req, reply) => {
    const { id } = z.object({ id: z.coerce.number().int() }).parse(req.params);
    const body = UpdateRule.parse(req.body);
    const sets: string[] = [];
    const values: unknown[] = [];
    for (const [k, v] of Object.entries(body)) {
      if (v === undefined) continue;
      values.push(v);
      sets.push(`${k} = $${values.length}`);
    }
    if (!sets.length) {
      reply.status(400).send({ error: 'BadRequest', message: 'nada para atualizar' });
      return;
    }
    values.push(id);
    const { rows } = await query<Rule>(
      `UPDATE rules SET ${sets.join(', ')} WHERE id = $${values.length} RETURNING *`,
      values,
    );
    if (!rows.length) {
      reply.status(404).send({ error: 'NotFound', message: `rule ${id} nao existe` });
      return;
    }
    return rows[0];
  });

  app.delete('/api/rules/:id', async (req, reply) => {
    const { id } = z.object({ id: z.coerce.number().int() }).parse(req.params);
    await query('DELETE FROM rules WHERE id = $1', [id]);
    reply.status(204).send();
  });
}
