/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-cyan': '#3CCEB8',
        'primary-cyan-disabled': '#CAF2EC',
        'dark-blue-text': '#101E37',
        'grey-800': '#505E70',
        'grey-700': '#5C6A7A',
        'grey-600': '#69788A',
        'grey-500': '#8A97A8',
        'grey-300': '#B8C1CC',
        'grey-200': '#D1D8E0',
        'grey-100': '#E6EBF0',
        'grey-50': '#F3F6F9',
        'red-danger': '#C33',
      },
      fontFamily: {
        'nunito': ['Nunito', 'system-ui', 'sans-serif'],
        'open-sans': ['Open Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
