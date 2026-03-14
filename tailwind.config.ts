import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#111111",
        foreground: "#ffffff",
        muted: "#a1a1aa",
        amber: {
          DEFAULT: "#d4af37",
          light: "#f5c842",
        },
        border: "rgba(212,175,55,0.2)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "serif"],
      },
      boxShadow: {
        amber: "0 18px 45px rgba(212, 175, 55, 0.18)",
        soft: "0 18px 50px rgba(0, 0, 0, 0.28)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(245, 200, 66, 0.12), transparent 32%), linear-gradient(180deg, #111111 0%, #0a0a0a 100%)",
        grid: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
      animation: {
        shimmer: "shimmer 2.8s ease-in-out infinite",
        glow: "glow 4.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(212, 175, 55, 0.12)" },
          "50%": { boxShadow: "0 0 28px rgba(245, 200, 66, 0.3)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(212, 175, 55, 0.1)" },
          "50%": { boxShadow: "0 0 34px rgba(212, 175, 55, 0.22)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
