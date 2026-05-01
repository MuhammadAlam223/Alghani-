/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#071B33",
        "navy-2": "#0B284A",
        steel: "#D7DEE8",
        "steel-dark": "#5D6B7A",
        accent: "#2A7DE1",
        "accent-soft": "#E7F1FF",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(7, 27, 51, 0.12)",
      },
    },
  },
  plugins: [],
};
