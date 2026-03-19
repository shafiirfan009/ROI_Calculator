import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  safelist: [
    "bg-slate-900",
    "text-white",
    "text-slate-300",
    "text-slate-400",
    "text-slate-500"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        blue: "#3B82F6",
        mint: "#34D399",
        gray: "#E5E7EB",
        cloud: "#F8FAFC",
        ink: "#111827",
        amber: "#F59E0B"
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "\"Times New Roman\"", "serif"],
        sans: ["\"Segoe UI\"", "Tahoma", "Geneva", "Verdana", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 60px rgba(15, 23, 42, 0.14)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.12) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
