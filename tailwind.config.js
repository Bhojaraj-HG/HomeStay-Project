/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17231d',
        pine: '#294638',
        moss: '#6d7f62',
        cream: '#f5f1e8',
        sand: '#ded4c0',
        clay: '#b66b4c',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(23,35,29,.12)',
      },
    },
  },
  plugins: [],
}