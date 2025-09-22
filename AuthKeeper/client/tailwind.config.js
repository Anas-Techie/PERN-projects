/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        bg_home: "url('/src/assets/images/bg-home.jpg')",
      },
    },
    fontFamily: {
      karla: ["Karla", "sans-serif"],
    },
  },
  plugins: [],
};
