import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          charcoal: "#1A1A1A",
          lime: "#A4FFB0", 
          "off-white": "#F6F6F6",
        },
        background: {
          DEFAULT: "#1A1A1A",
          secondary: "#2A2A2A",
        },
        foreground: {
          DEFAULT: "#F6F6F6",
          secondary: "#E6E6E6",
        },
        primary: {
          DEFAULT: "#A4FFB0",
          foreground: "#1A1A1A",
        },
        muted: {
          DEFAULT: "#3A3A3A",
          foreground: "#A6A6A6",
        },
        accent: {
          DEFAULT: "#A4FFB0",
          foreground: "#1A1A1A",
        },
        border: "#404040",
        ring: "#A4FFB0",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;