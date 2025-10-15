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
        'light-purple': '#C1A3FF',
        'mint-green': '#A2F9CB',
        'soft-pink': '#FFD1ED',
        'warm-yellow': '#FFF3C9',
        'light-turquoise': '#B5EAF7',
        'light-sand': '#F8E6CE',
      },
      boxShadow: {
        'kinder-glow': '0 0 15px rgba(193, 163, 255, 0.7), 0 0 5px rgba(255, 255, 255, 0.5)',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
