/** @type {import('tailwindcss').Config} */
// 色・文字・角丸はデザインシステム「歯科ドック リニューアル」の tokens.json に合わせている
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: { DEFAULT: "#f7f9f8", raised: "#ffffff" },
        ink: { DEFAULT: "#14221f", muted: "#4f615c" },
        mint: { DEFAULT: "#0b7a69", soft: "#dcf3ed" },
        coral: { DEFAULT: "#c7412a", soft: "#ffe7e0", ink: "#b83a25" },
        lemon: "#f7d65a",
        line: { DEFAULT: "#dfe7e5", strong: "#879893" },
        deep: { DEFAULT: "#14221f", on: "#f7f9f8" },
      },
      fontFamily: {
        round: ['"Zen Maru Gothic"', '"Hiragino Maru Gothic ProN"', "sans-serif"],
        sans: ['"Zen Kaku Gothic New"', '"Hiragino Sans"', '"Noto Sans JP"', "sans-serif"],
        num: ['"Outfit"', '"Zen Kaku Gothic New"', "sans-serif"],
      },
      borderRadius: { sm: "8px", md: "16px", lg: "28px" },
      boxShadow: {
        card: "0 1px 2px rgba(20,34,31,0.06), 0 8px 24px rgba(20,34,31,0.06)",
        float: "0 8px 32px rgba(20,34,31,0.16)",
      },
    },
  },
  plugins: [],
}
