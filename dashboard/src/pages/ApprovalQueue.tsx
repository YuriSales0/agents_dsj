import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';
import type { ApprovalItem, Role } from '../types';
import ApprovalList from '../components/approval-queue/ApprovalList';
import ApprovalDetail from '../components/approval-queue/ApprovalDetail';

const ROLES: Role[] = ['head_geral', 'head_ops', 'head_mkt', 'designer', 'coord_pos'];

export default function ApprovalQueue() {
  const [role, setRole] = useState<Role | ''>('');
  const [selected, setSelected] = useState<ApprovalItem | null>(null);
  const qc = useQueryClient();

  const { data = [], isLoading } = useApi(
    ['approval', role],
    () => api.listApproval(role || undefined),
    { refetchInterval: 15_000 },
  );

  function refresh() {
    qc.invalidateQueries({ queryKey: ['approval'] });
    setSelected(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label className="text-sm text-slate-600">Filtrar por role:</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as Role | '')}
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        >
          <option value="">Todos</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg">
          <div className="px-4 py-3 border-b border-slate-200 font-medium text-slate-800">
            Pendentes ({data.length})
          </div>
          {isLoading ? (
            <div className="p-6 text-sm text-slate-500">Carregando...</div>
          ) : (
            <ApprovalList items={data} onSelect={setSelected} selectedId={selected?.id} />
          )}
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          {selected ? (
            <ApprovalDetail item={selected} onDecided={refresh} />
          ) : (
            <div className="text-sm text-slate-500 text-center py-12">
              Selecione um item para ver detalhes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
