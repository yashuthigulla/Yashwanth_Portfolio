/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        paper: '#f7f4ed',
        vellum: '#e9e1d2',
        ink: '#111827',
        smoke: '#56616f',
        copper: '#b35a32',
        teal: '#006d77',
        plum: '#5c4a86',
        raisin: '#18151d',
      },
      boxShadow: {
        premium: '0 28px 80px rgba(17, 24, 39, 0.16)',
        lift: '0 18px 48px rgba(17, 24, 39, 0.10)',
      },
    },
  },
  plugins: [],
};
