import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-border-default)] bg-[var(--color-bg-root)]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[var(--color-text-primary)]">
              <BrandMark className="h-6 w-6" />
              <span>sanstore</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-text-secondary)]">
              The official software catalog and engineering portfolio of{" "}
              <strong className="font-medium text-[var(--color-text-primary)]">Santhosh A</strong>{" "}
              (<span className="text-[var(--color-text-primary)]">San Studio</span>, Chennai).
              Download links point directly to official GitHub Releases.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-[var(--color-text-tertiary)]">
              <a
                href="https://github.com/A-Santhosh-Hub"
                target="_blank"
                rel="noreferrer"
                className="rounded border border-[var(--color-border-default)] px-2.5 py-1 hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
              >
                GitHub ↗
              </a>
              <a
                href="https://santhosh2025.neocities.org/profile/"
                target="_blank"
                rel="noreferrer"
                className="rounded border border-[var(--color-border-default)] px-2.5 py-1 hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
              >
                Profile ↗
              </a>
              <a
                href="https://a-santhosh-hub.github.io/in/"
                target="_blank"
                rel="noreferrer"
                className="rounded border border-[var(--color-border-default)] px-2.5 py-1 hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
              >
                SanStudio Hub ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h3 className="san-eyebrow mb-3">Storefront</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li><Link href="/explore/" className="hover:text-[var(--color-text-primary)]">All Published Apps</Link></li>
                <li><Link href="/explore/?platform=android" className="hover:text-[var(--color-text-primary)]">Android APKs</Link></li>
                <li><Link href="/explore/?platform=windows" className="hover:text-[var(--color-text-primary)]">Windows Tools</Link></li>
                <li><Link href="/web-apps/" className="hover:text-[var(--color-text-primary)]">Web Apps Arcade</Link></li>
                <li><Link href="/source/" className="hover:text-[var(--color-text-primary)]">Source-Only Repos</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="san-eyebrow mb-3">Flagship Releases</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li><Link href="/apps/sanden/" className="hover:text-[var(--color-text-primary)]">SanDen Continuity</Link></li>
                <li><Link href="/apps/sanfile/" className="hover:text-[var(--color-text-primary)]">SanFile (Rust + GPU)</Link></li>
                <li><Link href="/apps/lowspecforge/" className="hover:text-[var(--color-text-primary)]">LowSpecForge</Link></li>
                <li><Link href="/apps/callmind/" className="hover:text-[var(--color-text-primary)]">CallMind</Link></li>
                <li><Link href="/apps/sancode-android/" className="hover:text-[var(--color-text-primary)]">SanCode</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="san-eyebrow mb-3">San Studio</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li><Link href="/about/" className="hover:text-[var(--color-text-primary)]">About Santhosh A</Link></li>
                <li><a href="https://github.com/A-Santhosh-Hub?tab=repositories" target="_blank" rel="noreferrer" className="hover:text-[var(--color-text-primary)]">55 Repositories ↗</a></li>
                <li><span className="text-[var(--color-text-tertiary)]">Built with static Next.js</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-border-default)] pt-6 font-mono text-[11px] text-[var(--color-text-tertiary)] sm:flex-row sm:items-center">
          <span>© 2026 San Studio · Santhosh A. Static build powered by GitHub Releases.</span>
          <span>SHA-256 digests verify file integrity; publisher signatures are marked honestly.</span>
        </div>
      </div>
    </footer>
  );
}
