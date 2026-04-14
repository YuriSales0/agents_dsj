/**
 * Tipos TypeScript espelhando o schema SQL.
 * Fonte: /docs/SPEC.md secao 4.
 */

export type Phase = 'mineracao' | 'hipotese' | 'teste' | 'financeiro' | 'geral';

export type DecisionCategory =
  | 'threshold'
  | 'diagnostic'
  | 'risk'
  | 'creative'
  | 'supplier'
  | 'pricing'
  | 'other';

export type Severity = 'critical' | 'high' | 'medium' | 'low';

export type RuleSource = 'manual' | 'learned';

export type ApprovalStatus = 'pending' | 'approved' | 'declined' | 'adjust';

export type GateCategory = 'ui_ux' | 'compliance' | 'config' | 'final';

/** Perfis (roles) com permissao de decisao/aprovacao. */
export type Role =
  | 'head_geral'
  | 'head_ops'
  | 'head_mkt'
  | 'designer'
  | 'coord_pos';

export interface Decision {
  id: number;
  timestamp: string;
  decision_maker: string;
  product: string | null;
  phase: Phase | null;
  situation: string;
  ai_suggestion: string;
  human_decision: string;
  agreed: boolean;
  reason: string | null;
  outcome: string | null;
  metrics_before: Record<string, unknown> | null;
  metrics_after: Record<string, unknown> | null;
  learned_rule: string | null;
  category: DecisionCategory | null;
  confidence_score: number;
}

export interface Rule {
  id: number;
  metric: string;
  condition: string;
  value: string;
  period: string | null;
  action: string;
  severity: Severity | null;
  source: RuleSource | null;
  source_decision_id: number | null;
  approved_by: string | null;
  times_applied: number;
  times_overridden: number;
  accuracy: string;
  auto_approved: boolean;
  active: boolean;
  created_at: string;
}

export interface ApprovalItem {
  id: number;
  flow: string;
  decision_key: string;
  role_required: Role;
  product: string | null;
  context: string | null;
  ai_output: Record<string, unknown> | null;
  status: ApprovalStatus;
  decided_by: string | null;
  decided_at: string | null;
  adjustment_notes: string | null;
  created_at: string;
}

export interface StoreGateItem {
  id: string;
  label: string;
  category: GateCategory;
  approver: Role;
  approved: boolean;
  approved_at: string | null;
  approved_by: string | null;
}
