/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"  // <-- important: scan all React components
  ],
  theme: {
    extend: {}, // you can add custom colors, spacing, etc. here
  },
  plugins: [],
}
