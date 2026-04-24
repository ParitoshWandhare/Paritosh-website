/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Rajdhani'", "sans-serif"],
        body: ["'Barlow'", "sans-serif"],
        mono: ["'Share Tech Mono'", "monospace"],
      },
      colors: {
        f1red: "#E8002D",
        f1bg: "#F5F4F0",
        f1surface: "#FFFFFF",
        f1surface2: "#EFEFEB",
        f1border: "#E0DEDA",
        f1text: "#0A0A0A",
        f1muted: "#666660",
        f1faint: "#AEADA8",
      },
    },
  },
  plugins: [],
};
