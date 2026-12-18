"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import type { App } from "@/types/catalog";
import { searchApps } from "@/lib/search";
import { AppEmblem } from "./AppEmblem";

export function HeroSearchBar({
  apps,
  featuredApps,
}: {
  apps: App[];
  featuredApps: App[];
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const matches = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return searchApps(apps, trimmed).slice(0, 6);
  }, [apps, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matches.length === 1) {
      router.push(`/apps/${matches[0].slug}/`);
      return;
    }
    const q = query.trim();
    router.push(q ? `/explore/?q=${encodeURIComponent(q)}` : "/explore/");
  };

  return (
    <div className="mx-auto mt-8 max-w-2xl">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex flex-col gap-2 rounded-2xl border border-[var(--color-border-hover)] bg-[var(--color-bg-surface)]/95 p-2 shadow-lg sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 px-3 py-1.5">
            <Search className="h-4 w-4 shrink-0 text-[var(--color-text-tertiary)]" />
            <input
              id="hero-app-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SanDen, SanFile, LowSpecForge, or any web app..."
              aria-label="Search SanStore apps"
              className="w-full bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[var(--color-text-primary)] px-5 text-sm font-semibold text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
          >
            <span>Explore Store</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {matches.length > 0 && (
          <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-[var(--color-border-hover)] bg-[var(--color-bg-overlay)] shadow-xl">
            <ul className="divide-y divide-[var(--color-border-default)]">
              {matches.map((app) => (
                <li key={app.id}>
                  <Link
                    href={`/apps/${app.slug}/`}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--color-bg-selected-hover)]"
                  >
                    <div className="flex items-center gap-3">
                      <AppEmblem name={app.name} slug={app.slug} platforms={app.platforms} size={32} />
                      <div>
                        <div className="text-sm font-medium text-[var(--color-text-primary)]">{app.name}</div>
                        <div className="line-clamp-1 text-xs text-[var(--color-text-secondary)]">
                          {app.tagline || app.summary}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[10.5px] uppercase text-[var(--color-accent-primary)]">
                      {app.platforms.join(" · ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </form>

      {/* Quick-open chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="font-mono text-[11px] text-[var(--color-text-tertiary)]">or open flagship:</span>
        {featuredApps.slice(0, 5).map((app) => (
          <Link
            key={app.id}
            href={`/apps/${app.slug}/`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-fill)]" />
            <span>{app.name}</span>
          </Link>
        ))}
        <Link
          href="/explore/"
          className="px-1.5 py-1 font-mono text-[11px] text-[var(--color-text-tertiary)] underline decoration-[var(--color-border-hover)] underline-offset-4 hover:text-[var(--color-text-primary)]"
        >
          All {apps.filter((a) => a.status === "published").length} apps
        </Link>
      </div>
    </div>
  );
}
