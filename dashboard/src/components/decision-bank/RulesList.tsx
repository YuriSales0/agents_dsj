import clsx from 'clsx';
import type { Rule, Severity } from '../../types';

const severityStyles: Record<Severity, string> = {
  critical: 'bg-red-100 text-red-800',
  high: 'bg-orange-100 text-orange-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-green-100 text-green-800',
};

interface Props {
  rules: Rule[];
}

export default function RulesList({ rules }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg">
      <div className="px-4 py-3 border-b border-slate-200 font-medium text-slate-800">
        Regras ativas ({rules.length})
      </div>
      <ul className="divide-y divide-slate-100">
        {rules.map((r) => (
          <li key={r.id} className="px-4 py-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium text-slate-800">
                  {r.metric} {r.condition} {r.value}
                  {r.period && <span className="text-slate-500"> ({r.period})</span>}
                </div>
                <div className="text-xs text-slate-600 mt-1">{r.action}</div>
                <div className="text-xs text-slate-400 mt-1">
                  {r.source === 'manual' ? 'Manual' : 'Aprendida'} - aplicada {r.times_applied}x -
                  override {r.times_overridden}x - {r.accuracy}% accuracy
                </div>
              </div>
              <span
                className={clsx(
                  'text-xs font-semibold px-2 py-0.5 rounded',
                  severityStyles[r.severity],
                )}
              >
                {r.severity}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
