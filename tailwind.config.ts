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
        coral: "#FF6B6B",
        golden: "#FFD93D",
        softpink: "#FFB6C1",
        mint: "#98D8C8",
        warmcream: "#FFF5E6",
      },
      fontFamily: {
        bangers: ["var(--font-bangers)", "cursive"],
        caveat: ["var(--font-caveat)", "cursive"],
        pacifico: ["var(--font-pacifico)", "cursive"],
        press: ["var(--font-press)", "monospace"],
      },
      animation: {
        "pulse-live": "pulse-live 1.5s ease-in-out infinite",
        wiggle: "wiggle 0.3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        ticker: "ticker 30s linear infinite",
        crawl: "crawl 60s linear forwards",
        heartbeat: "heartbeat 1s ease-in-out infinite",
      },
      keyframes: {
        "pulse-live": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.1)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
