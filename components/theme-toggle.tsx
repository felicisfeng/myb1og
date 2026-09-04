"use client";

import { useSyncExternalStore } from "react";

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Use light theme" : "Use dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Use light theme" : "Use dark theme"}
      className="inline-flex size-11 shrink-0 items-center justify-center border border-paper-line text-paper-soft transition-colors duration-300 ease-quiet hover:border-paper-ink hover:text-paper-ink dark:border-night-line dark:text-night-soft dark:hover:border-night-ink dark:hover:text-night-ink"
    >
      <span aria-hidden="true" className="text-sm">
        {isDark ? "☾" : "○"}
      </span>
    </button>
  );
}
