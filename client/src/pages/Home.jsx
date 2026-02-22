import { useState, useEffect, useCallback } from 'react';
import { searchMovies } from '../services/omdbService';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';

const DEBOUNCE_MS = 400;
const DEFAULT_SEARCH = 'avengers';

export default function Home() {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(DEFAULT_SEARCH);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim() || DEFAULT_SEARCH);
    }, DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [search]);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchMovies(debouncedSearch);
      setMovies(data.Search || []);
    } catch (err) {
      setError(err.response?.data?.Error || err.message || 'Failed to load movies.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return (
    <div className="min-h-screen bg-cinestream-bg">
      <Navbar showSearch searchValue={search} onSearchChange={setSearch} />
      <main className="pt-20 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">
            {search.trim() ? `Results for "${search}"` : 'Popular Movies'}
          </h1>

          {loading ? (
            <Loader className="min-h-[320px]" />
          ) : error ? (
            <div className="rounded-lg bg-red-900/20 border border-red-500/50 p-6 text-center">
              <p className="text-red-400">{error}</p>
            </div>
          ) : !movies.length ? (
            <p className="text-gray-400 text-center py-12">No movies found. Try another search.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
