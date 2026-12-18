"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, Sun, Moon } from "lucide-react";
import { BrandMark, GitHubIcon } from "./BrandMark";

interface SiteHeaderProps {
  mode?: "marketing" | "workspace";
  isDark?: boolean;
  onToggleTheme?: () => void;
  particlesOn?: boolean;
  onToggleParticles?: () => void;
  totalPublished?: number;
}

export function SiteHeader({
  mode = "marketing",
  isDark = true,
  onToggleTheme,
  particlesOn = true,
  onToggleParticles,
  totalPublished = 42,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/explore/", label: "Explore" },
    { href: "/web-apps/", label: "Web Apps" },
    { href: "/source/", label: "Source" },
    { href: "/about/", label: "San Studio" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-default)] bg-[color-mix(in_srgb,var(--color-bg-root)_86%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-[52px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[var(--color-text-primary)]">
            <BrandMark className="h-6 w-6" />
            <span>sanstore</span>
            <span className="hidden rounded border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)] sm:inline-block">
              San Studio
            </span>
          </Link>

          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {mode === "marketing" && onToggleParticles && (
            <button
              type="button"
              onClick={onToggleParticles}
              title={particlesOn ? "Pause ambient stars" : "Show ambient stars"}
              aria-label="Toggle ambient particles"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </button>
          )}

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                mode === "workspace"
                  ? isDark
                    ? "Switch to Warm Parchment light mode"
                    : "Switch to Obsidian dark mode"
                  : isDark
                  ? "Switch to White theme"
                  : "Switch to Dark theme"
              }
              title={isDark ? "Switch to White theme" : "Switch to Dark theme"}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-2.5 font-mono text-[11px] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-[#f59520]" /> : <Moon className="h-3.5 w-3.5 text-[var(--color-accent-secondary)]" />}
              <span>
                {mode === "workspace"
                  ? isDark
                    ? "Parchment"
                    : "Obsidian"
                  : isDark
                  ? "White"
                  : "Dark"}
              </span>
            </button>
          )}

          <a
            href="https://github.com/A-Santhosh-Hub"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-3 py-1 font-mono text-[11.5px] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)] sm:inline-flex"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[var(--color-accent-fill)]" />
            <span>{totalPublished} live</span>
          </a>

          <Link
            href="/explore/"
            className="inline-flex h-8 items-center rounded-full bg-[var(--color-text-primary)] px-3.5 text-[13px] font-medium text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
          >
            Browse Store
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border-default)] text-[var(--color-text-secondary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-text-primary)]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/A-Santhosh-Hub"
              target="_blank"
              rel="noreferrer"
              className="rounded-md px-2 py-1.5 font-mono text-xs text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
            >
              GitHub · A-Santhosh-Hub ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
