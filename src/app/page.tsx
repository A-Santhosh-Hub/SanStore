import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Smartphone, Monitor, Globe, Cpu, Layers } from "lucide-react";
import catalogData from "@/data/catalog.json";
import type { Catalog } from "@/types/catalog";
import { getCatalogMetrics } from "@/lib/analytics";
import { filterApps, listPublishedApps, sortApps } from "@/lib/filters";
import { MarketingShell } from "@/components/MarketingShell";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { IsometricHeroVisual } from "@/components/IsometricHeroVisual";
import { AppCard } from "@/components/AppCard";
import { ThemeSwitchPill } from "@/components/ThemeSwitchPill";

const catalog = catalogData as unknown as Catalog;

const STACK_TAGS = [
  "Kotlin",
  "Rust + Rayon",
  "Jetpack Compose",
  "OpenGL ES",
  "Windows x64",
  "Python",
  "Next.js",
  "TypeScript",
  "Single-File HTML",
  "GitHub Releases",
  "SHA-256 Verified",
  "San Studio · Chennai",
];

export default function HomePage() {
  const published = sortApps(filterApps(catalog.apps), "featured");
  const featuredApps = published.filter((app) => app.featured);
  const metrics = getCatalogMetrics(listPublishedApps(catalog.apps));

  return (
    <MarketingShell totalPublished={metrics.publishedApps}>
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-16 pt-14 text-center sm:px-6 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p className="san-eyebrow inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-fill)]" />
              <span>San Studio · Portfolio &amp; App Store · Santhosh A</span>
            </p>
            <ThemeSwitchPill />
          </div>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-text-primary)] sm:text-6xl lg:text-[72px]">
            Software built by Santhosh.
            <span className="san-gradient-text mt-1 block">Ready to install.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            One storefront for every Android APK, Windows desktop utility, and live browser
            tool crafted at <strong className="font-medium text-[var(--color-text-primary)]">San Studio</strong>.
            Official GitHub Release links with SHA-256 integrity digests provided.
          </p>

          <HeroSearchBar apps={published} featuredApps={featuredApps} />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs text-[var(--color-text-secondary)]">
            <Link href="/explore/" className="underline decoration-[var(--color-border-hover)] underline-offset-4 hover:text-[var(--color-text-primary)]">
              Browse all {metrics.publishedApps} apps
            </Link>
            <span className="text-[var(--color-text-tertiary)]">·</span>
            <Link href="/web-apps/" className="underline decoration-[var(--color-border-hover)] underline-offset-4 hover:text-[var(--color-text-primary)]">
              Launch {metrics.byPlatform.web} live web apps ↗
            </Link>
            <span className="text-[var(--color-text-tertiary)]">·</span>
            <Link href="/about/" className="underline decoration-[var(--color-border-hover)] underline-offset-4 hover:text-[var(--color-text-primary)]">
              About Santhosh A
            </Link>
          </div>
        </div>

        <IsometricHeroVisual
          androidCount={metrics.byPlatform.android}
          windowsCount={metrics.byPlatform.windows}
          webCount={metrics.byPlatform.web}
          publishedCount={metrics.publishedApps}
        />
      </section>

      {/* KPI Metrics Strip */}
      <section className="border-t border-[var(--color-border-default)] bg-[var(--color-bg-root)]/90">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-[var(--color-border-default)] px-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-10">
          <div className="py-8 sm:pr-6">
            <div className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
              {metrics.publishedApps}
            </div>
            <div className="mt-1 text-sm text-[var(--color-text-secondary)]">Published apps &amp; tools</div>
            <div className="mt-1 font-mono text-[10.5px] text-[var(--color-text-tertiary)]">
              Curated from 55 public repos
            </div>
          </div>

          <div className="py-8 sm:px-6">
            <div className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
              {metrics.byPlatform.android} + {metrics.byPlatform.windows}
            </div>
            <div className="mt-1 text-sm text-[var(--color-text-secondary)]">Native Android &amp; Windows</div>
            <div className="mt-1 font-mono text-[10.5px] text-[var(--color-text-tertiary)]">
              APK &amp; EXE via GitHub Releases
            </div>
          </div>

          <div className="py-8 sm:px-6">
            <div className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
              {metrics.byPlatform.web}
            </div>
            <div className="mt-1 text-sm text-[var(--color-text-secondary)]">Published live web apps</div>
            <div className="mt-1 font-mono text-[10.5px] text-[var(--color-text-tertiary)]">
              Run in browser or save .html
            </div>
          </div>

          <div className="py-8 sm:pl-6">
            <div className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
              17
            </div>
            <div className="mt-1 text-sm text-[var(--color-text-secondary)]">SHA-256 hashed assets</div>
            <div className="mt-1 font-mono text-[10.5px] text-[var(--color-text-tertiary)]">
              {typeof metrics.githubReleaseDownloads === "number"
                ? `${metrics.githubReleaseDownloads} GitHub release downloads`
                : "Integrity verifiable per build"}
            </div>
          </div>
        </div>
      </section>

      {/* Stack Marquee */}
      <section className="border-y border-[var(--color-border-default)] py-5">
        <div className="san-marquee-viewport mx-auto max-w-[1440px]">
          <div className="san-marquee-track flex items-center gap-8 px-4 font-mono text-xs uppercase tracking-widest text-[var(--color-text-tertiary)]">
            {[...STACK_TAGS, ...STACK_TAGS].map((tag, idx) => (
              <span key={`${tag}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                <span className="h-1 w-1 rounded-full bg-[var(--color-accent-secondary)]" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Dithered Bento Showcase */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="mb-8 max-w-2xl">
          <div className="san-eyebrow">01 · THE STUDIO ECOSYSTEM</div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            Built across platforms.{" "}
            <span className="text-[var(--color-text-tertiary)]">Shipped in the open.</span>
          </h2>
        </div>

        <div className="san-bento-frame rounded-2xl p-3 sm:p-4">
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
            {/* Large Primary Feature Card */}
            <Link
              href="/apps/sanden/"
              className="group flex flex-col justify-between rounded-xl bg-[var(--color-bg-root)] p-6 transition-colors hover:bg-[var(--color-bg-surface)] lg:col-span-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded border border-[#f5952047] bg-[#f595201a] px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-accent-primary)]">
                    Flagship · Cross-Platform
                  </span>
                  <Layers className="h-5 w-5 text-[var(--color-accent-secondary)]" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                  SanDen Continuity Hub
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  Pair your Android phone and Windows PC over local Wi-Fi — clipboard sync,
                  instant file transfer, remote media, and workflow guide in one v2.1.0 release.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-text-primary)]">
                <span className="rounded-md border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] px-2.5 py-1">
                  Android APK · 10.5 MiB
                </span>
                <span className="rounded-md border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] px-2.5 py-1">
                  Windows EXE · 75.8 MiB
                </span>
                <span className="ml-auto text-[var(--color-accent-primary)] group-hover:underline">
                  Inspect release →
                </span>
              </div>
            </Link>

            {/* Right Stack */}
            <div className="grid gap-3 sm:gap-4 lg:col-span-5">
              <Link
                href="/apps/sanfile/"
                className="group flex flex-col justify-between rounded-xl bg-[var(--color-bg-root)] p-6 transition-colors hover:bg-[var(--color-bg-surface)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-success)]">
                    Android · Rust + GPU
                  </span>
                  <Cpu className="h-4 w-4 text-[var(--color-success)]" />
                </div>
                <div className="mt-3">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">SanFile Manager</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    Rust Rayon core + OpenGL ES compute + Jetpack Compose smart storage cleaner.
                  </p>
                </div>
                <div className="mt-4 font-mono text-xs text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)]">
                  Get APK v1.0.0 →
                </div>
              </Link>

              <Link
                href="/apps/lowspecforge/"
                className="group flex flex-col justify-between rounded-xl bg-[var(--color-bg-root)] p-6 transition-colors hover:bg-[var(--color-bg-surface)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-info)]">
                    Windows · Performance
                  </span>
                  <Monitor className="h-4 w-4 text-[var(--color-info)]" />
                </div>
                <div className="mt-3">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">LowSpecForge</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    Hardware-tuned Windows optimizer and FPS utility built for low-spec rigs.
                  </p>
                </div>
                <div className="mt-4 font-mono text-xs text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)]">
                  Download EXE →
                </div>
              </Link>
            </div>

            {/* Bottom 3-Col Row */}
            <Link
              href="/explore/?platform=android"
              className="group rounded-xl bg-[var(--color-bg-root)] p-5 transition-colors hover:bg-[var(--color-bg-surface)] lg:col-span-4"
            >
              <Smartphone className="h-5 w-5 text-[var(--color-success)]" />
              <h3 className="mt-4 text-base font-semibold text-[var(--color-text-primary)]">Android Releases</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                CallMind, SanCode, SanFile, SanDen &amp; ALP Connect — direct APKs with hashes.
              </p>
            </Link>

            <Link
              href="/web-apps/"
              className="group rounded-xl bg-[var(--color-bg-root)] p-5 transition-colors hover:bg-[var(--color-bg-surface)] lg:col-span-4"
            >
              <Globe className="h-5 w-5 text-[var(--color-accent-secondary)]" />
              <h3 className="mt-4 text-base font-semibold text-[var(--color-text-primary)]">
                {metrics.byPlatform.web} Live Web Apps
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Zero-install HTML utilities, portals, and mini-games runnable directly or downloadable.
              </p>
            </Link>

            <Link
              href="/about/"
              className="group rounded-xl bg-[var(--color-bg-root)] p-5 transition-colors hover:bg-[var(--color-bg-surface)] lg:col-span-4"
            >
              <ShieldCheck className="h-5 w-5 text-[var(--color-accent-primary)]" />
              <h3 className="mt-4 text-base font-semibold text-[var(--color-text-primary)]">SHA-256 Integrity</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Every official release asset is hashed at build time so you can verify exact bytes.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Apps Grid */}
      <section className="border-t border-[var(--color-border-default)] py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="san-eyebrow">02 · LAUNCH SHORTLIST</div>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                Featured Releases.{" "}
                <span className="text-[var(--color-text-tertiary)]">Official release links.</span>
              </h2>
            </div>

            <Link
              href="/explore/"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--color-accent-primary)] hover:underline"
            >
              <span>Open full catalog ({metrics.publishedApps})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-[var(--color-border-default)] py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <div className="san-eyebrow">SAN STUDIO · A-SANTHOSH-HUB</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
            Every build in one place.
          </h2>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)] sm:text-base">
            Explore native Android &amp; Windows software, run {metrics.byPlatform.web} instant web tools,
            or dive straight into the source repositories.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/explore/"
              className="inline-flex h-10 items-center rounded-full bg-[var(--color-text-primary)] px-6 text-sm font-semibold text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
            >
              Explore SanStore
            </Link>
            <Link
              href="/about/"
              className="inline-flex h-10 items-center rounded-full border border-[var(--color-border-hover)] bg-[var(--color-bg-surface)] px-6 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-elevated)]"
            >
              Meet Santhosh A
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
