import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ember: {
          brown: "#3E2723",
          dark: "#1A0E0A",
          warm: "#8D6E63",
          cream: "#FFF8E7",
          accent: "#D4A574",
          rust: "#BF360C",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
