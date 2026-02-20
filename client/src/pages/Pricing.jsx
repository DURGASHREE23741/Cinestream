import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function Pricing() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      toast.error('Please sign in to upgrade.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/payment/create-checkout-session');
      if (data?.url) window.location.href = data.url;
      else toast.error('Could not start checkout.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-3xl font-bold text-white md:text-4xl">Simple pricing</h1>
            <p className="mt-2 text-slate-400">Choose the plan that fits you.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-12 grid gap-8 md:grid-cols-2 md:gap-6"
          >
            {/* Free */}
            <div className="rounded-2xl border border-glassBorder bg-black/40 p-8 backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-white">Free</h2>
              <p className="mt-2 text-slate-400">Limited movies. No commitment.</p>
              <p className="mt-6 text-3xl font-bold text-white">
                ₹0 <span className="text-base font-normal text-slate-400">/month</span>
              </p>
              <ul className="mt-6 space-y-3 text-slate-300">
                <li className="flex items-center gap-2">✓ Limited catalog</li>
                <li className="flex items-center gap-2">✓ Basic quality</li>
                <li className="flex items-center gap-2">✓ Single device</li>
              </ul>
              <Link
                to={user ? '/dashboard' : '/signup'}
                className="mt-8 block w-full rounded-xl border border-white/20 bg-white/5 py-3 text-center font-medium text-white transition hover:bg-white/10"
              >
                {user ? 'Go to Dashboard' : 'Get started'}
              </Link>
            </div>

            {/* Premium */}
            <div className="relative rounded-2xl border-2 border-accent bg-accent/10 p-8 shadow-glow backdrop-blur-xl">
              <div className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
                Recommended
              </div>
              <h2 className="text-xl font-semibold text-white">Premium</h2>
              <p className="mt-2 text-slate-300">Full catalog. Best experience.</p>
              <p className="mt-6 text-3xl font-bold text-white">
                ₹199 <span className="text-base font-normal text-slate-400">/month</span>
              </p>
              <ul className="mt-6 space-y-3 text-slate-300">
                <li className="flex items-center gap-2">✓ Full catalog</li>
                <li className="flex items-center gap-2">✓ HD streaming</li>
                <li className="flex items-center gap-2">✓ Multiple devices</li>
                <li className="flex items-center gap-2">✓ No ads</li>
              </ul>
              <button
                onClick={handleUpgrade}
                disabled={loading || (user && user.subscription === 'premium')}
                className="mt-8 w-full rounded-xl bg-accent py-3 font-medium text-white shadow-glowSm transition hover:bg-indigo-500 disabled:opacity-50"
              >
                {user?.subscription === 'premium'
                  ? 'Current plan'
                  : loading
                    ? 'Redirecting…'
                    : user
                      ? 'Upgrade with Stripe'
                      : 'Sign in to upgrade'}
              </button>
              {!user && (
                <p className="mt-3 text-center text-sm text-slate-500">
                  <Link to="/login" className="text-accent hover:underline">Sign in</Link> first to upgrade.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
