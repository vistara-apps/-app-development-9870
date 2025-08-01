/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'middle-earth': {
          50: '#f8f6f0',
          100: '#e8e0d1',
          200: '#d4c4a8',
          300: '#b8a082',
          400: '#a08660',
          500: '#8b6f47',
          600: '#705a3a',
          700: '#5a4530',
          800: '#48372a',
          900: '#3a2c22'
        },
        'ring': {
          gold: '#FFD700',
          silver: '#C0C0C0'
        }
      },
      fontFamily: {
        'medieval': ['Cinzel', 'serif'],
        'hobbit': ['Merriweather', 'serif']
      }
    },
  },
  plugins: [],
}