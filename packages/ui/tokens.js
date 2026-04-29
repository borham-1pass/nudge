/**
 * NUDGE — Brand Design System
 * 
 * Brand Philosophy:
 * Rekaz owns red/coral. We own deep violet-indigo + electric lime accent.
 * Modern, premium, Arabic-first. Inspired by Linear, Vercel, and Framer.
 * Feels like a tech company, not a legacy SaaS.
 */

const nudgeTokens = {

  // ─── BRAND COLORS ───────────────────────────────────────────────
  colors: {

    // Primary — Deep Indigo (trust, premium, technology)
    primary: {
      50:  '#EEF2FF',
      100: '#E0E7FF',
      200: '#C7D2FE',
      300: '#A5B4FC',
      400: '#818CF8',
      500: '#6366F1',  // ← Main brand color
      600: '#4F46E5',  // ← CTA buttons
      700: '#4338CA',
      800: '#3730A3',
      900: '#312E81',
      950: '#1E1B4B',  // ← Dark backgrounds
    },

    // Accent — Electric Lime (energy, action, sports/salon vibe)
    accent: {
      50:  '#F7FEE7',
      100: '#ECFCCB',
      200: '#D9F99D',
      300: '#BEF264',
      400: '#A3E635',  // ← Main accent
      500: '#84CC16',
      600: '#65A30D',
      700: '#4D7C0F',
      800: '#3F6212',
      900: '#365314',
    },

    // Neutral — Warm slate (Arabic-friendly, not cold gray)
    neutral: {
      0:   '#FFFFFF',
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
      950: '#0B0D18',  // ← Darkest bg
    },

    // Semantic
    success: { light: '#ECFDF5', main: '#10B981', dark: '#065F46' },
    warning: { light: '#FFFBEB', main: '#F59E0B', dark: '#92400E' },
    error:   { light: '#FEF2F2', main: '#EF4444', dark: '#991B1B' },
    info:    { light: '#EFF6FF', main: '#3B82F6', dark: '#1E40AF' },

    // Dark mode surfaces
    dark: {
      bg:        '#0B0D18',
      surface1:  '#141828',
      surface2:  '#1C2035',
      surface3:  '#252A42',
      border:    '#2E3450',
      borderSub: '#1C2035',
    }
  },

  // ─── TYPOGRAPHY ─────────────────────────────────────────────────
  typography: {
    fonts: {
      arabic:  '"IBM Plex Sans Arabic", "Noto Sans Arabic", system-ui, sans-serif',
      latin:   '"Inter", "IBM Plex Sans", system-ui, sans-serif',
      mono:    '"IBM Plex Mono", "Fira Code", monospace',
      display: '"Cal Sans", "Inter", system-ui, sans-serif',
    },
    scale: {
      xs:   { size: '12px', lineHeight: '16px', letterSpacing: '0.02em' },
      sm:   { size: '14px', lineHeight: '20px', letterSpacing: '0.01em' },
      base: { size: '16px', lineHeight: '24px', letterSpacing: '0' },
      lg:   { size: '18px', lineHeight: '28px', letterSpacing: '-0.01em' },
      xl:   { size: '20px', lineHeight: '30px', letterSpacing: '-0.01em' },
      '2xl':{ size: '24px', lineHeight: '32px', letterSpacing: '-0.02em' },
      '3xl':{ size: '30px', lineHeight: '38px', letterSpacing: '-0.02em' },
      '4xl':{ size: '36px', lineHeight: '44px', letterSpacing: '-0.03em' },
      '5xl':{ size: '48px', lineHeight: '56px', letterSpacing: '-0.04em' },
      '6xl':{ size: '60px', lineHeight: '68px', letterSpacing: '-0.04em' },
      '7xl':{ size: '72px', lineHeight: '80px', letterSpacing: '-0.05em' },
    },
    weights: { light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 },
  },

  // ─── SPACING ────────────────────────────────────────────────────
  spacing: {
    px: '1px', 0.5: '2px', 1: '4px', 1.5: '6px', 2: '8px',
    2.5: '10px', 3: '12px', 3.5: '14px', 4: '16px', 5: '20px',
    6: '24px', 7: '28px', 8: '32px', 9: '36px', 10: '40px',
    12: '48px', 14: '56px', 16: '64px', 20: '80px', 24: '96px',
    32: '128px', 40: '160px', 48: '192px', 56: '224px', 64: '256px',
  },

  // ─── BORDER RADIUS ──────────────────────────────────────────────
  radius: {
    none: '0', sm: '4px', base: '8px', md: '10px',
    lg: '14px', xl: '18px', '2xl': '24px', '3xl': '32px', full: '9999px',
  },

  // ─── SHADOWS ────────────────────────────────────────────────────
  shadows: {
    xs:  '0 1px 2px rgba(11,13,24,0.08)',
    sm:  '0 2px 4px rgba(11,13,24,0.10), 0 1px 2px rgba(11,13,24,0.06)',
    md:  '0 4px 12px rgba(11,13,24,0.12), 0 2px 4px rgba(11,13,24,0.08)',
    lg:  '0 8px 24px rgba(11,13,24,0.14), 0 4px 8px rgba(11,13,24,0.08)',
    xl:  '0 16px 48px rgba(11,13,24,0.18), 0 8px 16px rgba(11,13,24,0.10)',
    '2xl':'0 32px 64px rgba(11,13,24,0.22), 0 16px 32px rgba(11,13,24,0.12)',
    // Glow effects for CTAs
    glowPrimary: '0 0 32px rgba(99,102,241,0.4), 0 4px 16px rgba(99,102,241,0.3)',
    glowAccent:  '0 0 32px rgba(163,230,53,0.35), 0 4px 16px rgba(163,230,53,0.25)',
    // Card inner light
    inset: 'inset 0 1px 0 rgba(255,255,255,0.06)',
  },

  // ─── ANIMATIONS ─────────────────────────────────────────────────
  animation: {
    duration: { fast: '120ms', base: '200ms', slow: '350ms', slower: '500ms', slowest: '800ms' },
    easing: {
      default:    'cubic-bezier(0.16, 1, 0.3, 1)',   // expo out — snappy
      in:         'cubic-bezier(0.4, 0, 1, 1)',
      out:        'cubic-bezier(0, 0, 0.2, 1)',
      inOut:      'cubic-bezier(0.4, 0, 0.2, 1)',
      spring:     'cubic-bezier(0.34, 1.56, 0.64, 1)', // overshoot spring
      bounce:     'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
    },
    keyframes: {
      fadeUp:    'fadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      fadeIn:    'fadeIn 0.3s ease forwards',
      slideIn:   'slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      scaleIn:   'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      shimmer:   'shimmer 2s linear infinite',
      pulse:     'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      float:     'float 3s ease-in-out infinite',
    }
  },

  // ─── GRADIENTS ──────────────────────────────────────────────────
  gradients: {
    brand:       'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    brandDark:   'linear-gradient(135deg, #312E81 0%, #1E1B4B 100%)',
    accent:      'linear-gradient(135deg, #A3E635 0%, #84CC16 100%)',
    hero:        'linear-gradient(135deg, #1E1B4B 0%, #312E81 40%, #1C2035 100%)',
    card:        'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
    glow:        'radial-gradient(ellipse at top, rgba(99,102,241,0.15) 0%, transparent 70%)',
    mesh:        `
      radial-gradient(at 40% 20%, rgba(99,102,241,0.3) 0px, transparent 50%),
      radial-gradient(at 80% 0%,  rgba(124,58,237,0.2) 0px, transparent 50%),
      radial-gradient(at 0%  50%, rgba(163,230,53,0.15) 0px, transparent 50%),
      radial-gradient(at 80% 50%, rgba(99,102,241,0.2)  0px, transparent 50%),
      radial-gradient(at 0%  100%,rgba(79,70,229,0.25)  0px, transparent 50%)
    `,
  },

  // ─── LOTTIE ANIMATIONS (URLs / local paths) ──────────────────────
  lotties: {
    // Hero section
    heroBooking:     '/animations/hero-booking.json',      // Calendar + booking flow
    heroWhatsapp:    '/animations/hero-whatsapp.json',     // WhatsApp message bubble
    // Feature sections  
    featPayment:     '/animations/feat-payment.json',      // Card payment success
    featAnalytics:   '/animations/feat-analytics.json',   // Chart growing
    featMembership:  '/animations/feat-membership.json',   // Badge/card flip
    featSchedule:    '/animations/feat-schedule.json',     // Calendar scheduling
    // Empty states
    emptyBookings:   '/animations/empty-bookings.json',
    emptyClients:    '/animations/empty-clients.json',
    // Loading & feedback
    success:         '/animations/success-check.json',
    loading:         '/animations/loading-dots.json',
    confetti:        '/animations/confetti.json',
    // Onboarding steps
    onboard1:        '/animations/onboard-setup.json',
    onboard2:        '/animations/onboard-clients.json',
    onboard3:        '/animations/onboard-payments.json',
    // Sectors
    sportClub:       '/animations/sector-sport.json',
    salon:           '/animations/sector-salon.json',
  },

  // ─── COMPONENT TOKENS ───────────────────────────────────────────
  components: {
    button: {
      primary:   { bg: '#4F46E5', hover: '#4338CA', text: '#FFFFFF', shadow: '0 0 32px rgba(99,102,241,0.4)' },
      accent:    { bg: '#A3E635', hover: '#84CC16', text: '#1E1B4B', shadow: '0 0 32px rgba(163,230,53,0.35)' },
      ghost:     { bg: 'transparent', hover: 'rgba(99,102,241,0.1)', text: '#6366F1', border: '1px solid rgba(99,102,241,0.3)' },
      dark:      { bg: '#1C2035', hover: '#252A42', text: '#FFFFFF', border: '1px solid #2E3450' },
    },
    card: {
      default:   { bg: '#FFFFFF', border: '1px solid #E2E6F0', shadow: '0 2px 8px rgba(11,13,24,0.08)' },
      dark:      { bg: '#141828', border: '1px solid #2E3450', shadow: '0 4px 24px rgba(0,0,0,0.4)' },
      glass:     { bg: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', backdrop: 'blur(12px)' },
      hover:     { transform: 'translateY(-2px)', shadow: '0 8px 32px rgba(11,13,24,0.16)' },
    },
    input: {
      default:   { bg: '#FFFFFF', border: '1px solid #C8CDD8', focus: '2px solid #6366F1', radius: '10px' },
      dark:      { bg: '#1C2035', border: '1px solid #2E3450', focus: '2px solid #6366F1', radius: '10px' },
    },
    badge: {
      active:    { bg: '#ECFDF5', text: '#10B981', border: '1px solid #A7F3D0' },
      inactive:  { bg: '#F1F3F9', text: '#6B7385', border: '1px solid #E2E6F0' },
      pro:       { bg: 'linear-gradient(135deg, #4F46E5, #7C3AED)', text: '#FFFFFF' },
    }
  }
}

module.exports = nudgeTokens
