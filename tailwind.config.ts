import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3D2E5C",
          50: "#F5F3F7",
          100: "#E8E4ED",
          200: "#D1C9DB",
          300: "#BAAEC9",
          400: "#9883A7",
          500: "#765885",
          600: "#5A4470",
          700: "#4A385D",
          800: "#3D2E5C",
          900: "#2F2447",
        },
        accent: {
          DEFAULT: "#F0A82C",
          50: "#FEF7EC",
          100: "#FDEFD9",
          200: "#FBDFB3",
          300: "#F9CF8D",
          400: "#F7BF67",
          500: "#F5AF41",
          600: "#F0A82C",
          700: "#D89220",
          800: "#B07619",
          900: "#885A13",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
