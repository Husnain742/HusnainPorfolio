import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.ts"],
  theme: { extend: { colors: {
    bg: "#FAF7F5", card: "#FFFFFF", line: "#E6DDD6", mute: "#7B6F67", ink: "#231C18",
    brand1: "#B5483A", brand2: "#C27A2C", brand3: "#7A4A32",
  } } },
  plugins: [],
};
export default config;
