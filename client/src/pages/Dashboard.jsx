import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { HeroSkeleton, CardSkeleton } from '../components/LoadingSkeleton';

export default function Dashboard() {
  const { user, isPremium } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/movies/catalog')
      .then((res) => setData(res.data))
      .catch(() => toast.error('Failed to load catalog'))
      .finally(() => setLoading(false));
  }, []);

  const handleWatchlist = (movie) => {
    toast.success(`"${movie.title}" added to watchlist`);
  };

  const limitedTrending = data?.subscription === 'free' ? (data.trending || []).slice(0, 5) : data?.trending;
  const limitedTopRated = data?.subscription === 'free' ? (data.topRated || []).slice(0, 5) : data?.topRated;
  const limitedPopular = data?.subscription === 'free' ? (data.popular || []).slice(0, 5) : data?.popular;

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <main className="pt-24 pb-16 md:pt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <h1 className="text-2xl font-bold text-white md:text-3xl">
                Welcome back, {user?.name}
              </h1>
              <p className="mt-1 text-slate-400">
                {isPremium ? 'You have full access to the catalog.' : 'Upgrade to Premium for full access.'}
              </p>
            </div>
            {!isPremium && (
              <Link
                to="/pricing"
                className="rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-glowSm transition hover:bg-indigo-500"
              >
                Upgrade to Premium
              </Link>
            )}
          </motion.div>

          {loading ? (
            <>
              <HeroSkeleton />
              <div className="mt-10 space-y-10">
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </div>
            </>
          ) : (
            <>
              {data?.featured && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-16"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-glassBorder bg-black/40">
                    <div className="absolute inset-0">
                      <img
                        src={data.featured.backdrop_path || data.featured.poster_path}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                    <div className="relative flex min-h-[280px] flex-col justify-end p-8 md:min-h-[340px] md:p-10">
                      <h2 className="text-2xl font-bold text-white md:text-3xl">
                        {data.featured.title}
                      </h2>
                      <p className="mt-2 max-w-xl text-slate-300 line-clamp-2">
                        {data.featured.overview}
                      </p>
                      <p className="mt-2 text-sm text-slate-400">★ {data.featured.vote_average?.toFixed(1)}</p>
                    </div>
                  </div>
                </motion.section>
              )}

              <section className="space-y-10">
                <MovieRow
                  title="Trending"
                  movies={limitedTrending}
                  showPremiumBadge={!isPremium}
                  onWatchlist={handleWatchlist}
                />
                <MovieRow
                  title="Top rated"
                  movies={limitedTopRated}
                  showPremiumBadge={!isPremium}
                  onWatchlist={handleWatchlist}
                />
                <MovieRow
                  title="Popular"
                  movies={limitedPopular}
                  showPremiumBadge={!isPremium}
                  onWatchlist={handleWatchlist}
                />
              </section>

              {!isPremium && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-16 rounded-2xl border border-accent/30 bg-accent/10 p-8 text-center"
                >
                  <p className="text-slate-300">Unlock the full catalog and premium titles.</p>
                  <Link
                    to="/pricing"
                    className="mt-4 inline-block rounded-xl bg-accent px-6 py-2.5 font-medium text-white transition hover:bg-indigo-500"
                  >
                    View plans
                  </Link>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
