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
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        cocoon: {
          950: '#0b111c',
          900: '#111827',
          800: '#1e293b',
          700: '#334155',
          400: '#38bdf8',
          300: '#7dd3fc',
        },
        crystal: {
          cyan: '#0284c7',
          ice: '#bae6fd',
          pulse: '#059669',
          amber: '#d97706',
          crimson: '#e11d48',
          violet: '#7c3aed',
        },
      },
    },
  },
  plugins: [],
};
