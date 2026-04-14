import clsx from 'clsx';
import { AlertTriangle } from 'lucide-react';
import type { Severity } from '../../types';

interface Trigger {
  rule_id: number;
  metric: string;
  condition: string;
  value: string;
  action: string;
  severity: Severity;
  triggered_value: number | string;
}

const severityStyles: Record<Severity, string> = {
  critical: 'bg-red-50 border-red-300 text-red-900',
  high: 'bg-orange-50 border-orange-300 text-orange-900',
  medium: 'bg-yellow-50 border-yellow-300 text-yellow-900',
  low: 'bg-green-50 border-green-300 text-green-900',
};

interface Props {
  triggers: Trigger[];
}

export default function DesescaladaAlerts({ triggers }: Props) {
  if (triggers.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 text-sm">
        Nenhum gatilho de desescalada ativo.
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {triggers.map((t) => (
        <div
          key={t.rule_id}
          className={clsx('border rounded-lg p-3 flex gap-3', severityStyles[t.severity])}
        >
          <AlertTriangle size={20} className="mt-0.5 shrink-0" />
          <div>
            <div className="font-medium">
              {t.metric} {t.condition} {t.value} (atual: {String(t.triggered_value)})
            </div>
            <div className="text-sm mt-1">Acao: {t.action}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
