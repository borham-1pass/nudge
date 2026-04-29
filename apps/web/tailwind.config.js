/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
          950: '#1E1B4B',
        },
        accent: {
          50:  '#F7FEE7',
          100: '#ECFCCB',
          200: '#D9F99D',
          300: '#BEF264',
          400: '#A3E635',
          500: '#84CC16',
          600: '#65A30D',
          700: '#4D7C0F',
        },
        dark: {
          bg:       '#0B0D18',
          surface1: '#141828',
          surface2: '#1C2035',
          surface3: '#252A42',
          border:   '#2E3450',
        },
        neutral: {
          50:  '#F8F9FC',
          100: '#F1F3F9',
          200: '#E2E6F0',
          300: '#C8CDD8',
          400: '#9AA1B4',
          500: '#6B7385',
          600: '#4A5168',
          700: '#353A4F',
          800: '#22263A',
          900: '#141828',
        }
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        arabic:  ['var(--font-arabic)', 'IBM Plex Sans Arabic', 'Noto Sans Arabic', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Inter', 'system-ui', 'sans-serif'],
        mono:    ['IBM Plex Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'glow-brand':  '0 0 40px rgba(99,102,241,0.4), 0 4px 20px rgba(99,102,241,0.3)',
        'glow-accent': '0 0 40px rgba(163,230,53,0.35), 0 4px 20px rgba(163,230,53,0.25)',
        'card-dark':   '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
        'card-light':  '0 2px 12px rgba(11,13,24,0.08), 0 1px 3px rgba(11,13,24,0.04)',
      },
      backgroundImage: {
        'gradient-brand':   'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
        'gradient-accent':  'linear-gradient(135deg, #A3E635 0%, #84CC16 100%)',
        'gradient-hero':    'linear-gradient(135deg, #1E1B4B 0%, #312E81 40%, #1C2035 100%)',
        'gradient-card':    'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        'mesh-hero':        `
          radial-gradient(at 40% 20%, rgba(99,102,241,0.3) 0px, transparent 50%),
          radial-gradient(at 80% 0%, rgba(124,58,237,0.2) 0px, transparent 50%),
          radial-gradient(at 0% 50%, rgba(163,230,53,0.12) 0px, transparent 50%)
        `,
      },
      animation: {
        'fade-up':      'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in':      'fadeIn 0.4s ease forwards',
        'scale-in':     'scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'float':        'float 3s ease-in-out infinite',
        'float-slow':   'float 5s ease-in-out infinite',
        'shimmer':      'shimmer 2.5s linear infinite',
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
        'slide-right':  'slideRight 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'spin-slow':    'spin 8s linear infinite',
        'bounce-soft':  'bounceSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%':      { opacity: '1',   transform: 'scale(1.05)' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
