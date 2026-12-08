/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '380px',
      },
      colors: {
        midnight: {
          DEFAULT: '#101C2C',
          deep: '#0A131E',
          elevated: '#16263B',
          muted: '#1F334D',
        },
        ivory: {
          DEFAULT: '#F3EFE6',
          warm: '#EAE4D6',
          paper: '#FAF8F3',
        },
        gold: {
          DEFAULT: '#C6A66B',
          light: '#DBC08E',
          dark: '#82642F',
        },
        charcoal: {
          DEFAULT: '#292929',
          muted: '#57534E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.22em',
        mast: '0.32em',
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(10, 19, 30, 0.28)',
        plate: '0 20px 45px -12px rgba(16, 28, 44, 0.14)',
      },
    },
  },
  plugins: [],
};
