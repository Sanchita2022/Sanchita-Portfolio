/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-orange": "#fd9202",
        "brand-red": "#e50318",
        "brand-blue": "#0055a5",
      },
    },
  },
  plugins: [],
};
