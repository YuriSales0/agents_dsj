import type { Decision } from '../../types';

interface Props {
  decisions: Decision[];
}

export default function DecisionTable({ decisions }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="text-left px-4 py-2 font-medium text-slate-700">Data</th>
            <th className="text-left px-4 py-2 font-medium text-slate-700">Fase</th>
            <th className="text-left px-4 py-2 font-medium text-slate-700">Produto</th>
            <th className="text-left px-4 py-2 font-medium text-slate-700">Categoria</th>
            <th className="text-left px-4 py-2 font-medium text-slate-700">Decisor</th>
            <th className="text-left px-4 py-2 font-medium text-slate-700">Concordou?</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {decisions.map((d) => (
            <tr key={d.id} className="hover:bg-slate-50">
              <td className="px-4 py-2 text-slate-600 whitespace-nowrap">
                {new Date(d.timestamp).toLocaleDateString('pt-BR')}
              </td>
              <td className="px-4 py-2">{d.phase ?? '-'}</td>
              <td className="px-4 py-2">{d.product ?? '-'}</td>
              <td className="px-4 py-2">{d.category ?? '-'}</td>
              <td className="px-4 py-2 text-slate-700">{d.decision_maker}</td>
              <td className="px-4 py-2">
                {d.agreed ? (
                  <span className="text-green-700">sim</span>
                ) : (
                  <span className="text-red-700">nao</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {decisions.length === 0 && (
        <div className="py-8 text-center text-sm text-slate-500">Nenhuma decisao registrada.</div>
      )}
    </div>
  );
}
