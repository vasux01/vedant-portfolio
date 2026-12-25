/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        spider: {
          bg: 'var(--sv-bg)',
          panel: 'var(--sv-panel)',
          crimson: 'var(--sv-primary)',
          cyan: 'var(--sv-secondary)',
          yellow: 'var(--sv-accent)',
        },
      },
      fontFamily: {
        comic: ['"Bangers"', 'cursive'],
        display: ['"Anton"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        comic: '6px 6px 0px 0px var(--sv-primary), -3px -3px 0px 0px var(--sv-secondary)',
        'comic-yellow': '6px 6px 0px 0px var(--sv-accent)',
        'comic-cyan': '6px 6px 0px 0px var(--sv-secondary)',
      },
    },
  },
  plugins: [],
};
