import type { Kpis } from '../../types';

interface Props {
  kpis: Kpis;
}

export default function KpiCards({ kpis }: Props) {
  const items: Array<[string, string | number]> = [
    ['ROAS', kpis.roas],
    ['CPA', `R$ ${kpis.cpa}`],
    ['Ticket medio', `R$ ${kpis.ticket_medio}`],
    ['Markup', `${kpis.markup}x`],
    ['Break-even CPA', `R$ ${kpis.break_even_cpa}`],
    ['CAC/LTV', kpis.cac_ltv_ratio ?? '---'],
    ['Chargeback', `${kpis.chargeback_rate_pct}%`],
    ['Reembolso', `${kpis.refund_rate_pct}%`],
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {items.map(([label, value]) => (
        <div key={label} className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">{label}</div>
          <div className="text-xl font-semibold text-slate-800 mt-1">{value}</div>
        </div>
      ))}
    </div>
  );
}
