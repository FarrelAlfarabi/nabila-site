/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF3E6',
        ink: { DEFAULT: '#1E1B16', soft: '#4A453C' },
        teal: { DEFAULT: '#86D9CC', dark: '#4FAE9E' },
        coral: { DEFAULT: '#F6C2B0', dark: '#E38A6C' },
        gold: { DEFAULT: '#F6C445', dark: '#D9A324' },
      },
      fontFamily: {
        display: ['"Fredoka"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
