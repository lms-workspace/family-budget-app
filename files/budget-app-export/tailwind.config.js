/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      colors: {
        accent: {
          DEFAULT: "#6366f1",
          light: "rgba(99,102,241,0.12)",
          text: "#a5b4fc",
          dark: "#4f46e5",
        },
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};
