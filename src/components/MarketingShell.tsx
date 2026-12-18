"use client";

import React, { useEffect, useState } from "react";
import { AmbientField } from "./AmbientField";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function MarketingShell({
  children,
  totalPublished = 42,
}: {
  children: React.ReactNode;
  totalPublished?: number;
}) {
  const [particlesOn, setParticlesOn] = useState(true);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const sync = (e?: Event) => {
      const detail = (e as CustomEvent<"dark" | "light"> | undefined)?.detail;
      if (detail === "light" || detail === "dark") {
        setTheme(detail);
        return;
      }
      try {
        const saved = window.localStorage.getItem("sanstore-theme");
        if (saved === "light" || saved === "dark") setTheme(saved);
      } catch {
        // Ignore storage errors
      }
    };
    sync();
    window.addEventListener("sanstore-theme-change", sync);
    return () => window.removeEventListener("sanstore-theme-change", sync);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("sanstore-theme", next);
      } catch {
        // Ignore storage errors
      }
      window.dispatchEvent(new CustomEvent("sanstore-theme-change", { detail: next }));
      return next;
    });
  };

  const wrapperClass =
    theme === "dark"
      ? "dark marketing-night relative min-h-screen overflow-x-clip bg-[var(--color-bg-root)] text-[var(--color-text-primary)] transition-colors duration-200"
      : "marketing-light relative min-h-screen overflow-x-clip bg-[var(--color-bg-root)] text-[var(--color-text-primary)] transition-colors duration-200";

  return (
    <div className={wrapperClass} data-theme={theme}>
      <AmbientField showParticles={particlesOn} />
      <SiteHeader
        mode="marketing"
        isDark={theme === "dark"}
        onToggleTheme={toggleTheme}
        particlesOn={particlesOn}
        onToggleParticles={() => setParticlesOn((prev) => !prev)}
        totalPublished={totalPublished}
      />
      <main className="relative z-10">{children}</main>
      <SiteFooter />
    </div>
  );
}
