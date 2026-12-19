import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        whiteout: "#ffffff",
        haze: "#f5f5f5",
        ink: "#1b1b1b",
        "black-void": "#000000",
        "twilight-blue": "#426188",
        "signal-blue": "#2b7fff",
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Inter"', "system-ui", "sans-serif"],
        compressed: ['"Anton"', "system-ui", "sans-serif"],
        cursive: ['"Caveat"', "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
