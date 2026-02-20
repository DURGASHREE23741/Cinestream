import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/admin', label: 'Overview', exact: true },
  { to: '/admin/users', label: 'Users', exact: false },
  { to: '/admin/payments', label: 'Payments', exact: false },
];

export default function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-56 border-r border-glassBorder bg-black/40 backdrop-blur-xl">
      <div className="flex h-full flex-col p-4">
        <Link to="/admin" className="mb-8 flex items-center gap-2 px-2">
          <span className="text-lg font-bold text-white">
            CineNova <span className="text-accent">Pro</span>
          </span>
          <span className="rounded bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-400">
            Admin
          </span>
        </Link>
        <p className="mb-4 truncate px-2 text-xs text-slate-500">{user?.email}</p>
        <nav className="flex flex-col gap-1">
          {links.map(({ to, label, exact }) => {
            const isActive = exact ? location.pathname === to : location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-accent/20 text-accent'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto border-t border-glassBorder pt-4">
          <Link
            to="/dashboard"
            className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            ← Back to App
          </Link>
        </div>
      </div>
    </aside>
  );
}
