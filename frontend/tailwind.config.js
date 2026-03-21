/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: '#151520',
        gryffindor: '#740001',
        slytherin: '#1A472A',
        ravenclaw: '#0E1A40',
        hufflepuff: '#EEb939',
        magic: '#D3A625', 
        accent: '#9b59b6', 
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 10px rgba(211, 166, 37, 0.4)' },
          '100%': { boxShadow: '0 0 25px rgba(211, 166, 37, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
