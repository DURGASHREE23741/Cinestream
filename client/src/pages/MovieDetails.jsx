import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieById } from '../services/omdbService';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('Invalid movie ID');
      return;
    }
    setLoading(true);
    setError(null);
    getMovieById(id)
      .then(setMovie)
      .catch((err) => setError(err.message || 'Failed to load movie.'))
      .finally(() => setLoading(false));
  }, [id]);

  const poster = movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450/1a1a1a/666?text=No+Poster';

  return (
    <div className="min-h-screen bg-cinestream-bg">
      <Navbar />
      <main className="pt-20 pb-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <Loader className="min-h-[400px]" />
          ) : error ? (
            <div className="rounded-lg bg-red-900/20 border border-red-500/50 p-6 text-center">
              <p className="text-red-400 mb-4">{error}</p>
              <button
                type="button"
                onClick={() => navigate('/home')}
                className="rounded bg-cinestream-red px-4 py-2 text-white hover:bg-red-600"
              >
                Back to Home
              </button>
            </div>
          ) : movie ? (
            <div className="flex flex-col md:flex-row gap-8">
              <div className="shrink-0 w-full md:w-72">
                <img
                  src={poster}
                  alt={movie.Title}
                  className="w-full rounded-lg shadow-xl ring-1 ring-white/10"
                />
              </div>
              <div className="flex-1 text-white">
                <h1 className="text-3xl md:text-4xl font-bold">{movie.Title}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-gray-400">
                  <span>{movie.Year}</span>
                  {movie.Runtime && <span>• {movie.Runtime}</span>}
                  {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                    <span className="text-yellow-400">★ {movie.imdbRating} IMDb</span>
                  )}
                </div>
                {movie.Genre && movie.Genre !== 'N/A' && (
                  <p className="mt-4">
                    <span className="text-gray-500">Genre:</span> {movie.Genre}
                  </p>
                )}
                {movie.Director && movie.Director !== 'N/A' && (
                  <p className="mt-2">
                    <span className="text-gray-500">Director:</span> {movie.Director}
                  </p>
                )}
                {movie.Actors && movie.Actors !== 'N/A' && (
                  <p className="mt-2">
                    <span className="text-gray-500">Actors:</span> {movie.Actors}
                  </p>
                )}
                {movie.Plot && movie.Plot !== 'N/A' && (
                  <p className="mt-6 text-gray-300 leading-relaxed">{movie.Plot}</p>
                )}
                <button
                  type="button"
                  onClick={() => navigate('/home')}
                  className="mt-8 rounded bg-cinestream-red px-6 py-2.5 font-semibold text-white hover:bg-red-600 transition"
                >
                  Back to Home
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
