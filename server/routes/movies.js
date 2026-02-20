const express = require('express');
const axios = require('axios');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();
const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

const getTmdbOptions = () => ({
  headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
});

const buildImageUrl = (path, size = 'w500') =>
  path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;

router.get('/featured', async (req, res) => {
  try {
    const { data } = await axios.get(
      `${TMDB_BASE}/movie/now_playing`,
      { ...getTmdbOptions(), params: { page: 1 } }
    );
    const movie = data.results?.[0] || null;
    if (!movie) {
      return res.json({ movie: null });
    }
    res.json({
      movie: {
        id: movie.id,
        title: movie.title,
        overview: movie.overview,
        backdrop_path: buildImageUrl(movie.backdrop_path, 'original'),
        poster_path: buildImageUrl(movie.poster_path),
        release_date: movie.release_date,
        vote_average: movie.vote_average,
      },
    });
  } catch (err) {
    console.error('Featured movie error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Failed to fetch featured movie.' });
  }
});

router.get('/trending', async (req, res) => {
  try {
    const { data } = await axios.get(
      `${TMDB_BASE}/trending/movie/week`,
      getTmdbOptions()
    );
    const list = (data.results || []).slice(0, 20).map((m) => ({
      id: m.id,
      title: m.title,
      poster_path: buildImageUrl(m.poster_path),
      vote_average: m.vote_average,
      release_date: m.release_date,
    }));
    res.json({ results: list });
  } catch (err) {
    console.error('Trending error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Failed to fetch trending.' });
  }
});

router.get('/top-rated', async (req, res) => {
  try {
    const { data } = await axios.get(
      `${TMDB_BASE}/movie/top_rated`,
      { ...getTmdbOptions(), params: { page: 1 } }
    );
    const list = (data.results || []).slice(0, 20).map((m) => ({
      id: m.id,
      title: m.title,
      poster_path: buildImageUrl(m.poster_path),
      vote_average: m.vote_average,
      release_date: m.release_date,
    }));
    res.json({ results: list });
  } catch (err) {
    console.error('Top rated error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Failed to fetch top rated.' });
  }
});

router.get('/popular', async (req, res) => {
  try {
    const { data } = await axios.get(
      `${TMDB_BASE}/movie/popular`,
      { ...getTmdbOptions(), params: { page: 1 } }
    );
    const list = (data.results || []).slice(0, 20).map((m) => ({
      id: m.id,
      title: m.title,
      poster_path: buildImageUrl(m.poster_path),
      vote_average: m.vote_average,
      release_date: m.release_date,
    }));
    res.json({ results: list });
  } catch (err) {
    console.error('Popular error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Failed to fetch popular.' });
  }
});

router.get('/catalog', verifyToken, async (req, res) => {
  try {
    const subscription = req.user.subscription;
    const [featuredRes, trendingRes, topRatedRes, popularRes] = await Promise.all([
      axios.get(`${TMDB_BASE}/movie/now_playing`, { ...getTmdbOptions(), params: { page: 1 } }),
      axios.get(`${TMDB_BASE}/trending/movie/week`, getTmdbOptions()),
      axios.get(`${TMDB_BASE}/movie/top_rated`, { ...getTmdbOptions(), params: { page: 1 } }),
      axios.get(`${TMDB_BASE}/movie/popular`, { ...getTmdbOptions(), params: { page: 1 } }),
    ]);
    const mapList = (arr, limit = 20) =>
      (arr || []).slice(0, limit).map((m) => ({
        id: m.id,
        title: m.title,
        poster_path: buildImageUrl(m.poster_path),
        vote_average: m.vote_average,
        release_date: m.release_date,
        overview: m.overview,
      }));
    res.json({
      subscription,
      featured: featuredRes.data.results?.[0]
        ? {
            id: featuredRes.data.results[0].id,
            title: featuredRes.data.results[0].title,
            overview: featuredRes.data.results[0].overview,
            backdrop_path: buildImageUrl(featuredRes.data.results[0].backdrop_path, 'original'),
            poster_path: buildImageUrl(featuredRes.data.results[0].poster_path),
            vote_average: featuredRes.data.results[0].vote_average,
          }
        : null,
      trending: mapList(trendingRes.data.results),
      topRated: mapList(topRatedRes.data.results),
      popular: mapList(popularRes.data.results),
    });
  } catch (err) {
    console.error('Catalog error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Failed to fetch catalog.' });
  }
});

module.exports = router;
