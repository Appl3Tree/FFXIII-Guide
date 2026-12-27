/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      opacity: {
        8: '0.08',
        12: '0.12',
        18: '0.18',
      },
      fontFamily: {
        display: ['"Rajdhani"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        cocoon: {
          950: '#040914',
          900: '#081224',
          800: '#0f1f3a',
          700: '#1a3258',
          400: '#38bdf8',
          300: '#7dd3fc',
        },
        crystal: {
          cyan: '#22d3ee',
          ice: '#a5f3fc',
          pulse: '#34d399',
          amber: '#fbbf24',
          crimson: '#fb7185',
          violet: '#a78bfa',
        },
      },
    },
  },
  plugins: [],
};
