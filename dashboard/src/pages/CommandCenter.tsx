import AgentStatusCard, {
  type AgentStatus,
} from '../components/command-center/AgentStatusCard';

interface AgentMeta {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  lastRun?: string | null;
}

const agents: AgentMeta[] = [
  { id: '1.1', name: 'Hunter de Ads', description: 'Meta Ad Library, TikTok, Minea, PiPiAds', status: 'idle' },
  { id: '1.2', name: 'Tendencias', description: 'Google Trends, TikTok, Amazon, AliExpress', status: 'idle' },
  { id: '1.3', name: 'Viabilidade', description: 'Margem, fornecedor, saturacao, legal', status: 'idle' },
  { id: '2.1', name: 'Proposta de Valor', description: '3 angulos distintos', status: 'idle' },
  { id: '2.2', name: 'Pagina de Produto', description: 'Versoes vitrine e checkout', status: 'idle' },
  { id: '2.3', name: 'Precificacao', description: 'Margem, ancora, break-even', status: 'idle' },
  { id: '2.4', name: 'Funil', description: 'Pre-sell, order bump, upsell, emails', status: 'idle' },
  { id: '2.5', name: 'Coerencia', description: 'Auto-correcao se score < 80', status: 'idle' },
  { id: '3.1', name: 'Criativos', description: '15 variacoes por angulo', status: 'idle' },
  { id: '3.2', name: 'Disparo Meta', description: 'Via Meta Marketing API', status: 'idle' },
  { id: '3.3', name: 'Diagnostico', description: 'Escalar / testar / desescalar / parar', status: 'idle' },
];

export default function CommandCenter() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Status dos agentes AI nas 3 fases (Mineracao, Hipotese, Teste).
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((a) => (
          <AgentStatusCard key={a.id} {...a} />
        ))}
      </div>
    </div>
  );
}
