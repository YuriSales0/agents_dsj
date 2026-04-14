import clsx from 'clsx';

interface Props {
  total: number;
  approved: number;
}

export default function GateProgress({ total, approved }: Props) {
  const pct = total > 0 ? Math.round((approved / total) * 100) : 0;
  const allApproved = approved === total && total > 0;
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-medium text-slate-700">Progresso do Gate</div>
        <div className="text-sm text-slate-600">
          {approved}/{total} ({pct}%)
        </div>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={clsx(
            'h-full transition-all',
            allApproved ? 'bg-green-500' : 'bg-blue-500',
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div
        className={clsx(
          'mt-3 text-sm font-medium',
          allApproved ? 'text-green-700' : 'text-red-700',
        )}
      >
        {allApproved
          ? 'Gate aberto - marketing liberado'
          : 'Marketing bloqueado ate todos items aprovados'}
      </div>
    </div>
  );
}
