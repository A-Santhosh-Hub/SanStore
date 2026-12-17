import React from "react";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { App } from "@/types/catalog";
import { AppEmblem } from "./AppEmblem";

const PLATFORM_BADGE: Record<string, string> = {
  android: "Android",
  windows: "Windows",
  web: "Web App",
  source: "Source",
};

export function AppCard({ app }: { app: App }) {
  return (
    <Link
      href={`/apps/${app.slug}/`}
      className="group flex flex-col justify-between rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 transition-all hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-elevated)]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <AppEmblem name={app.name} slug={app.slug} platforms={app.platforms} size={44} />
            <div>
              <h3 className="text-[15.5px] font-semibold tracking-tight text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)]">
                {app.name}
              </h3>
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] text-[var(--color-text-tertiary)]">
                <span>{app.category}</span>
                {app.version && (
                  <>
                    <span>·</span>
                    <span>v{app.version.replace(/^v/, "")}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {app.featured && (
            <span className="rounded border border-[#f5952047] bg-[#f595201a] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--color-accent-primary)]">
              Featured
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--color-text-secondary)]">
          {app.tagline || app.summary}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border-default)] pt-3">
        <div className="flex flex-wrap gap-1.5">
          {app.platforms.map((p) => (
            <span
              key={p}
              className="rounded-md border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--color-text-secondary)]"
            >
              {PLATFORM_BADGE[p] || p}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--color-text-tertiary)]">
          {typeof app.repo.stars === "number" && app.repo.stars > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 text-[var(--color-accent-fill)]" />
              {app.repo.stars}
            </span>
          )}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-text-primary)]" />
        </div>
      </div>
    </Link>
  );
}
