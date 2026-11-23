import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#0a0b0a',
        'void-surface': '#101211',
        'void-raised': '#161818',
        paper: '#fafafa',
        'paper-soft': '#f4f4f2',
        'paper-warm': '#f0efe9',
        ink: '#141614',
        'ink-soft': '#2f2f2f',
        text: '#f2f2f2',
        muted: '#9aa09a',
        faint: '#6d716d',
        inkText: '#3f3f3f',
        line: 'rgba(255,255,255,0.08)',
        'line-strong': 'rgba(255,255,255,0.14)',
        'line-light': 'rgba(20,22,20,0.12)',
        'line-stronger': 'rgba(20,22,20,0.2)',
        signal: {
          critical: '#e5484d',
          warning: '#e8a33d',
          stable: '#2f9e6e',
        },
        accent: {
          400: '#5cadff',
          500: '#2d8cff',
          600: '#0d6efd',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'ui-monospace', 'monospace'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        control: '8px',
        pill: '9999px',
      },
      fontSize: {
        'display-xs': ['13px', { lineHeight: '1.6' }],
        'display-sm': ['20px', { lineHeight: '1.35', letterSpacing: '-0.02em' }],
        'display-md': ['32px', { lineHeight: '1.15', letterSpacing: '-0.03em' }],
        'display-lg': ['42px', { lineHeight: '1.1', letterSpacing: '-0.035em' }],
        'display-xl': ['64px', { lineHeight: '1.02', letterSpacing: '-0.04em' }],
        'display-2xl': ['88px', { lineHeight: '0.98', letterSpacing: '-0.045em' }],
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'word-in': {
          from: { opacity: '0', transform: 'translateY(0.35em)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'grain': {
          '0%': { transform: 'translate(0,0)' },
          '100%': { transform: 'translate(2%,2%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in': 'fade-in 0.9s cubic-bezier(0.65,0,0.35,1) both',
        'word-in': 'word-in 0.8s cubic-bezier(0.16,1,0.3,1) both',
        'pulse-soft': 'pulse-soft 3.2s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
      },
      transitionDuration: {
        fast: '180ms',
        base: '300ms',
        slow: '600ms',
        cinema: '900ms',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16,1,0.3,1)',
        'out-soft': 'cubic-bezier(0.65,0,0.35,1)',
      },
      lineHeight: {
        tight: '1.05',
        display: '1.05',
      },
      letterSpacing: {
        tight: '-0.04em',
        display: '-0.045em',
      },
    },
  },
  plugins: [],
}
export default config
