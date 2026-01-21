/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores baseadas no tema espacial do print
        'universe-blue': '#0a192f',
        'universe-cyan': '#00d2ff',
      },
    },
  },
  plugins: [],
}