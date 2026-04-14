import { query } from '@agents-dsj/database';
import type { Decision } from '../types/index.js';

export interface CreateDecisionInput {
  decision_maker: string;
  product?: string | null;
  phase?: Decision['phase'];
  situation: string;
  ai_suggestion: string;
  human_decision: string;
  agreed: boolean;
  reason?: string | null;
  category?: Decision['category'];
  confidence_score?: number;
  metrics_before?: Record<string, unknown> | null;
}

export async function listDecisions(filters: {
  phase?: Decision['phase'];
  category?: Decision['category'];
  decision_maker?: string;
  limit?: number;
  offset?: number;
}): Promise<Decision[]> {
  const conditions: string[] = [];
  const params: unknown[] = [];
  if (filters.phase) {
    params.push(filters.phase);
    conditions.push(`phase = $${params.length}`);
  }
  if (filters.category) {
    params.push(filters.category);
    conditions.push(`category = $${params.length}`);
  }
  if (filters.decision_maker) {
    params.push(filters.decision_maker);
    conditions.push(`decision_maker = $${params.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const limit = Math.min(Number(filters.limit ?? 100), 500);
  const offset = Number(filters.offset ?? 0);
  const sql = `
    SELECT * FROM decisions
    ${where}
    ORDER BY timestamp DESC
    LIMIT ${limit} OFFSET ${offset}
  `;
  const { rows } = await query<Decision>(sql, params);
  return rows;
}

export async function createDecision(input: CreateDecisionInput): Promise<Decision> {
  if (!input.agreed && !input.reason) {
    throw new Error('reason e obrigatorio quando agreed=false (spec secao 4 fluxo de aprendizado)');
  }
  const { rows } = await query<Decision>(
    `
    INSERT INTO decisions (
      decision_maker, product, phase, situation, ai_suggestion, human_decision,
      agreed, reason, category, confidence_score, metrics_before
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING *
    `,
    [
      input.decision_maker,
      input.product ?? null,
      input.phase ?? null,
      input.situation,
      input.ai_suggestion,
      input.human_decision,
      input.agreed,
      input.reason ?? null,
      input.category ?? null,
      input.confidence_score ?? 0,
      input.metrics_before ? JSON.stringify(input.metrics_before) : null,
    ],
  );
  return rows[0]!;
}

export async function updateOutcome(
  id: number,
  outcome: string,
  metricsAfter: Record<string, unknown> | null,
): Promise<Decision | null> {
  const { rows } = await query<Decision>(
    `
    UPDATE decisions
       SET outcome = $2,
           metrics_after = $3
     WHERE id = $1
     RETURNING *
    `,
    [id, outcome, metricsAfter ? JSON.stringify(metricsAfter) : null],
  );
  return rows[0] ?? null;
}

/**
 * Fluxo de aprendizado: quando uma decisao registra discordancia (agreed=false + reason),
 * este helper extrai uma regra candidata para inserir em `rules` com source='learned'.
 */
export async function extractLearnedRule(decisionId: number): Promise<void> {
  const { rows } = await query<Decision>('SELECT * FROM decisions WHERE id = $1', [decisionId]);
  const d = rows[0];
  if (!d || d.agreed || !d.reason) return;
  await query(
    `
    INSERT INTO rules (metric, condition, value, period, action, severity, source, source_decision_id)
    VALUES ($1, $2, $3, $4, $5, $6, 'learned', $7)
    `,
    [
      d.category ?? 'other',
      'override',
      d.reason.slice(0, 50),
      null,
      d.human_decision,
      'medium',
      d.id,
    ],
  );
}
