import { useApi } from '../hooks/useApi';
import { api } from '../services/api';
import KpiCards from '../components/financial/KpiCards';
import PnLTable from '../components/financial/PnLTable';
import DesescaladaAlerts from '../components/financial/DesescaladaAlerts';

export default function Financial() {
  const { data: kpis, isLoading } = useApi(['financial', 'kpis'], () => api.getFinancialKpis(), {
    refetchInterval: 60_000,
  });

  const pnlDemo = [
    { label: 'Receita bruta', valor: 0 },
    { label: '(-) Custo produto (fornecedor)', valor: 0, pct: '0%' },
    { label: '(-) Frete fornecedor -> empresa', valor: 0, pct: '0%' },
    { label: '(-) Frete empresa -> cliente', valor: 0, pct: '0%' },
    { label: '(-) Taxa gateway', valor: 0, pct: '0%' },
    { label: '(-) Gasto em ads (Meta)', valor: 0, pct: '0%' },
    { label: '(-) Reembolsos', valor: 0, pct: '0%' },
    { label: '(-) Chargebacks', valor: 0, pct: '0%' },
    { label: '(-) Embalagem', valor: 0, pct: '0%' },
    { label: '(-) Taxa plataforma (Shopify)', valor: 0, pct: '0%' },
    { label: '= LUCRO LIQUIDO', valor: 0, highlight: true },
    { label: '= MARGEM LIQUIDA', valor: '0%', highlight: true },
  ];

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-medium text-slate-700 mb-3">KPIs em tempo real</h3>
        {isLoading ? (
          <div className="text-sm text-slate-500">Carregando...</div>
        ) : (
          kpis && <KpiCards kpis={kpis} />
        )}
        {kpis?.note && <p className="text-xs text-slate-500 mt-2">{kpis.note}</p>}
      </section>

      <section>
        <h3 className="text-sm font-medium text-slate-700 mb-3">P&L por produto</h3>
        <PnLTable produto="(aguardando dados)" linhas={pnlDemo} />
      </section>

      <section>
        <h3 className="text-sm font-medium text-slate-700 mb-3">Gatilhos de desescalada</h3>
        <DesescaladaAlerts triggers={[]} />
      </section>
    </div>
  );
}
