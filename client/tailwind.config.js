/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        brandblue: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          500: '#1D63B8',
          600: '#17529B',
          700: '#123F78',
        },
        brandorange: {
          400: '#FB9B3C',
          500: '#F48C25',
          600: '#DF7814',
        },
        navy: {
          800: '#1A365D',
          900: '#132B4C',
          950: '#0F2342',
        },
      },
      boxShadow: {
        soft: '0 14px 36px -12px rgba(15, 23, 42, 0.08)',
        card: '0 20px 45px -15px rgba(19, 43, 76, 0.12)',
        orange: '0 10px 25px -6px rgba(244, 140, 37, 0.45)',
      },
    },
  },
  plugins: [],
};
