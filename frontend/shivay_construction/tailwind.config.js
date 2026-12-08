/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#1B1D1A', soft: '#2A2E29', muted: '#5D625A' },
        moss: { DEFAULT: '#3F4B3E', light: '#6B7A68' },
        stone: { DEFAULT: '#ECE6DB', dark: '#DCD3C4' },
        paper: '#F7F4EE',
        clay: { DEFAULT: '#B0532C', dark: '#8C3F1E', light: '#D98B61' },
        sand: '#D6C3A0',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { site: '1280px' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 40s linear infinite' },
    },
  },
  plugins: [],
};
