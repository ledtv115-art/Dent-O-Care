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
        teal: {
          deep: "#145B58",
          dark: "#0E4240",
          light: "#1E7370",
        },
        gold: {
          champagne: "#C5A46D",
          light: "#D8BE90",
          dark: "#A98850",
        },
        warmwhite: "#FAFAF7",
        softmint: "#EAF3EF",
        charcoal: "#283331",
        beige: "#F1EDE5",
      },
      fontFamily: {
        serif: ["var(--font-dm-serif)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        nav: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(20, 91, 88, 0.10)",
        card: "0 14px 45px -18px rgba(40, 51, 49, 0.12)",
        elevated: "0 24px 60px -20px rgba(14, 66, 64, 0.22)",
        gold: "0 10px 28px -8px rgba(197, 164, 109, 0.45)",
      },
      backgroundImage: {
        "radial-teal":
          "radial-gradient(ellipse at top right, rgba(197, 164, 109, 0.14), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
