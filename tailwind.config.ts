// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        head: ["var(--font-head)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Headings (using Syne)
        "heading-1": ["3.5rem", { lineHeight: "1.1", fontWeight: "800" }],
        "heading-2": ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-3": ["2rem", { lineHeight: "1.3", fontWeight: "700" }],
        "heading-4": ["1.5rem", { lineHeight: "1.4", fontWeight: "600" }],
        
        // Body text (using DM Sans)
        "body-lg": ["1.125rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body-base": ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5", fontWeight: "400" }],
      },
      letterSpacing: {
        tightest: "-0.03em",
        tighter: "-0.02em",
        tight: "-0.01em",
      },
    },
  },
  plugins: [],
};

export default config;