import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name?.trim()) e.name = 'Name is required';
    if (!form.email?.trim()) e.email = 'Email is required';
    else if (!emailRegex.test(form.email)) e.email = 'Invalid email format';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      signup(form.name, form.email, form.password);
      navigate('/login');
    } catch (err) {
      setErrors({ form: err.message || 'Signup failed. Try again.' });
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
          <h2 className="text-2xl font-semibold text-white mb-6">Sign Up</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded bg-cinestream-input px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-white/50 border border-gray-600"
                placeholder="Name"
              />
              {errors.name && <p className="mt-1 text-sm text-cinestream-red">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full rounded bg-cinestream-input px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-white/50 border border-gray-600"
                placeholder="Email"
              />
              {errors.email && <p className="mt-1 text-sm text-cinestream-red">{errors.email}</p>}
            </div>
            <div>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full rounded bg-cinestream-input px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-white/50 border border-gray-600"
                placeholder="Password"
              />
              {errors.password && <p className="mt-1 text-sm text-cinestream-red">{errors.password}</p>}
            </div>
            <div>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))}
                className="w-full rounded bg-cinestream-input px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-white/50 border border-gray-600"
                placeholder="Confirm Password"
              />
              {errors.confirmPassword && <p className="mt-1 text-sm text-cinestream-red">{errors.confirmPassword}</p>}
            </div>
            {errors.form && <p className="text-sm text-cinestream-red">{errors.form}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-cinestream-red py-3 font-semibold text-white hover:bg-red-600 transition disabled:opacity-50"
            >
              {loading ? 'Creating account…' : 'Sign Up'}
            </button>
          </form>
          <p className="mt-6 text-center text-gray-400 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-white hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
