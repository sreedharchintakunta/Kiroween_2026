import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Gel-pen / handwritten feel
        notebook: ['"Comic Sans MS"', '"Chalkboard SE"', "cursive"],
      },
      colors: {
        // Named notebook palette so components stay consistent
        paper:  "#fefce8",
        line:   "#93c5fd",
        margin: "#fca5a5",
        ink:    "#1e3a5f",
      },
      lineHeight: {
        // Single source of truth for ruled-line height
        ruled: "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
