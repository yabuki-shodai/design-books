"use client";

import { useState } from "react";

export const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsDarkMode((current) => !current)}
      aria-label={isDarkMode ? "ライトモードに切り替える" : "ダークモードに切り替える"}
      className={`flex h-16 w-16 items-center justify-center rounded-full border text-3xl transition ${
        isDarkMode
          ? "border-slate-600 bg-slate-800 text-white"
          : "border-amber-200 bg-amber-50 text-amber-500"
      }`}
    >
      {isDarkMode ? "☾" : "☀"}
    </button>
  );
};
