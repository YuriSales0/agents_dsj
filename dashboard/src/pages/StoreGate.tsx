import { useQueryClient } from '@tanstack/react-query';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';
import GateChecklist from '../components/store-gate/GateChecklist';
import GateProgress from '../components/store-gate/GateProgress';
import type { GateCategory, StoreGateByCategory, Role } from '../types';

const CATEGORIES: Array<{ key: GateCategory; title: string }> = [
  { key: 'ui_ux', title: 'UI / UX' },
  { key: 'compliance', title: 'Compliance' },
  { key: 'config', title: 'Configuracao' },
  { key: 'final', title: 'Final' },
];

const ROLES: Role[] = ['head_geral', 'head_ops', 'head_mkt', 'designer', 'coord_pos'];

export default function StoreGate() {
  const qc = useQueryClient();
  const { data, isLoading } = useApi<StoreGateByCategory>(
    ['store-gate'],
    () => api.getStoreGate(),
  );

  function refresh() {
    qc.invalidateQueries({ queryKey: ['store-gate'] });
  }

  const totals = Object.values(data ?? {})
    .flat()
    .reduce(
      (acc, item) => {
        acc.total += 1;
        if (item.approved) acc.approved += 1;
        return acc;
      },
      { total: 0, approved: 0 },
    );

  const currentRole =
    (typeof window !== 'undefined' && (localStorage.getItem('role') as Role | null)) ||
    undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <label className="text-sm text-slate-600">Agir como role:</label>
        <select
          value={currentRole ?? ''}
          onChange={(e) => {
            if (e.target.value) localStorage.setItem('role', e.target.value);
            else localStorage.removeItem('role');
            window.location.reload();
          }}
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        >
          <option value="">Observador</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <GateProgress total={totals.total} approved={totals.approved} />

      {isLoading ? (
        <div className="text-sm text-slate-500">Carregando...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CATEGORIES.map(({ key, title }) => {
            const items = data?.[key] ?? [];
            return (
              <div key={key} className="bg-white border border-slate-200 rounded-lg">
                <div className="px-4 py-3 border-b border-slate-200 font-medium text-slate-800">
                  {title} ({items.filter((i) => i.approved).length}/{items.length})
                </div>
                <div className="px-4">
                  <GateChecklist items={items} currentRole={currentRole} onChange={refresh} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
