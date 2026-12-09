import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        // Mirrors app/globals.css (Tailwind v4 reads tokens from @theme there).
        background: "#ffffff",
        foreground: "#0a2540",
        card: "#f6f9fc",
        muted: "#eef2f7",
        border: "#e3e8ee",
        accent: {
          primary: "#635bff",
          secondary: "#0a2540",
          success: "#00a67e",
          warning: "#c2410c",
        },
      },
      borderRadius: {
        sm: "0.25rem",
        md: "0.5rem",
        lg: "0.75rem",
      },
      fontFamily: {
        sans: ["var(--font-kr)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "Consolas", "monospace"],
      },
    },
  },
};

export default config;
