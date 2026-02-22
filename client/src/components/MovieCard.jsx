import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450/1a1a1a/666?text=No+Poster';
  const id = movie.imdbID;

  return (
    <Link
      to={`/movie/${id}`}
      className="group block w-full min-w-[140px] max-w-[180px] shrink-0 overflow-hidden rounded-lg transition transform duration-300 hover:scale-105 hover:z-10 focus:outline-none focus:ring-2 focus:ring-cinestream-red"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-gray-900 shadow-lg ring-1 ring-white/5">
        <img
          src={poster}
          alt={movie.Title}
          className="h-full w-full object-cover transition duration-300 group-hover:brightness-110"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-3 pt-12">
          <p className="truncate text-sm font-semibold text-white">{movie.Title}</p>
          <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
            <span>{movie.Year}</span>
            <span>•</span>
            <span className="capitalize">{movie.Type || 'movie'}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
