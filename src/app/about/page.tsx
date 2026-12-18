import React from "react";
import Link from "next/link";
import { Smartphone, Monitor, Globe, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/BrandMark";
import catalogData from "@/data/catalog.json";
import type { Catalog } from "@/types/catalog";
import { getCatalogMetrics } from "@/lib/analytics";
import { MarketingShell } from "@/components/MarketingShell";

const catalog = catalogData as unknown as Catalog;

export const metadata = {
  title: "About Santhosh A & San Studio",
  description: "Developer portfolio and software studio overview for Santhosh A (San Studio, Chennai).",
};

export default function AboutPage() {
  const metrics = getCatalogMetrics(catalog.apps);

  return (
    <MarketingShell totalPublished={metrics.publishedApps}>
      <section className="mx-auto max-w-[1100px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
          <Link href="/" className="hover:text-[var(--color-text-primary)]">Home</Link>
          {" / "}
          <span className="text-[var(--color-text-primary)]">San Studio</span>
        </div>

        <p className="san-eyebrow mt-6 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-fill)]" />
          <span>FOUNDER &amp; BUILDER · CHENNAI</span>
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-6xl">
          Santhosh A.{" "}
          <span className="san-gradient-text">San Studio.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
          Independent software builder creating cross-platform continuity hubs, Rust + GPU
          Android utilities, Windows optimization tools, and zero-dependency browser web apps.
          SanStore brings 55 public repositories and every official release under one roof.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/explore/"
            className="inline-flex h-10 items-center rounded-full bg-[var(--color-text-primary)] px-6 text-sm font-semibold text-[var(--color-text-inverse)]"
          >
            Browse SanStore
          </Link>
          <a
            href="https://github.com/A-Santhosh-Hub"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--color-border-hover)] bg-[var(--color-bg-surface)] px-5 text-sm font-medium text-[var(--color-text-primary)]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>A-Santhosh-Hub</span>
          </a>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-6">
            <Smartphone className="h-5 w-5 text-[#34d399]" />
            <h2 className="mt-4 text-lg font-semibold text-[var(--color-text-primary)]">
              Native Android Engineering
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Kotlin, Jetpack Compose, Rust native cores via JNI, and OpenGL ES / AGSL shaders
              powering tools like SanFile, CallMind, SanDen, and SanCode.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-6">
            <Monitor className="h-5 w-5 text-[#7da7d9]" />
            <h2 className="mt-4 text-lg font-semibold text-[var(--color-text-primary)]">
              Windows Desktop Utilities
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Performance tools, local upload servers, packaging converters (HTML-to-APK / HTML-to-EXE),
              and companion hubs like SanDen Desktop and LowSpecForge.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-6">
            <Globe className="h-5 w-5 text-[#a98fc4]" />
            <h2 className="mt-4 text-lg font-semibold text-[var(--color-text-primary)]">
              Web Apps &amp; Interactive Tools
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {metrics.byPlatform.web} published browser apps spanning developer editors,
              calculators, dashboards, and portable single-file `.html` utilities.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-6">
            <Cpu className="h-5 w-5 text-[#f59520]" />
            <h2 className="mt-4 text-lg font-semibold text-[var(--color-text-primary)]">
              Automated GitHub Release Pipeline
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Zero-server static architecture: every app page reads directly from a curated
              catalog synced with GitHub Releases and SHA-256 integrity digests.
            </p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
