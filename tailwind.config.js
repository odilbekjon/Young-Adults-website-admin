/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // primary palette: sargish (yellow / amber)
        primary: {
          50: "#fff9ed",
          100: "#fff1c9",
          200: "#ffe89f",
          300: "#ffdf75",
          400: "#ffd84a",
          500: "#f6c200",
          600: "#d9a600",
          700: "#b28500",
        },
      },
    },
  },
  plugins: [],
};
