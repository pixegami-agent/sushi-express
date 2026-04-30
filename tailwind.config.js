/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'sushi-red': '#C41E3A',
        'sushi-dark': '#1a1a1a',
        'sushi-gold': '#D4AF37',
      },
      fontFamily: {
        'sans': ['system-ui', 'sans-serif'],
        'display': ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
