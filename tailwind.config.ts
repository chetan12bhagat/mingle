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
        burgundy: {
          50: "#FAF3F4",
          100: "#F5E6E8",
          200: "#E9CCD1",
          300: "#D9A6A8", // Dusty Rose
          400: "#C47C85",
          500: "#A95264",
          600: "#8E3B4F",
          700: "#762D42", // Primary Burgundy
          800: "#5E2334",
          900: "#491A28",
          950: "#2B0B14",
        },
        cream: {
          50: "#FDFBF9",
          100: "#F7F1EA", // Primary Background Cream
          200: "#F1E9E2", // Secondary Background
          300: "#E6DBD1",
          400: "#D4C4B5",
          500: "#BFAF9E",
        },
        charcoal: {
          50: "#F6F6F6",
          100: "#E7E7E7",
          300: "#8E8C8C",
          500: "#5A5757",
          700: "#3D3A3A",
          800: "#2C2A2A",
          900: "#252323", // Primary Charcoal
          950: "#171515",
        },
        rose: {
          muted: "#D9A6A8",
          soft: "#F2DFE0",
        }
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-dmsans)", "DM Sans", "Inter", "sans-serif"],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'editorial': '0 10px 30px -5px rgba(37, 35, 35, 0.06), 0 4px 10px -3px rgba(37, 35, 35, 0.04)',
        'card-hover': '0 20px 40px -10px rgba(118, 45, 66, 0.12), 0 8px 16px -4px rgba(37, 35, 35, 0.06)',
      }
    },
  },
  plugins: [],
};
export default config;
