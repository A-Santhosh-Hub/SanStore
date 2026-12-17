import React from "react";
import Link from "next/link";
import catalogData from "@/data/catalog.json";
import type { Catalog } from "@/types/catalog";
import { getCatalogMetrics } from "@/lib/analytics";
import { listPublishedApps } from "@/lib/filters";
import { MarketingShell } from "@/components/MarketingShell";
import { WebAppsArcadeClient } from "@/components/WebAppsArcadeClient";

const catalog = catalogData as unknown as Catalog;

export const metadata = {
  title: "Web Apps Arcade",
  description: "Launch live browser tools and download single-file HTML apps built by San Studio.",
};

export default function WebAppsPage() {
  const publishedApps = listPublishedApps(catalog.apps);
  const metrics = getCatalogMetrics(publishedApps);

  return (
    <MarketingShell totalPublished={metrics.publishedApps}>
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mb-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
            <Link href="/" className="hover:text-[var(--color-text-primary)]">Home</Link>
            {" / "}
            <span className="text-[var(--color-text-primary)]">Web Apps</span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            Live <span className="san-gradient-text">Web Apps</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            Single-file HTML utilities, portals, and interactive web projects deployed live—run any
            app in one click or save a portable offline copy.
          </p>
        </div>

        <WebAppsArcadeClient apps={publishedApps} />
      </section>
    </MarketingShell>
  );
}
