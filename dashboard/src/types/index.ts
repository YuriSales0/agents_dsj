// Mirror backend types. See backend/src/types/index.ts.
export type Role = 'head_geral' | 'head_ops' | 'head_mkt' | 'designer' | 'coord_pos';
export type Phase = 'mineracao' | 'hipotese' | 'teste' | 'financeiro' | 'geral';
export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type GateCategory = 'ui_ux' | 'compliance' | 'config' | 'final';
export type ApprovalStatus = 'pending' | 'approved' | 'declined' | 'adjust';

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
  category: string | null;
  confidence_score: number;
}

export interface Rule {
  id: number;
  metric: string;
  condition: string;
  value: string;
  period: string | null;
  action: string;
  severity: Severity;
  source: 'manual' | 'learned';
  active: boolean;
  accuracy: string;
  times_applied: number;
  times_overridden: number;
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

export type StoreGateByCategory = Record<GateCategory, StoreGateItem[]>;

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
