/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: "#7755FF",
        primaryLight: "#9A7BFF",
        bodyText: "#232946",
        muted: "#6B7280",
        sectionBg: "#F7F6FB",
        pinkish: "#F3E8FF",
      },
      boxShadow: {
        card: "0 10px 30px rgba(35,41,70,0.08)",
        soft: "0 10px 30px rgba(121, 97, 255, 0.14)",
      },
      borderRadius: {
        xl2: "18px",
      }
    },
  },
  plugins: [],
};