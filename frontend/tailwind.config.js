/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#082945', // Dark navy - primary color
          dark: '#051a2e',
          light: '#0a3a5a',
        },
        accent: {
          DEFAULT: '#caa656', // Gold - accent color
          dark: '#a88a3f',
          light: '#e5c77a',
        },
        background: {
          DEFAULT: '#fefdfc', // Off-white - background
          light: '#ffffff',
        },
      },
      // Animation definitions go here inside 'extend'
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}