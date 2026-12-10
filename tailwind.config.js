/** @type {import('tailwindcss').Config} */
// 文字・角丸はデザインシステム「歯科ドック リニューアル」の tokens.json に合わせている
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // 元サイトの配色（青＋アンバー）を引き継いでいる
        surface: { DEFAULT: "#f8fafc", raised: "#ffffff" },
        ink: { DEFAULT: "#1f2937", muted: "#4b5563" },
        brand: { DEFAULT: "#2563eb", soft: "#eaf2fe" },
        cta: { DEFAULT: "#fbbf24", soft: "#fef3c7", hover: "#fcd34d" },
        accent: "#fcd34d",
        line: { DEFAULT: "#e5e7eb", strong: "#9ca3af" },
        deep: { DEFAULT: "#1e3a8a", on: "#f8fafc" },
      },
      fontFamily: {
        round: ['"Zen Maru Gothic"', '"Hiragino Maru Gothic ProN"', "sans-serif"],
        sans: ['"Zen Kaku Gothic New"', '"Hiragino Sans"', '"Noto Sans JP"', "sans-serif"],
        num: ['"Outfit"', '"Zen Kaku Gothic New"', "sans-serif"],
      },
      borderRadius: { sm: "8px", md: "16px", lg: "28px" },
      boxShadow: {
        card: "0 1px 2px rgba(17,24,39,0.06), 0 8px 24px rgba(17,24,39,0.06)",
        float: "0 8px 32px rgba(17,24,39,0.16)",
      },
    },
  },
  plugins: [],
}
