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
        display: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        cocoon: {
          950: '#070b15',
          900: '#0e1526',
          850: '#131d33',
          800: '#1b2844',
          700: '#2d3f63',
          400: '#5ec8f2',
          300: '#9be0fb',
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
