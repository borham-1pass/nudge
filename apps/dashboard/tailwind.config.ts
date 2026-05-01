import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-arabic)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#1e1b4b',
          950: '#0f0e2a',
        },
        accent: {
          400: '#34d399',
          500: '#10b981',
        },
        dark: {
          bg:       '#0a0a12',
          surface1: '#111120',
          surface2: '#1a1a2e',
          border:   '#2e3450',
        },
      },
      borderColor: {
        DEFAULT: '#2e3450',
      },
    },
  },
  plugins: [],
}

export default config
