import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { TableSkeleton } from '../components/LoadingSkeleton';

function getTabFromPath(path) {
  if (path.includes('/admin/users')) return 'users';
  if (path.includes('/admin/payments')) return 'payments';
  return 'overview';
}

export default function Admin() {
  const location = useLocation();
  const tab = getTabFromPath(location.pathname);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, u, p] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/users'),
          api.get('/admin/payments'),
        ]);
        setStats(s.data);
        setUsers(u.data.users || []);
        setPayments(p.data.payments || []);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load admin data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handlePromote = async (id) => {
    try {
      await api.patch('/admin/users/' + id + '/promote');
      toast.success('User promoted to admin');
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, role: 'admin' } : u))
      );
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to promote');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    try {
      await api.delete('/admin/users/' + id);
      toast.success('User deleted');
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  const formatDate = (d) => (d ? new Date(d).toLocaleDateString() : '—');
  const formatMoney = (n) => (n != null ? '₹' + (Number(n) / 100).toFixed(2) : '—');

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <Sidebar />
      <main className="pl-56 pt-24 pb-12 pr-6">
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white"
          >
            Admin Dashboard
          </motion.h1>

          {/* Tabs */}
          <div className="mt-6 flex gap-2 border-b border-glassBorder">
            <Link
              to="/admin"
              className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
                tab === 'overview'
                  ? 'border-accent text-accent'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Overview
            </Link>
            <Link
              to="/admin/users"
              className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
                tab === 'users'
                  ? 'border-accent text-accent'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Users
            </Link>
            <Link
              to="/admin/payments"
              className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
                tab === 'payments'
                  ? 'border-accent text-accent'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Payments
            </Link>
          </div>

          {loading ? (
            <div className="mt-8">
              <TableSkeleton rows={8} />
            </div>
          ) : (
            <>
              {tab === 'overview' && stats && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  <div className="rounded-xl border border-glassBorder bg-glass/50 p-6 backdrop-blur-sm">
                    <p className="text-sm text-slate-400">Total users</p>
                    <p className="mt-1 text-2xl font-bold text-white">{stats.totalUsers}</p>
                  </div>
                  <div className="rounded-xl border border-glassBorder bg-glass/50 p-6 backdrop-blur-sm">
                    <p className="text-sm text-slate-400">Premium users</p>
                    <p className="mt-1 text-2xl font-bold text-accent">{stats.premiumUsers}</p>
                  </div>
                  <div className="rounded-xl border border-glassBorder bg-glass/50 p-6 backdrop-blur-sm">
                    <p className="text-sm text-slate-400">Total revenue</p>
                    <p className="mt-1 text-2xl font-bold text-emerald-400">
                      {formatMoney(stats.totalRevenue)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-glassBorder bg-glass/50 p-6 backdrop-blur-sm">
                    <p className="text-sm text-slate-400">Payments</p>
                    <p className="mt-1 text-2xl font-bold text-white">{stats.paymentCount}</p>
                  </div>
                </motion.div>
              )}

              {tab === 'users' && (
                <div className="mt-8 overflow-hidden rounded-xl border border-glassBorder bg-glass/50 backdrop-blur-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                      <thead>
                        <tr className="border-b border-glassBorder bg-white/5">
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">Name</th>
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">Email</th>
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">Role</th>
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">Plan</th>
                          <th className="px-4 py-3 text-right text-xs font-medium uppercase text-slate-400">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u.id} className="border-b border-glassBorder last:border-0">
                            <td className="px-4 py-3 text-white">{u.name}</td>
                            <td className="px-4 py-3 text-slate-400">{u.email}</td>
                            <td className="px-4 py-3">
                              <span
                                className={
                                  u.role === 'admin'
                                    ? 'rounded bg-amber-500/20 px-2 py-0.5 text-xs text-amber-400'
                                    : 'text-slate-400'
                                }
                              >
                                {u.role}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-slate-400">{u.subscription}</td>
                            <td className="px-4 py-3 text-right">
                              {u.role !== 'admin' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handlePromote(u.id)}
                                    className="mr-2 rounded bg-accent/20 px-2 py-1 text-xs text-accent hover:bg-accent/30"
                                  >
                                    Promote
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDelete(u.id)}
                                    className="rounded bg-red-500/20 px-2 py-1 text-xs text-red-400 hover:bg-red-500/30"
                                  >
                                    Delete
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {tab === 'payments' && (
                <div className="mt-8 overflow-hidden rounded-xl border border-glassBorder bg-glass/50 backdrop-blur-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px]">
                      <thead>
                        <tr className="border-b border-glassBorder bg-white/5">
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">User</th>
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">Amount</th>
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">Status</th>
                          <th className="px-4 py-3 text-left text-xs font-medium uppercase text-slate-400">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payments.map((p) => (
                          <tr key={p.id} className="border-b border-glassBorder last:border-0">
                            <td className="px-4 py-3 text-white">{p.name || p.email || '—'}</td>
                            <td className="px-4 py-3 text-slate-400">{formatMoney(p.amount)}</td>
                            <td className="px-4 py-3 text-slate-400">{p.status}</td>
                            <td className="px-4 py-3 text-slate-400">{formatDate(p.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
