import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = 'Email is required';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      login(email, password);
      navigate('/home');
    } catch (err) {
      setErrors({ form: err.message || 'Invalid email or password.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cinestream-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-white mb-8 text-center tracking-tight" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          CINESTREAM
        </h1>
        <div className="rounded-lg bg-black/70 p-8 shadow-xl border border-white/10">
          <h2 className="text-2xl font-semibold text-white mb-6">Sign In</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded bg-cinestream-input px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-white/50 border border-gray-600"
                placeholder="Email"
              />
              {errors.email && <p className="mt-1 text-sm text-cinestream-red">{errors.email}</p>}
            </div>
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded bg-cinestream-input px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-white/50 border border-gray-600"
                placeholder="Password"
              />
              {errors.password && <p className="mt-1 text-sm text-cinestream-red">{errors.password}</p>}
            </div>
            {errors.form && <p className="text-sm text-cinestream-red">{errors.form}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-cinestream-red py-3 font-semibold text-white hover:bg-red-600 transition disabled:opacity-50"
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
          <p className="mt-6 text-center text-gray-400 text-sm">
            New to CineStream?{' '}
            <Link to="/signup" className="text-white hover:underline">
              Sign up now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
