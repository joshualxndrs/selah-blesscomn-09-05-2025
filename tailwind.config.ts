import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      colors: {
        night: "#050816",
        ink: "#08111f",
        signal: "#4dd9ff",
        violet: "#a78bfa",
        ember: "#f6b453",
        mint: "#61e4bd",
      },
      boxShadow: {
        glow: "0 0 45px rgba(77, 217, 255, 0.28)",
        ember: "0 0 40px rgba(246, 180, 83, 0.22)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.65" },
          "100%": { transform: "scale(1.25)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        orbitSpin: {
          "0%": { transform: "translate(-50%, -50%) rotate(0deg)" },
          "100%": { transform: "translate(-50%, -50%) rotate(360deg)" },
        },
        reverseOrbit: {
          "0%": { transform: "translate(-50%, -50%) rotate(360deg)" },
          "100%": { transform: "translate(-50%, -50%) rotate(0deg)" },
        },
        orbBreathe: {
          "0%, 100%": { transform: "translate(-50%, -50%) scale(0.97)" },
          "50%": { transform: "translate(-50%, -50%) scale(1.04)" },
        },
        sweep: {
          "0%": { transform: "translate(-50%, -50%) rotate(-34deg)", opacity: "0.18" },
          "45%": { opacity: "0.68" },
          "100%": { transform: "translate(-50%, -50%) rotate(326deg)", opacity: "0.18" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseRing: "pulseRing 2.8s ease-out infinite",
        shimmer: "shimmer 8s linear infinite",
        orbitSpin: "orbitSpin 16s linear infinite",
        reverseOrbit: "reverseOrbit 21s linear infinite",
        orbBreathe: "orbBreathe 5.5s ease-in-out infinite",
        sweep: "sweep 5.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
