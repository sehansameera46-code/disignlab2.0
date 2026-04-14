import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        foreground: '#f0f0f0',
        indigo: {
          DEFAULT: '#4f46e5',
          glow: 'rgba(79,70,229,0.15)',
        },
        cyan: {
          DEFAULT: '#06b6d4',
          glow: 'rgba(6,182,212,0.5)',
        },
        glass: {
          DEFAULT: 'rgba(255,255,255,0.04)',
          border: 'rgba(255,255,255,0.08)',
          hover: 'rgba(255,255,255,0.08)',
        },
        muted: '#888888',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      backdropBlur: {
        glass: '20px',
      },
      animation: {
        'blob': 'blobMove 18s ease-in-out infinite alternate',
        'pulse-glow': 'pulse 2s ease infinite',
        'gradient': 'gradShift 4s ease infinite alternate',
        'slide-up': 'slideUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-up': 'fadeUp 0.8s ease both',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        blobMove: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(60px, 40px) scale(1.1)' },
          '100%': { transform: 'translate(-40px, 60px) scale(0.95)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.3)' },
        },
        gradShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        slideUp: {
          from: { transform: 'translateY(100%)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
