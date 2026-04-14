import type { ApprovalItem } from '../../types';

interface Props {
  items: ApprovalItem[];
  onSelect: (item: ApprovalItem) => void;
  selectedId?: number;
}

export default function ApprovalList({ items, onSelect, selectedId }: Props) {
  if (items.length === 0) {
    return (
      <div className="text-sm text-slate-500 py-8 text-center">
        Nenhuma aprovacao pendente.
      </div>
    );
  }
  return (
    <ul className="divide-y divide-slate-200">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item)}
            className={`w-full text-left px-4 py-3 hover:bg-slate-50 ${
              selectedId === item.id ? 'bg-blue-50' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="font-medium text-slate-800">{item.decision_key}</div>
              <span className="text-xs bg-slate-100 px-2 py-0.5 rounded">
                {item.role_required}
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {item.flow} - {item.product ?? 's/ produto'}
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
