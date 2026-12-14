/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Orange taken from the Ngalam Traiteur logo.
        brand: {
          50: "#FFF7EB",
          100: "#FEEBCB",
          200: "#FCD48F",
          300: "#F9BA54",
          400: "#F59E1B",
          500: "#EA8A0C",
          600: "#C96F08",
          700: "#A1540B",
          800: "#7E4110",
          900: "#5F3210",
        },
        cream: "#FFF9F1",
        ink: {
          DEFAULT: "#1F1611",
          soft: "#4A3D35",
          muted: "#7A6B60",
        },
        sage: "#6E8B5E",
        berry: "#C2414B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(63, 38, 17, 0.25)",
        lift: "0 24px 50px -20px rgba(63, 38, 17, 0.35)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        kenburns: {
          from: { transform: "scale(1.04)" },
          to: { transform: "scale(1.14)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        kenburns: "kenburns 9s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
