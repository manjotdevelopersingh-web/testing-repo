/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0712A6", // Blue-600
        secondary: "#60A5FA", // Blue-400
        danger: "#EF4444", // Red-500
        success: "#34D399", // Green-500
        background: "#F9FAFB", // Gray-50
        text: "#1F2937", // Gray-800
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
