import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckSquare,
  DollarSign,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
import clsx from 'clsx';

const links = [
  { to: '/command-center', label: 'Command Center', icon: LayoutDashboard },
  { to: '/approval-queue', label: 'Fila de Aprovacao', icon: CheckSquare },
  { to: '/financial', label: 'Agente Financeiro', icon: DollarSign },
  { to: '/decision-bank', label: 'Banco de Decisoes', icon: BookOpen },
  { to: '/store-gate', label: 'Gate da Loja', icon: ShieldCheck },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold">agents_dsj</h1>
        <p className="text-xs text-slate-400 mt-1">Operacao AI-First E-Commerce</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white',
              )
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 text-xs text-slate-500 border-t border-slate-800">
        v0.1.0 - dev
      </div>
    </aside>
  );
}
