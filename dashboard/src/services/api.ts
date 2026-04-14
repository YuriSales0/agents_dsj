import type {
  ApprovalItem,
  ApprovalStatus,
  Decision,
  Kpis,
  Role,
  Rule,
  StoreGateByCategory,
  StoreGateItem,
} from '../types';

const BASE = '/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'content-type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${body}`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  health: () => request<{ status: string; timestamp: string }>('/health'),

  listDecisions: (q: URLSearchParams = new URLSearchParams()) =>
    request<Decision[]>(`/decisions?${q}`),

  listRules: (q: URLSearchParams = new URLSearchParams()) => request<Rule[]>(`/rules?${q}`),
  updateRule: (id: number, body: Partial<Rule>) =>
    request<Rule>(`/rules/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),

  listApproval: (role?: Role) => {
    const q = new URLSearchParams();
    if (role) q.set('role', role);
    return request<ApprovalItem[]>(`/approval?${q}`);
  },
  decideApproval: (
    id: number,
    body: { status: Exclude<ApprovalStatus, 'pending'>; decided_by: string; adjustment_notes?: string },
  ) => request<ApprovalItem>(`/approval/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),

  getStoreGate: () => request<StoreGateByCategory>('/store-gate'),
  checkStoreGate: () =>
    request<{ all_approved: boolean; pending_count: number }>('/store-gate/check'),
  updateStoreGate: (id: string, body: { approved: boolean; approved_by: string }, role?: Role) =>
    request<StoreGateItem>(`/store-gate/${id}`, {
      method: 'PATCH',
      headers: role ? { 'X-User-Role': role } : undefined,
      body: JSON.stringify(body),
    }),

  getFinancialKpis: () => request<Kpis & { note?: string }>('/financial/kpis'),
};
