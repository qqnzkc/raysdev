import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08090C',
          900: '#0B0D11',
          850: '#0F1218',
          800: '#131720',
          700: '#1A1F2A',
          600: '#242B38',
        },
        accent: {
          DEFAULT: '#6D5DFB',
          light: '#8F82FF',
          dark: '#5A49E8',
          soft: 'rgba(109, 93, 251, 0.12)',
          softer: 'rgba(109, 93, 251, 0.07)',
        },
        mist: {
          DEFAULT: '#E9ECF2',
          dim: '#A2ABBA',
          faint: '#6C7684',
        },
      },
      fontFamily: {
        display: ['"Unbounded Variable"', 'Unbounded', 'system-ui', 'sans-serif'],
        body: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-1': ['clamp(2.35rem, 1.2rem + 4.6vw, 4.05rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-2': ['clamp(1.9rem, 1.15rem + 2.9vw, 3.1rem)', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        'display-3': ['clamp(1.45rem, 1.1rem + 1.5vw, 2.05rem)', { lineHeight: '1.22', letterSpacing: '-0.01em' }],
        lead: ['clamp(1.05rem, 0.98rem + 0.35vw, 1.25rem)', { lineHeight: '1.65' }],
      },
      maxWidth: {
        shell: '1200px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(109, 93, 251, 0.25), 0 12px 40px -12px rgba(109, 93, 251, 0.35)',
        card: '0 1px 0 0 rgba(255, 255, 255, 0.03) inset, 0 24px 48px -24px rgba(0, 0, 0, 0.55)',
        lift: '0 32px 64px -28px rgba(0, 0, 0, 0.7)',
      },
      borderRadius: {
        card: '22px',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #6D5DFB 0%, #8F82FF 55%, #5A8BFF 100%)',
        'hairline': 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.9' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
