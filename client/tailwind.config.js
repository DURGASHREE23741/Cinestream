/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        'netflix-bg': '#141414',
        'netflix-red': '#e50914',
        'netflix-input': 'rgba(30, 30, 30, 0.95)',
      },
    },
  },
  plugins: [],
};
