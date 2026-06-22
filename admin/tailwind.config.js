/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172026',
        mist: '#f5f7f7',
        field: '#e8eef0',
        storm: '#39515c',
        signal: '#0f766e',
        amber: '#b45309',
        danger: '#b91c1c',
      },
    },
  },
  plugins: [],
};
