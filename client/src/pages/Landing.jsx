import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { HeroSkeleton, CardSkeleton } from '../components/LoadingSkeleton';

export default function Landing() {
  const [featured, setFeatured] = useState(null);
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [f, tr, top, pop] = await Promise.all([
          api.get('/movies/featured'),
          api.get('/movies/trending'),
          api.get('/movies/top-rated'),
          api.get('/movies/popular'),
        ]);
        setFeatured(f.data.movie);
        setTrending(tr.data.results || []);
        setTopRated(top.data.results || []);
        setPopular(pop.data.results || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <main className="pt-24 pb-16 md:pt-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          {/* Hero */}
          <section className="mb-16">
            {loading ? (
              <HeroSkeleton />
            ) : featured ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl border border-glassBorder bg-black/40"
              >
                <div className="absolute inset-0">
                  <img
                    src={featured.backdrop_path || featured.poster_path}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
                </div>
                <div className="relative flex min-h-[320px] flex-col justify-end p-8 md:min-h-[400px] md:p-12">
                  <h1 className="max-w-2xl text-3xl font-bold text-white drop-shadow-lg md:text-4xl lg:text-5xl">
                    {featured.title}
                  </h1>
                  <p className="mt-3 max-w-xl text-slate-300 line-clamp-2 md:text-lg">
                    {featured.overview}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4">
                    <Link
                      to="/signup"
                      className="rounded-xl bg-accent px-6 py-3 font-medium text-white shadow-glow transition hover:bg-indigo-500"
                    >
                      Get started free
                    </Link>
                    <Link
                      to="/login"
                      className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
                    >
                      Sign in
                    </Link>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-glassBorder bg-black/40 text-slate-500">
                No featured movie available.
              </div>
            )}
          </section>

          {/* Sections */}
          <section className="space-y-12">
            {loading ? (
              <>
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </>
            ) : (
              <>
                <MovieRow title="Trending this week" movies={trending} />
                <MovieRow title="Top rated" movies={topRated} />
                <MovieRow title="Popular" movies={popular} />
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
