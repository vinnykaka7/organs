/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2c5f8d',
        secondary: '#e74c3c',
        accent: '#f8f9fa',
      },
    },
  },
  plugins: [],
}
