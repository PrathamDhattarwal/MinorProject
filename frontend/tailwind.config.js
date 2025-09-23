/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // root index
    "./src/**/*.{js,jsx,ts,tsx}", // src + pages
    "./components/**/*.{js,jsx,ts,tsx}", // components
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // Blue
        secondary: "#9333ea", // Purple
        accent: "#f59e0b", // Amber
        background: "#f9fafb",
        dark: "#111827",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      borderRadius: {
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
