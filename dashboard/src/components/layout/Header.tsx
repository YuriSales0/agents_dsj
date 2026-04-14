import { useLocation } from 'react-router-dom';

const titles: Record<string, string> = {
  '/command-center': 'Command Center',
  '/approval-queue': 'Fila de Aprovacao',
  '/financial': 'Agente Financeiro',
  '/decision-bank': 'Banco de Decisoes',
  '/store-gate': 'Gate da Loja',
};

export default function Header() {
  const { pathname } = useLocation();
  const title = titles[pathname] ?? 'agents_dsj';
  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center px-6">
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
    </header>
  );
}
