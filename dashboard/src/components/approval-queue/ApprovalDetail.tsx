import { useState } from 'react';
import type { ApprovalItem } from '../../types';
import { api } from '../../services/api';

interface Props {
  item: ApprovalItem;
  onDecided: () => void;
}

export default function ApprovalDetail({ item, onDecided }: Props) {
  const [decidedBy, setDecidedBy] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function decide(status: 'approved' | 'declined' | 'adjust') {
    setError(null);
    if (!decidedBy) {
      setError('Informe quem esta decidindo.');
      return;
    }
    if (status !== 'approved' && !notes) {
      setError('Notas/reason sao obrigatorias ao rejeitar ou pedir ajuste.');
      return;
    }
    setBusy(true);
    try {
      await api.decideApproval(item.id, { status, decided_by: decidedBy, adjustment_notes: notes });
      onDecided();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-slate-800">{item.decision_key}</h3>
        <p className="text-sm text-slate-500">
          {item.flow} - aprovador: {item.role_required}
        </p>
      </div>

      {item.context && (
        <div>
          <div className="text-xs font-medium text-slate-500 mb-1">Contexto</div>
          <p className="text-sm">{item.context}</p>
        </div>
      )}

      <div>
        <div className="text-xs font-medium text-slate-500 mb-1">Saida AI</div>
        <pre className="text-xs bg-slate-50 border border-slate-200 rounded p-3 overflow-auto max-h-64">
          {JSON.stringify(item.ai_output, null, 2)}
        </pre>
      </div>

      <div className="space-y-2">
        <input
          type="text"
          placeholder="Decidido por (ex: joao_head_mkt)"
          value={decidedBy}
          onChange={(e) => setDecidedBy(e.target.value)}
          className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
        />
        <textarea
          placeholder="Notas/motivo (obrigatorio se rejeitar)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
        />
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="flex gap-2">
        <button
          onClick={() => decide('approved')}
          disabled={busy}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
        >
          Aprovar
        </button>
        <button
          onClick={() => decide('adjust')}
          disabled={busy}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50"
        >
          Pedir ajuste
        </button>
        <button
          onClick={() => decide('declined')}
          disabled={busy}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
        >
          Rejeitar
        </button>
      </div>
    </div>
  );
}
