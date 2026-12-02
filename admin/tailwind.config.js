/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
      boxShadow: {
        "glow-red": "0 0 35px rgba(220, 38, 38, 0.18)",
        "glow-green": "0 0 35px rgba(16, 185, 129, 0.18)",
      },
    },
  },
  plugins: [],
};
