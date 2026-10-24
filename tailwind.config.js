/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans JP"', 'system-ui', 'sans-serif'],
        display: ['"Zen Kaku Gothic New"', '"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f6f5f1',
          100: '#ece9e0',
          200: '#d6d0c0',
          300: '#b3a991',
          400: '#8a7d63',
          500: '#6b5f49',
          600: '#524937',
          700: '#3d3628',
          800: '#2a261c',
          900: '#1a1812',
        },
        teal: {
          50: '#effcf7',
          100: '#d6f5e8',
          200: '#aeebd3',
          300: '#7cdab8',
          400: '#45c099',
          500: '#1f9f7e',
          600: '#138066',
          700: '#126553',
          800: '#114f43',
          900: '#0f3f37',
        },
        coral: {
          50: '#fff4ee',
          100: '#ffe3d4',
          200: '#ffc4a8',
          300: '#ff9b73',
          400: '#fb7444',
          500: '#ec5621',
          600: '#c93f14',
          700: '#a32f13',
          800: '#7c2616',
          900: '#5c2014',
        },
      },
      boxShadow: {
        soft: '0 18px 50px -20px rgba(26,24,18,0.35)',
        card: '0 30px 60px -30px rgba(26,24,18,0.4)',
        glow: '0 0 0 1px rgba(255,255,255,0.5), 0 30px 70px -30px rgba(31,159,126,0.45)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-slow': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        marquee: 'marquee 32s linear infinite',
        'marquee-slow': 'marquee-slow 38s linear infinite',
      },
    },
  },
  plugins: [],
};
