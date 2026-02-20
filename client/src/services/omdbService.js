import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com';

const omdb = axios.create({
  baseURL: BASE_URL,
  params: { apikey: API_KEY },
});

/**
 * Search movies by title
 * @param {string} query - Search term
 * @returns {Promise<{ Search: Array }>}
 */
export async function searchMovies(query) {
  if (!query?.trim()) {
    return { Search: [] };
  }
  const { data } = await omdb.get('/', { params: { s: query.trim(), type: 'movie' } });
  if (data.Response === 'False') {
    return { Search: [] };
  }
  return data;
}

/**
 * Get movie details by IMDb ID
 * @param {string} id - IMDb ID (e.g. tt3896198)
 * @returns {Promise<Object>}
 */
export async function getMovieById(id) {
  const { data } = await omdb.get('/', { params: { i: id } });
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Movie not found');
  }
  return data;
}

export default omdb;
