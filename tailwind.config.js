/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Cairo', 'IBM Plex Sans Arabic', 'sans-serif'],
        display: ['Cairo', 'sans-serif'],
        body: ['IBM Plex Sans Arabic', 'sans-serif'],
      },
      colors: {
        bg: {
          base: '#0B0B0F',
          card: '#15151D',
          elevated: '#1C1C28',
          overlay: '#22223A',
        },
        violet: {
          50: '#f4f0ff',
          100: '#ede5ff',
          200: '#dacefc',
          300: '#bea8f8',
          400: '#9d78f3',
          500: '#7C3AED',
          600: '#6b28d9',
          700: '#5b1fc0',
          800: '#4d1d9e',
          900: '#3f1880',
        },
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#F59E0B',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        surface: {
          DEFAULT: '#A1A1AA',
          muted: '#71717A',
          dim: '#52525B',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
        'glow-violet': 'radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)',
        'glow-amber': 'radial-gradient(circle, rgba(245,158,11,0.25) 0%, transparent 70%)',
        'hero-gradient': 'linear-gradient(135deg, #7C3AED 0%, #F59E0B 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(124,58,237,0.08) 0%, rgba(245,158,11,0.05) 100%)',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(124,58,237,0.3)',
        'glow-md': '0 0 40px rgba(124,58,237,0.25)',
        'glow-lg': '0 0 80px rgba(124,58,237,0.2)',
        'glow-amber': '0 0 30px rgba(245,158,11,0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
        'glass-hover': '0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,58,237,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.2)',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'float': 'float 7s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'pulse-glow-amber': 'pulseGlowAmber 4s ease-in-out 2s infinite',
        'spin-slow': 'spin 25s linear infinite',
        'spin-reverse': 'spinReverse 30s linear infinite',
        'gradient-x': 'gradientX 6s ease infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'border-glow': 'borderGlow 3s ease-in-out infinite',
        'text-gradient': 'textGradient 4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-14px) rotate(1deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-1deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        pulseGlowAmber: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.08)' },
        },
        spinReverse: {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        borderGlow: {
          '0%, 100%': { borderColor: 'rgba(124,58,237,0.3)' },
          '50%': { borderColor: 'rgba(245,158,11,0.5)' },
        },
        textGradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
