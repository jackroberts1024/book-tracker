// app/theme.js

const theme = {
  name: "rusticLight", // or "warm", "bookish"

  colors: {
    // Choose one of the following, or define your own
    clean: {
      primary: "bg-blue-600",
      primaryText: "text-white",
      accent: "bg-blue-100",
      accentText: "text-blue-900",
      background: "bg-gray-50",
      text: "text-gray-900",
    },
    warm: {
      primary: "bg-amber-600",
      primaryText: "text-white",
      accent: "bg-amber-100",
      accentText: "text-amber-900",
      background: "bg-zinc-50",
      text: "text-gray-800",
    },
    bookish: {
      primary: "bg-emerald-700",
      primaryText: "text-white",
      accent: "bg-emerald-100",
      accentText: "text-emerald-900",
      background: "bg-stone-50",
      text: "text-stone-900",
    },
    rusticLight: {
      primary: "bg-[#f3f1e7]", // soft cream
      primaryText: "text-[#3e3e3e]", // soft dark grey
      accent: "bg-[#e4ebdc]", // pale sage
      accentText: "text-[#405b41]", // sage green
      background: "bg-[#fffefa]", // clean white background
      text: "text-[#333333]",
      card: "bg-[#ffffff]",
      border: "border-[#d9d9d9]",
    },
  },
};

export default theme;
