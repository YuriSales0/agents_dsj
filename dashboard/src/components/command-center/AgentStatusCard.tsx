import clsx from 'clsx';

export type AgentStatus = 'idle' | 'running' | 'waiting_approval' | 'error';

const statusStyles: Record<AgentStatus, string> = {
  idle: 'bg-slate-100 text-slate-700',
  running: 'bg-blue-100 text-blue-700',
  waiting_approval: 'bg-yellow-100 text-yellow-700',
  error: 'bg-red-100 text-red-700',
};

const statusLabel: Record<AgentStatus, string> = {
  idle: 'Ocioso',
  running: 'Executando',
  waiting_approval: 'Aguardando aprovacao',
  error: 'Erro',
};

export interface AgentStatusCardProps {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  lastRun?: string | null;
}

export default function AgentStatusCard({
  id,
  name,
  description,
  status,
  lastRun,
}: AgentStatusCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-mono text-slate-500">{id}</div>
          <h3 className="font-semibold text-slate-800">{name}</h3>
        </div>
        <span className={clsx('text-xs px-2 py-1 rounded-full font-medium', statusStyles[status])}>
          {statusLabel[status]}
        </span>
      </div>
      <p className="text-sm text-slate-600 mt-2">{description}</p>
      <div className="text-xs text-slate-500 mt-3">
        Ultima execucao: {lastRun ?? '---'}
      </div>
    </div>
  );
}
