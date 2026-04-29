import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tecdia: {
          cyan:    '#4ED7F1',
          sky:     '#6FE6FC',
          ice:     '#A8F1FF',
          yellow:  '#FFFA8D',
          dark:    '#0a0f1e',   // unified — used everywhere
          chat:    '#0a0f1e',   // now same dark blue (was grey #1a1a1a)
          sidebar: '#0d1424',   // slightly lighter dark-blue sidebar
        }
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'fade-in':    'fade-in 1s ease-out forwards',
        'slide-up':   'slide-up 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%':       { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%':   { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
      },
    },
  },
  plugins: [
    typography,
  ],
}
