/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        saffron: {
          50: '#fff8ed',
          100: '#ffefd6',
          200: '#ffdba8',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
        navy: {
          800: '#1e293b',
          900: '#0f172a',
          950: '#090e1a',
        },
      },
    },
  },
  plugins: [],
};
