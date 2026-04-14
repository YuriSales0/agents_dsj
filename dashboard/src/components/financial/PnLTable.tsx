interface Row {
  label: string;
  valor: number | string;
  pct?: string;
  highlight?: boolean;
}

interface Props {
  produto: string;
  linhas: Row[];
}

export default function PnLTable({ produto, linhas }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="font-medium text-slate-800">P&L - {produto}</div>
      </div>
      <table className="w-full text-sm">
        <tbody className="divide-y divide-slate-100">
          {linhas.map((r) => (
            <tr
              key={r.label}
              className={r.highlight ? 'bg-slate-50 font-semibold' : ''}
            >
              <td className="px-4 py-2 text-slate-700">{r.label}</td>
              <td className="px-4 py-2 text-right text-slate-800">
                {typeof r.valor === 'number' ? `R$ ${r.valor.toFixed(2)}` : r.valor}
              </td>
              <td className="px-4 py-2 text-right text-slate-500 w-20">{r.pct ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
