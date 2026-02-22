/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        'cinestream-bg': '#141414',
        'cinestream-red': '#e50914',
        'cinestream-input': 'rgba(30, 30, 30, 0.95)',
      },
    },
  },
  plugins: [],
};
