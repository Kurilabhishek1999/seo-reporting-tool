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
        background: "#faf8ff",
        foreground: "#131b2e", // on_surface
        surface: "#faf8ff",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f2f3ff",
        "surface-container": "#eaedff",
        "surface-container-high": "#e2e7ff",
        "surface-container-highest": "#dae2fd",
        primary: "#3525cd",
        "primary-container": "#4f46e5",
        "on-surface": "#131b2e",
        "on-surface-variant": "#464555",
        tertiary: "#7e3000",
        error: "#ba1a1a",
        "outline-variant": "#c7c4d8",
        "surface-tint": "#4d44e3"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        ambient: "0 16px 32px 0 rgba(19, 27, 46, 0.04)", 
      }
    },
  },
  plugins: [],
};
export default config;
