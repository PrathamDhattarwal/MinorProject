/** @type {import('tailwindcss').Config} */
export default {
  content: [
<<<<<<< HEAD
    "./index.html", // root index
    "./src/**/*.{js,jsx,ts,tsx}", // src + pages
    "./components/**/*.{js,jsx,ts,tsx}", // components
=======
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
>>>>>>> 952163d2a5d54ffdb363c11cf973cfb8d89a427e
  ],
  theme: {
    extend: {
      colors: {
<<<<<<< HEAD
        primary: "#2563eb", // Blue
        secondary: "#9333ea", // Purple
        accent: "#f59e0b", // Amber
=======
        primary: "#2563eb",   // Blue
        secondary: "#9333ea", // Purple
        accent: "#f59e0b",    // Amber
>>>>>>> 952163d2a5d54ffdb363c11cf973cfb8d89a427e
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
<<<<<<< HEAD
};
=======
}

>>>>>>> 952163d2a5d54ffdb363c11cf973cfb8d89a427e
