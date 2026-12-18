import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandMark";
import catalogData from "@/data/catalog.json";
import type { Catalog } from "@/types/catalog";
import { getCatalogMetrics } from "@/lib/analytics";
import { MarketingShell } from "@/components/MarketingShell";

const catalog = catalogData as unknown as Catalog;

export const metadata = {
  title: "Source Repositories",
  description: "Source repositories and developer tools from Santhosh A (A-Santhosh-Hub).",
};

export default function SourcePage() {
  const metrics = getCatalogMetrics(catalog.apps);
  const sourceApps = catalog.apps.filter(
    (app) => app.status === "source" || app.kind === "source"
  );

  return (
    <MarketingShell totalPublished={metrics.publishedApps}>
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mb-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
            <Link href="/" className="hover:text-[var(--color-text-primary)]">Home</Link>
            {" / "}
            <span className="text-[var(--color-text-primary)]">Source</span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            Source <span className="san-gradient-text">Repositories</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            Self-hosted projects, developer utilities, and source-first tools from{" "}
            <a
              href="https://github.com/A-Santhosh-Hub"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-accent-primary)] hover:underline"
            >
              github.com/A-Santhosh-Hub
            </a>
            .
          </p>
        </div>

        {sourceApps.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-8">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
              55 Public Repositories on GitHub
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--color-text-secondary)]">
              Source-only repositories are currently queued for manual curation before appearing
              as standalone store cards. You can browse all repositories directly on GitHub or
              explore the {metrics.publishedApps} published apps.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://github.com/A-Santhosh-Hub?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-text-primary)] px-5 py-2 text-xs font-semibold text-[var(--color-text-inverse)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Open GitHub Repositories</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <Link
                href="/explore/"
                className="inline-flex items-center rounded-full border border-[var(--color-border-hover)] px-5 py-2 text-xs font-medium text-[var(--color-text-primary)]"
              >
                Browse Published Store →
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sourceApps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5"
              >
                <div>
                  <div className="font-mono text-[10.5px] uppercase text-[var(--color-accent-secondary)]">
                    {app.category}
                  </div>
                  <h2 className="mt-1 text-lg font-semibold text-[var(--color-text-primary)]">
                    {app.name}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    {app.tagline || app.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border-default)] pt-3">
                  <span className="font-mono text-[11px] text-[var(--color-text-tertiary)]">
                    {app.repo.language || "Source"}
                  </span>
                  <a
                    href={app.repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-accent-primary)] hover:underline"
                  >
                    <span>View source</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </MarketingShell>
  );
}
