import typography from '@tailwindcss/typography';
import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      colors: {
        neural: {
          50: '#FFFFFF',
          100: '#F7F8FA',
          200: '#E7EAF0',
          300: '#1F2A37', /* night ink accent */
          400: '#334155',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1F2A37',
          900: '#111827',
        },
        plasma: {
          300: '#334155',
          400: '#475569',
          500: '#64748B',
          600: '#94A3B8',
        },
        void: {
          50: '#111827',   /* night - used as main text */
          100: '#1F2A37',
          200: '#475569',  /* muted text */
          300: '#64748B',
          400: '#94A3B8',
          500: '#CBD5E1',
          600: '#E7EAF0',  /* borders */
          700: '#F1F4F8',  /* elevated */
          800: '#FAFAF8',  /* page bg */
          900: '#FFFFFF',  /* card/surface */
        }
      },
      backgroundImage: {
        'neural-grid': `
          linear-gradient(rgba(17, 24, 39, 0.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(17, 24, 39, 0.035) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'grid-sm': '40px 40px',
        'grid-lg': '80px 80px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 7s ease-in-out infinite',
        'scan': 'scan 6s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      boxShadow: {
        'neural': '0 8px 24px rgba(17, 24, 39, 0.06), 0 0 0 1px rgba(17, 24, 39, 0.06)',
        'neural-lg': '0 18px 50px rgba(17, 24, 39, 0.10), 0 0 0 1px rgba(17, 24, 39, 0.08)',
        'plasma': '0 8px 24px rgba(17, 24, 39, 0.06)',
        'inner-neural': 'inset 0 1px 0 rgba(255,255,255,0.8)',
      },
      typography: (theme: any) => ({
        DEFAULT: {
          css: {
            color: theme('colors.void.100'),
            lineHeight: '1.8',
            fontSize: '1.02rem',
            'h1, h2, h3, h4': {
              color: '#111827',
              fontFamily: theme('fontFamily.display').join(','),
              fontWeight: '700',
              letterSpacing: '-0.02em',
            },
            a: {
              color: '#111827',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(17,24,39,0.35)',
              transition: 'all 0.2s ease',
              '&:hover': { color: '#000000', borderBottomColor: '#111827' },
            },
            strong: { color: '#111827', fontWeight: '600' },
            code: {
              color: '#1F2A37',
              backgroundColor: '#F1F4F8',
              padding: '0.2rem 0.4rem',
              borderRadius: '0.25rem',
              fontWeight: '400',
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            pre: {
              backgroundColor: '#F7F8FA',
              border: '1px solid rgba(17,24,39,0.1)',
              borderRadius: '0.75rem',
              padding: '1.5rem',
            },
            blockquote: {
              borderLeftColor: '#111827',
              backgroundColor: 'rgba(17,24,39,0.03)',
              fontStyle: 'italic',
              padding: '1rem 1.5rem',
              borderRadius: '0 0.5rem 0.5rem 0',
              color: theme('colors.void.200'),
            },
          },
        },
      }),
    },
  },
  plugins: [
    typography,
    daisyui
  ],
  daisyui: {
    themes: [
      {
        whitenight: {
          "primary": "#111827",
          "primary-content": "#FFFFFF",
          "secondary": "#475569",
          "secondary-content": "#FFFFFF",
          "accent": "#1F2A37",
          "accent-content": "#FFFFFF",
          "neutral": "#1F2A37",
          "neutral-content": "#F8FAFC",
          "base-100": "#FAFAF8",
          "base-200": "#F1F4F8",
          "base-300": "#E7EAF0",
          "base-content": "#1F2A37",
          "info": "#334155",
          "success": "#166534",
          "warning": "#92400E",
          "error": "#B91C1C",
        },
      },
      {
        blackglass: {
          "primary": "#F8FAFC",
          "primary-content": "#0A0C10",
          "secondary": "#94A3B8",
          "secondary-content": "#0A0C10",
          "accent": "#E2E8F0",
          "accent-content": "#0A0C10",
          "neutral": "#0F1218",
          "neutral-content": "#F8FAFC",
          "base-100": "#07080B",
          "base-200": "#0E1117",
          "base-300": "#1A1F29",
          "base-content": "#F1F5F9",
          "info": "#94A3B8",
          "success": "#10B981",
          "warning": "#F59E0B",
          "error": "#EF4444",
        },
      },
    ],
    darkTheme: "blackglass",
    base: true,
    styled: true,
    utils: true,
    logs: false,
  },
}
