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
        display: ['var(--font-display)', '"Rajdhani"', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', '"Share Tech Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        cocoon: {
          950: '#060b14',
          900: '#0b1324',
          850: '#101b32',
          800: '#162542',
          700: '#253b63',
          400: '#38bdf8',
          300: '#bae6fd',
        },
        crystal: {
          cyan: '#0284c7',
          ice: '#bae6fd',
          pearl: '#e8eef8',
          pulse: '#10b981',
          amber: '#f59e0b',
          crimson: '#f43f5e',
          violet: '#8b5cf6',
        },
      },
    },
  },
  plugins: [],
};
