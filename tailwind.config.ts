import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F8FA",
        ink: "#20232A",
        muted: "#8A9099",
        accent: {
          DEFAULT: "#FF8A3D",
          soft: "#FFF0E5",
          deep: "#E96F24",
        },
        mint: "#E7F6EF",
        lilac: "#EEEAFB",
        sky: "#E6F1FB",
        butter: "#FFF4D6",
        rose: "#FDEBEC",
      },
      borderRadius: {
        card: "16px",
        pill: "999px",
      },
      boxShadow: {
        card: "0 6px 24px rgba(32, 35, 42, 0.06)",
        float: "0 12px 32px rgba(255, 138, 61, 0.28)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
        "pop-in": "pop-in 0.28s ease-out both",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
