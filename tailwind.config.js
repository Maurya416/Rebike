/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{html,js,svelte,ts}'], // Tell Tailwind where to look for classes
    theme: {
      extend: {
        fontFamily: {
          montserrat: ['Montserrat', 'sans-serif'], // Register Montserrat as a custom font
        },
      },
    },
    plugins: [],
  }
