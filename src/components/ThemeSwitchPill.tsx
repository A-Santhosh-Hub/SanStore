"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeSwitchPill() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const saved = window.localStorage.getItem("sanstore-theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
      } catch {
        // Ignore storage errors
      }
    };
    syncFromStorage();
    window.addEventListener("sanstore-theme-change", syncFromStorage);
    return () => window.removeEventListener("sanstore-theme-change", syncFromStorage);
  }, []);

  const choose = (next: "dark" | "light") => {
    setTheme(next);
    try {
      window.localStorage.setItem("sanstore-theme", next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new CustomEvent("sanstore-theme-change", { detail: next }));
  };

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-1 text-xs"
      role="group"
      aria-label="Home section theme switcher"
    >
      <button
        type="button"
        onClick={() => choose("dark")}
        aria-pressed={theme === "dark"}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
          theme === "dark"
            ? "bg-[var(--color-text-primary)] font-medium text-[var(--color-text-inverse)]"
            : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        }`}
      >
        <Moon className="h-3 w-3" />
        <span>Dark</span>
      </button>
      <button
        type="button"
        onClick={() => choose("light")}
        aria-pressed={theme === "light"}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
          theme === "light"
            ? "bg-[var(--color-text-primary)] font-medium text-[var(--color-text-inverse)]"
            : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        }`}
      >
        <Sun className="h-3 w-3" />
        <span>White</span>
      </button>
    </div>
  );
}
