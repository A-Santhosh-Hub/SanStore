import React from "react";
import Link from "next/link";
import catalogData from "@/data/catalog.json";
import type { Catalog } from "@/types/catalog";
import { getCatalogMetrics } from "@/lib/analytics";
import { listPublishedApps } from "@/lib/filters";
import { MarketingShell } from "@/components/MarketingShell";
import { ExploreCatalogClient } from "@/components/ExploreCatalogClient";

const catalog = catalogData as unknown as Catalog;

export const metadata = {
  title: "Explore Store",
  description: "Browse all published Android APKs, Windows tools, and live web apps by San Studio.",
};

export default function ExplorePage() {
  const publishedApps = listPublishedApps(catalog.apps);
  const metrics = getCatalogMetrics(publishedApps);

  return (
    <MarketingShell totalPublished={metrics.publishedApps}>
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mb-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
            <Link href="/" className="hover:text-[var(--color-text-primary)]">Home</Link>
            {" / "}
            <span className="text-[var(--color-text-primary)]">Explore</span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            Explore <span className="san-gradient-text">SanStore</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            Filter {metrics.publishedApps} published San Studio apps across Android, Windows, and the Web.
            Unreviewed draft entries remain hidden until approved.
          </p>
        </div>

        <ExploreCatalogClient apps={publishedApps} categories={catalog.categories} />
      </section>
    </MarketingShell>
  );
}
