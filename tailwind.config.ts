import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"], theme: { extend: {
  colors: { milk: "#FAF7F5", plum: "#5B3A6B", rose: "#C88A96", powder: "#EEDDE0", ink: "#33263A" },
  fontFamily: { display: ["Cormorant Garamond", "Georgia", "serif"], sans: ["Manrope", "system-ui", "sans-serif"] },
} } } satisfies Config;
