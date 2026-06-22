/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Rajdhani'", "sans-serif"],
        condensed: ["'Barlow Condensed'", "sans-serif"],
        body: ["'Barlow'", "sans-serif"],
        mono: ["'Share Tech Mono'", "monospace"],
      },
      colors: {
        f1red: "#E8002D",
        f1reddark: "#B0001F",
        f1cyan: "#00D4FF",
        f1void: "#070809",
        f1base: "#0B0D10",
        f1panel: "#0F1215",
        f1card: "#131619",
        f1elevated: "#181C20",
        f1silver: "#C8CDD4",
        f1text: "#EFF2F5",
        f1muted: "#9BA3AE",
        f1faint: "#5A6370",
      },
    },
  },
  plugins: [],
};
