/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        inverse: {
          cyan: "#00E6FF",
          bg: {
            primary: "#0C0F11",
            secondary: "#111518",
            tertiary: "#14181C",
          },
          text: {
            primary: "#FFFFFF",
            secondary: "#A9B4BE",
            tertiary: "#6E7A84",
          },
          border: "#1C2227",
        },
      },
      fontFamily: {
        sans: ["Inter", "SF Pro", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
