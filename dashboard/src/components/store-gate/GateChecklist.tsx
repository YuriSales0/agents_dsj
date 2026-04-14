import { useState } from 'react';
import { Check, Lock } from 'lucide-react';
import clsx from 'clsx';
import type { StoreGateItem, Role } from '../../types';
import { api } from '../../services/api';

interface Props {
  items: StoreGateItem[];
  currentRole?: Role;
  onChange: () => void;
}

export default function GateChecklist({ items, currentRole, onChange }: Props) {
  const [busy, setBusy] = useState<string | null>(null);

  async function toggle(item: StoreGateItem) {
    if (currentRole && currentRole !== item.approver) return;
    setBusy(item.id);
    try {
      await api.updateStoreGate(
        item.id,
        { approved: !item.approved, approved_by: currentRole ?? 'unknown' },
        currentRole,
      );
      onChange();
    } finally {
      setBusy(null);
    }
  }

  return (
    <ul className="divide-y divide-slate-100">
      {items.map((item) => {
        const canEdit = !currentRole || currentRole === item.approver;
        return (
          <li key={item.id} className="py-2 flex items-center gap-3">
            <button
              disabled={!canEdit || busy === item.id}
              onClick={() => toggle(item)}
              className={clsx(
                'w-6 h-6 rounded border flex items-center justify-center shrink-0',
                item.approved
                  ? 'bg-green-600 border-green-600 text-white'
                  : 'bg-white border-slate-300',
                !canEdit && 'opacity-50 cursor-not-allowed',
              )}
              title={canEdit ? 'Marcar' : `Apenas ${item.approver} pode aprovar`}
            >
              {item.approved ? <Check size={14} /> : !canEdit && <Lock size={12} />}
            </button>
            <div className="flex-1">
              <div className="text-sm text-slate-800">{item.label}</div>
              <div className="text-xs text-slate-500">
                Aprovador: {item.approver}
                {item.approved_by && ` - por ${item.approved_by}`}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
