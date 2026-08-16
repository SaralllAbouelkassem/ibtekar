import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1B2B",
        navy: "#0F2C4C",
        blueDeep: "#175D93",
        blue: "#2C84C4",
        sky: "#6BB6EF",
        cyan: "#00A9E6",
        steel: "#8D96A1",
        steelLight: "#E4E8EC",
        paper: "#F5F8FB",
        paperDim: "#EBF0F5",
        success: "#1C9A6C",
        danger: "#C1432E",
      },
      fontFamily: {
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
        sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
        arabic: ["'IBM Plex Sans Arabic'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        md2: "16px",
        lg2: "26px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,44,76,0.06), 0 12px 28px -14px rgba(15,44,76,0.22)",
        cardHover: "0 1px 2px rgba(15,44,76,0.08), 0 22px 40px -16px rgba(15,44,76,0.30)",
      },
    },
  },
  plugins: [],
};
export default config;
