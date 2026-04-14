import { query } from '@agents-dsj/database';
import type { ApprovalItem, ApprovalStatus, Role } from '../types/index.js';

export async function listPending(role?: Role): Promise<ApprovalItem[]> {
  const params: unknown[] = [];
  let where = `WHERE status = 'pending'`;
  if (role) {
    params.push(role);
    where += ` AND role_required = $${params.length}`;
  }
  const { rows } = await query<ApprovalItem>(
    `SELECT * FROM approval_queue ${where} ORDER BY created_at ASC`,
    params,
  );
  return rows;
}

export interface CreateApprovalInput {
  flow: string;
  decision_key: string;
  role_required: Role;
  product?: string;
  context?: string;
  ai_output?: Record<string, unknown>;
}

export async function createApproval(input: CreateApprovalInput): Promise<ApprovalItem> {
  const { rows } = await query<ApprovalItem>(
    `
    INSERT INTO approval_queue (flow, decision_key, role_required, product, context, ai_output)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
    `,
    [
      input.flow,
      input.decision_key,
      input.role_required,
      input.product ?? null,
      input.context ?? null,
      input.ai_output ? JSON.stringify(input.ai_output) : null,
    ],
  );
  return rows[0]!;
}

export interface DecideInput {
  status: Exclude<ApprovalStatus, 'pending'>;
  decided_by: string;
  adjustment_notes?: string;
}

export async function decide(id: number, input: DecideInput): Promise<ApprovalItem | null> {
  if (input.status === 'declined' && !input.adjustment_notes) {
    throw new Error('adjustment_notes (reason) e obrigatorio ao rejeitar');
  }
  const { rows } = await query<ApprovalItem>(
    `
    UPDATE approval_queue
       SET status = $2,
           decided_by = $3,
           decided_at = NOW(),
           adjustment_notes = $4
     WHERE id = $1
     RETURNING *
    `,
    [id, input.status, input.decided_by, input.adjustment_notes ?? null],
  );
  return rows[0] ?? null;
}
