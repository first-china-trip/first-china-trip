import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10202B",
        forest: "#163B33",
        cream: "#F8F3EA",
        sand: "#E8D9C4",
        orange: "#E8753D",
        gold: "#D9A441",
      },
      boxShadow: {
        soft: "0 24px 70px rgba(16, 32, 43, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
