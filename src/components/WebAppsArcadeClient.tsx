"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Download, Search, Globe } from "lucide-react";
import type { App } from "@/types/catalog";
import { filterApps, sortApps } from "@/lib/filters";
import { searchApps } from "@/lib/search";
import { AppEmblem } from "./AppEmblem";

export function WebAppsArcadeClient({ apps }: { apps: App[] }) {
  const [query, setQuery] = useState("");
  const [downloadingSlug, setDownloadingSlug] = useState<string | null>(null);

  const webApps = useMemo(() => {
    const base = sortApps(filterApps(apps, { platform: "web" }), "name");
    return query.trim() ? searchApps(base, query) : base;
  }, [apps, query]);

  const handleHtmlBlobDownload = async (app: App, rawUrl: string) => {
    setDownloadingSlug(app.slug);
    try {
      const res = await fetch(rawUrl);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${app.slug}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.open(rawUrl, "_blank", "noopener,noreferrer");
    } finally {
      setDownloadingSlug(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--color-text-secondary)]">
          <Globe className="h-4 w-4 text-[var(--color-accent-secondary)]" />
          <span>{webApps.length} PUBLISHED WEB APPS (HTTP 200 CHECKED)</span>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-3 py-1.5 sm:w-72">
          <Search className="h-3.5 w-3.5 text-[var(--color-text-tertiary)]" />
          <input
            id="webapp-search"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators, portals, games..."
            aria-label="Search web apps"
            className="w-full bg-transparent text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {webApps.map((app) => {
          const liveUrl = app.links?.live;
          const rawDownload = app.downloads.find(
            (d) => d.source === "raw-html" && d.type === "html"
          );

          return (
            <div
              key={app.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 transition-colors hover:border-[var(--color-border-hover)]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <AppEmblem name={app.name} slug={app.slug} platforms={app.platforms} size={40} />
                  <div className="min-w-0">
                    <Link
                      href={`/apps/${app.slug}/`}
                      className="block truncate text-[15px] font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent-primary)]"
                    >
                      {app.name}
                    </Link>
                    <span className="font-mono text-[10.5px] text-[var(--color-text-tertiary)]">
                      {app.repo.name}
                    </span>
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 text-[13.5px] text-[var(--color-text-secondary)]">
                  {app.tagline || app.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--color-border-default)] pt-3">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-text-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
                  >
                    <span>Open web app</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}

                {rawDownload && (
                  <button
                    type="button"
                    disabled={downloadingSlug === app.slug}
                    onClick={() => handleHtmlBlobDownload(app, rawDownload.url)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
                  >
                    <Download className="h-3 w-3" />
                    <span>{downloadingSlug === app.slug ? "Saving..." : ".html"}</span>
                  </button>
                )}

                <Link
                  href={`/apps/${app.slug}/`}
                  className="ml-auto font-mono text-[11px] text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
                >
                  Details →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
