/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'blue-900': '#074375',
        'blue-700': '#0a4b78',
        'blue-600': '#336699',
        'pink-600': '#b6145b',
        'amber-900': '#261900',
        'amber-200': '#ffdea5',
      },
      fontFamily: {
        baskerville: ['"Libre Baskerville"', 'serif'],
        serif: ['"EB Garamond"', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '48px': '48px',
      },
    },
  },
  plugins: [],
};
