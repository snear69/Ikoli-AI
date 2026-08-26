/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F6F6',
        card: '#FFFFFF',
        brand: {
          DEFAULT: '#DE322D',
          50: '#FDF2F2',
          100: '#FDE8E8',
          500: '#DE322D',
          600: '#C7241F',
          700: '#A31B17',
        },
        dark: {
          DEFAULT: '#161616',
          50: '#2A2A2A',
          100: '#232323',
          200: '#1F1F1F',
          300: '#161616',
          400: '#0F0F0F',
          900: '#080808',
        },
        surface: {
          light: '#FFFFFF',
          muted: '#F0F0F0',
          border: '#E5E5E5',
        },
        textMuted: '#6B7280',
      },
      fontFamily: {
        sans: ['Geist', 'Plus Jakarta Sans', 'Inter', '-apple-system', 'sans-serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'monospace'],
        display: ['Geist', 'Stack Sans Headline', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.025em',
        normal: '0em',
        wide: '0.04em',
        widest: '0.12em',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marqueeReverse 30s linear infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
