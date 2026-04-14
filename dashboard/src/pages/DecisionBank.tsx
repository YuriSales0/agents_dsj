import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';
import type { Phase } from '../types';
import DecisionTable from '../components/decision-bank/DecisionTable';
import RulesList from '../components/decision-bank/RulesList';

const PHASES: Phase[] = ['mineracao', 'hipotese', 'teste', 'financeiro', 'geral'];

export default function DecisionBank() {
  const [phase, setPhase] = useState<Phase | ''>('');

  const { data: decisions = [], isLoading: loadingD } = useApi(['decisions', phase], () => {
    const q = new URLSearchParams();
    if (phase) q.set('phase', phase);
    return api.listDecisions(q);
  });

  const { data: rules = [], isLoading: loadingR } = useApi(['rules'], () => {
    const q = new URLSearchParams({ active: 'true' });
    return api.listRules(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <label className="text-sm text-slate-600">Fase:</label>
        <select
          value={phase}
          onChange={(e) => setPhase(e.target.value as Phase | '')}
          className="border border-slate-300 rounded px-3 py-1.5 text-sm"
        >
          <option value="">Todas</option>
          {PHASES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <section>
        <h3 className="text-sm font-medium text-slate-700 mb-3">
          Decisoes registradas ({decisions.length})
        </h3>
        {loadingD ? (
          <div className="text-sm text-slate-500">Carregando...</div>
        ) : (
          <DecisionTable decisions={decisions} />
        )}
      </section>

      <section>
        {loadingR ? (
          <div className="text-sm text-slate-500">Carregando regras...</div>
        ) : (
          <RulesList rules={rules} />
        )}
      </section>
    </div>
  );
}
