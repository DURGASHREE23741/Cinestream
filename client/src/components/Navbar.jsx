import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ searchValue = '', onSearchChange, showSearch = false }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/home';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent px-4 py-3 md:px-8 transition background-color">
      <Link to="/home" className="flex items-center shrink-0">
        <span className="text-2xl font-bold text-cinestream-red tracking-tight md:text-3xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          CINESTREAM
        </span>
      </Link>

      <div className="flex flex-1 items-center justify-end gap-2 md:gap-4 max-w-2xl mx-4">
        {showSearch && isHome && (
          <input
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search movies..."
            className="w-full max-w-xs rounded bg-cinestream-input/90 px-4 py-2 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-cinestream-red border border-gray-600 text-sm"
          />
        )}
        {user && (
          <span className="hidden text-sm text-gray-400 md:inline">Hi, {user.name}</span>
        )}
        {user ? (
          <button
            type="button"
            onClick={handleLogout}
            className="rounded bg-cinestream-red px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 transition"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="rounded bg-cinestream-red px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 transition"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
