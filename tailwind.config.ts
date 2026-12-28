import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#021837", 900: "#021837", 800: "#0A2A52" },
        brand: { DEFAULT: "#0A4D9D", soft: "#EBF2FB" },
        ucsred: { DEFAULT: "#E70208", dark: "#B80106" },
        slate2: "#52627A",
        mist: "#F5F7FB",
        line: "#E3E8F0",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        panel: "0 1px 2px rgba(2,24,55,.06), 0 24px 60px -24px rgba(2,24,55,.28)",
        lift: "0 18px 40px -20px rgba(2,24,55,.22)",
      },
    },
  },
  plugins: [],
};
export default config;
