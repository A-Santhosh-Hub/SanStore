"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import type { App, Platform } from "@/types/catalog";
import { filterApps, sortApps, type CatalogSort } from "@/lib/filters";
import { searchApps } from "@/lib/search";
import { getCatalogMetrics } from "@/lib/analytics";
import { AppCard } from "./AppCard";

const PLATFORM_TABS: { id: Platform | "all"; label: string }[] = [
  { id: "all", label: "All Platforms" },
  { id: "android", label: "Android APKs" },
  { id: "windows", label: "Windows Tools" },
  { id: "web", label: "Web Apps" },
];

export function ExploreCatalogClient({
  apps,
  categories,
}: {
  apps: App[];
  categories: string[];
}) {
  const [platform, setPlatform] = useState<Platform | "all">("all");
  const [category, setCategory] = useState<string>("all");
  const [sort, setSort] = useState<CatalogSort>("featured");
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const p = params.get("platform");
    const q = params.get("q");
    const c = params.get("category");
    if (p === "android" || p === "windows" || p === "web" || p === "source") {
      setPlatform(p);
    }
    if (q) setQuery(q);
    if (c) setCategory(c);
  }, []);

  const metrics = useMemo(() => getCatalogMetrics(apps), [apps]);

  const filtered = useMemo(() => {
    const byFacet = filterApps(apps, { platform, category });
    const trimmed = query.trim();
    const byQuery = trimmed ? searchApps(byFacet, trimmed) : byFacet;
    if (trimmed && sort === "featured") {
      return byQuery;
    }
    return sortApps(byQuery, sort);
  }, [apps, platform, category, sort, query]);

  return (
    <div className="space-y-8">
      {/* Controls bar */}
      <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Platform tabs */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Platform filter">
            {PLATFORM_TABS.map((tab) => {
              const active = platform === tab.id;
              const count =
                tab.id === "all"
                  ? metrics.publishedApps
                  : metrics.byPlatform[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPlatform(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--color-border-active)] bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)]"
                      : "border-[var(--color-border-default)] bg-[var(--color-bg-inset)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[10.5px] text-[var(--color-text-tertiary)]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & sort */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-3 py-1.5 sm:w-64">
              <Search className="h-3.5 w-3.5 text-[var(--color-text-tertiary)]" />
              <input
                id="explore-app-search"
                name="q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name, tag, stack..."
                aria-label="Filter catalog"
                className="w-full bg-transparent text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--color-text-tertiary)]" />
              <select
                id="explore-category-filter"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Category filter"
                className="rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-2.5 py-1.5 text-xs text-[var(--color-text-primary)] focus:outline-none"
              >
                <option value="all">All categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                id="explore-sort-order"
                name="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as CatalogSort)}
                aria-label="Sort order"
                className="rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-2.5 py-1.5 text-xs text-[var(--color-text-primary)] focus:outline-none"
              >
                <option value="featured">Featured first</option>
                <option value="updated">Recently updated</option>
                <option value="name">A – Z</option>
                <option value="stars">GitHub stars</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between font-mono text-xs text-[var(--color-text-tertiary)]">
        <span>
          SHOWING {filtered.length} OF {metrics.publishedApps} PUBLISHED APPS
        </span>
        {(platform !== "all" || category !== "all" || query.trim()) && (
          <button
            type="button"
            onClick={() => {
              setPlatform("all");
              setCategory("all");
              setQuery("");
            }}
            className="text-[var(--color-accent-primary)] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-12 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            No published apps matched your filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
