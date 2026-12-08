module.exports = {
  content: ["./*.html", "./*.js"],
  blocklist: ["blur", "filter", "outline"],
  safelist: [
    "bg-emerald-50",
    "bg-red-50",
    "border-emerald-300",
    "border-red-300",
    "text-emerald-900",
    "text-red-900",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};