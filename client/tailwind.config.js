/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070C18',
          900: '#0B132B',
          850: '#0F1A3A',
          800: '#14214D',
          700: '#1C2E66',
          600: '#263E87',
        },
        gold: {
          50: '#FCF9EE',
          100: '#F7F0D5',
          200: '#EEDDA7',
          300: '#E4C674',
          400: '#DAB24B',
          500: '#C5A059', // Classic Royal Gold
          600: '#B08940',
          700: '#946E2E',
          800: '#755422',
        },
        slateSubtle: '#F8FAFC'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(197, 160, 89, 0.25)',
        'luxury': '0 20px 40px -15px rgba(11, 19, 43, 0.1)',
        'card': '0 10px 30px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
