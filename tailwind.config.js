/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily:{
        ohbaby: ['"Oooh Baby"', "cursive"],
        bellefair: ['"Bellefair"', "serif"],
      }
    },
  },
  plugins: [],
};
