"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="inline-flex size-8 shrink-0 items-center justify-center border border-paper-line text-paper-soft transition-colors duration-300 ease-quiet hover:border-paper-ink hover:text-paper-ink dark:border-night-line dark:text-night-soft dark:hover:border-night-ink dark:hover:text-night-ink"
    >
      <span aria-hidden="true" className="text-sm">
        {isDark ? "☾" : "○"}
      </span>
    </button>
  );
}
