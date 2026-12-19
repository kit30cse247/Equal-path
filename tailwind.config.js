/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          deep: '#4C1D95',
          purple: '#6D28D9',
          lavender: '#EDE9FE',
          softBlue: '#DBEAFE',
          sky: '#3B82F6',
        },
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(76, 29, 149, 0.12), 0 4px 12px -4px rgba(59, 130, 246, 0.08)',
        card: '0 4px 20px -2px rgba(76, 29, 149, 0.08)',
      },
    },
  },
  plugins: [],
};
