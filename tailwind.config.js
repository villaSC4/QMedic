/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        qmedic: {
          darkest: '#062e44',
          darker: '#0a4166',
          dark: '#0c5789',
          primary: '#017cc2',
          secondary: '#0f69a4',
          light: '#499fd1',
          lighter: '#7bafcd',
          surface: '#f6f6f6',
          border: '#e4e4e4',
          muted: '#666666',
          charcoal: '#202020',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
