import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F8F3E9",
        "cream-muted": "#EFE7D6",
        maroon: "#5A1722",
        "maroon-dark": "#3E0F18",
        gold: "#C6A15B",
        "gold-light": "#D9BE87",
        charcoal: "#292521",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(41,37,33,0.04), 0 8px 24px -12px rgba(41,37,33,0.12)",
        "gold-glow": "0 0 0 1px rgba(198,161,91,0.35)",
      },
    },
  },
  plugins: [],
};
export default config;

// import type { Config } from "tailwindcss";

// const config: Config = {
//   content: [
//     "./app/**/*.{ts,tsx}",
//     "./components/**/*.{ts,tsx}",
//     "./data/**/*.{ts,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         cream: "#F8F3E9",
//         "cream-muted": "#EFE7D6",
//         maroon: "#5A1722",
//         "maroon-dark": "#3E0F18",
//         gold: "#C6A15B",
//         "gold-light": "#D9BE87",
//         charcoal: "#292521",
//       },
//       fontFamily: {
//         display: ["var(--font-cormorant)", "serif"],
//         sans: ["var(--font-dm-sans)", "sans-serif"],
//       },
//       maxWidth: {
//         content: "1200px",
//       },
//       boxShadow: {
//         card: "0 1px 2px rgba(41,37,33,0.04), 0 8px 24px -12px rgba(41,37,33,0.12)",
//         "gold-glow": "0 0 0 1px rgba(198,161,91,0.35)",
//       },
//     },
//   },
//   plugins: [],
// };
// export default config;