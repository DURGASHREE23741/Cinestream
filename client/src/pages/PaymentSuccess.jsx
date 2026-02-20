import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const { user, updateUser } = useAuth();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (!sessionId || !user) return;
    api
      .get('/auth/me')
      .then((res) => {
        if (res.data?.user?.subscription === 'premium') {
          updateUser(res.data.user);
          toast.success('Welcome to Premium!');
        }
      })
      .catch(() => {});
  }, [sessionId, user, updateUser]);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <main className="flex min-h-screen items-center justify-center px-4 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-2xl border border-glassBorder bg-black/40 p-8 text-center backdrop-blur-xl"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-6 text-2xl font-bold text-white">Payment successful</h1>
          <p className="mt-2 text-slate-400">
            Thank you for upgrading. Your account is now Premium.
          </p>
          <Link
            to="/dashboard"
            className="mt-8 inline-block rounded-xl bg-accent px-6 py-3 font-medium text-white transition hover:bg-indigo-500"
          >
            Go to Dashboard
          </Link>
        </motion.div>
      </main>
    </div>
  );
}
