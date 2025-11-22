/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        display: ['Cinzel', 'serif'],
      },
      colors: {
        goth: {
          black: '#050505',
          dark: '#0a0a0a',
          panel: '#121212',
          border: '#27272a',
          text: '#d4d4d8',
          accent: '#7f1d1d', // Blood red
          muted: '#52525b'
        }
      }
    }
  },
  plugins: [],
}