import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        // Fonte única sem serifa: Plus Jakarta Sans (títulos, preços e textos)
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        // Alias antigo mantido para não quebrar nenhuma página: agora também é sem serifa
        serifBrand: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: { DEFAULT: "#17122B", deep: "#0F0B1F", soft: "#2A2245" },
        paper: "#F4EFE6",
        parch: "#E9E1D2",
        card: "#FBF8F2",
        line: "#E2D9C8",
        amber: { DEFAULT: "#F2B84B", dark: "#E0A231" },
        violet: { DEFAULT: "#4A33B8", soft: "#EAE5FA" },
        gold: "#8A5A0B",
        rosa: "#F6A6C8",
        muted: "#5E5872",
      },
      boxShadow: {
        book: "0 24px 48px -12px rgba(23,18,43,0.45), 0 8px 16px -8px rgba(23,18,43,0.35)",
        soft: "0 8px 24px -12px rgba(23,18,43,0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
