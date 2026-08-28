/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#090909',
        charcoal: '#141414',
        surface: '#1c1c1c',
        'surface-elevated': '#242424',
        yellow: {
          brand: '#FFC400',
          warm: '#FFD84D',
          light: '#FFF5D0',
          dark: '#CCA000',
          muted: '#806200',
        },
        offwhite: '#F8F8F5',
        muted: '#A8A8A8',
        'border-dark': '#2B2B2B',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'glow-yellow': '0 0 25px rgba(255, 196, 0, 0.25)',
        'glow-yellow-sm': '0 0 12px rgba(255, 196, 0, 0.2)',
        'card-dark': '0 10px 30px -5px rgba(0, 0, 0, 0.8)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}

