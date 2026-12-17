"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download as DownloadIcon,
  ExternalLink,
  Copy,
  Check,
  ShieldAlert,
  FileText,
  ArrowLeft,
} from "lucide-react";
import { GitHubIcon } from "./BrandMark";
import type { App, Download } from "@/types/catalog";
import { formatFileSize, getSha256, copySha256 } from "@/lib/download";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { AppEmblem } from "./AppEmblem";

function DownloadRow({ item, slug }: { item: Download; slug: string }) {
  const [copied, setCopied] = useState(false);
  const sha = getSha256(item.sha256);
  const sizeLabel = formatFileSize(item.size_bytes);
  const isUserGuide =
    item.platform === "source" &&
    (item.type === "pdf" ||
      item.type === "doc" ||
      item.url.toLowerCase().endsWith(".pdf"));

  const handleCopy = async () => {
    const ok = await copySha256(sha);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRawHtml = async () => {
    try {
      const res = await fetch(item.url);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = `${slug}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objUrl);
    } catch {
      window.open(item.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-4 shadow-sm">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[var(--color-bg-inset)] px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--color-text-primary)]">
              {isUserGuide ? "User guide" : item.platform}
            </span>
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
              {item.label}
            </span>
            {item.canonical && !isUserGuide && (
              <span className="rounded border border-[var(--color-border-active)] bg-[var(--color-accent-muted)] px-1.5 py-0.5 font-mono text-[10px] uppercase text-[var(--color-accent-primary)]">
                Canonical
              </span>
            )}
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--color-text-tertiary)]">
            <span className="uppercase">{item.type}</span>
            {sizeLabel && <span>{sizeLabel}</span>}
            <span>
              {item.source === "github-release"
                ? "GitHub Release asset"
                : item.source === "raw-html"
                ? "Single-file HTML"
                : "Repository file"}
            </span>
            {typeof item.download_count === "number" && item.download_count > 0 && (
              <span>{item.download_count} GitHub release downloads</span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {item.source === "raw-html" ? (
            <button
              type="button"
              onClick={handleRawHtml}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-text-primary)] px-4 py-2 text-xs font-semibold text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span>Download .html</span>
            </button>
          ) : isUserGuide ? (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border-hover)] bg-[var(--color-bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-selected)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Open User Guide (PDF)</span>
            </a>
          ) : (
            <a
              href={item.url}
              download
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-text-primary)] px-4 py-2 text-xs font-semibold text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span>
                {item.platform === "android"
                  ? "Download APK"
                  : item.platform === "windows"
                  ? "Download for Windows"
                  : "Download"}
              </span>
            </a>
          )}
        </div>
      </div>

      {sha && (
        <div className="mt-3 flex flex-col gap-2 rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] p-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
              SHA-256 (file integrity check, not proof of publisher signature)
            </div>
            <code className="block truncate font-mono text-[11px] text-[var(--color-text-primary)] select-all">
              {sha}
            </code>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
          >
            {copied ? <Check className="h-3 w-3 text-[var(--color-success)]" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? "Copied" : "Copy SHA-256"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function AppWorkspaceClient({
  app,
  relatedApps,
  totalPublished,
}: {
  app: App;
  relatedApps: App[];
  totalPublished: number;
}) {
  const [isDark, setIsDark] = useState(false);

  const hasAndroidOrWindows =
    app.platforms.includes("android") || app.platforms.includes("windows");

  return (
    <div className={isDark ? "dark min-h-screen bg-[var(--color-bg-root)] text-[var(--color-text-primary)]" : "min-h-screen bg-[var(--color-bg-root)] text-[var(--color-text-primary)]"}>
      <SiteHeader
        mode="workspace"
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        totalPublished={totalPublished}
      />

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
            <Link href="/" className="hover:text-[var(--color-text-primary)]">Home</Link>
            <span>/</span>
            <Link href="/explore/" className="hover:text-[var(--color-text-primary)]">Explore</Link>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">{app.name}</span>
          </div>

          <Link
            href="/explore/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to catalog</span>
          </Link>
        </div>

        {/* App Identity Header */}
        <section className="rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <AppEmblem name={app.name} slug={app.slug} platforms={app.platforms} size={64} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                    {app.name}
                  </h1>
                  {app.version && (
                    <span className="rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-2.5 py-0.5 font-mono text-xs text-[var(--color-text-secondary)]">
                      v{app.version.replace(/^v/, "")}
                    </span>
                  )}
                </div>

                {app.tagline && (
                  <p className="mt-1.5 text-base font-medium text-[var(--color-text-secondary)]">
                    {app.tagline}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--color-text-tertiary)]">
                  <span>Publisher: Santhosh A (San Studio)</span>
                  <span>·</span>
                  <span>Category: {app.category}</span>
                  {app.repo.language && (
                    <>
                      <span>·</span>
                      <span>Stack: {app.repo.language}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {app.links?.live && (
                <a
                  href={app.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-text-primary)] px-4 py-2 text-xs font-semibold text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
                >
                  <span>Open web app</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              <a
                href={app.repo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-hover)] bg-[var(--color-bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-selected)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>View source</span>
              </a>
            </div>
          </div>

          <p className="mt-6 border-t border-[var(--color-border-default)] pt-5 font-serif text-[15.5px] leading-relaxed text-[var(--color-text-secondary)]">
            {app.summary}
          </p>
        </section>

        {/* Main 2-Col Workspace */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div>
              <h2 className="san-eyebrow mb-3">Downloads & Builds</h2>
              {app.downloads.length === 0 ? (
                <div className="rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 text-sm text-[var(--color-text-secondary)]">
                  No binary assets listed for this app. Use the live web link or inspect the GitHub repository above.
                </div>
              ) : (
                <div className="space-y-3">
                  {app.downloads.map((d, idx) => (
                    <DownloadRow key={`${d.url}-${idx}`} item={d} slug={app.slug} />
                  ))}
                </div>
              )}
            </div>

            {hasAndroidOrWindows && (
              <div className="flex items-start gap-3 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] p-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-primary)]" />
                <div>
                  <strong className="font-semibold text-[var(--color-text-primary)]">
                    Verification & Installation Note:
                  </strong>{" "}
                  All builds are hosted directly on{" "}
                  <code className="font-mono">github.com/A-Santhosh-Hub</code>. Publisher
                  code-signing status is currently <code className="font-mono">unknown</code>{" "}
                  (Windows SmartScreen or Android &ldquo;Install unknown apps&rdquo; prompts may appear).
                  Always compare the SHA-256 checksum after downloading.
                </div>
              </div>
            )}

            {/* Releases table */}
            {app.releases && app.releases.length > 0 && (
              <div>
                <h2 className="san-eyebrow mb-3">Release History</h2>
                <div className="overflow-hidden rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
                      <tr>
                        <th className="px-4 py-2.5">Tag</th>
                        <th className="px-4 py-2.5">Published</th>
                        <th className="px-4 py-2.5 text-right">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border-default)]">
                      {app.releases.map((rel) => (
                        <tr key={rel.version}>
                          <td className="px-4 py-2.5 font-mono font-medium text-[var(--color-text-primary)]">
                            {rel.version}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[var(--color-text-secondary)]">
                            {rel.published_at.slice(0, 10)}
                          </td>
                          <td className="px-4 py-2.5 text-right">
                            <a
                              href={rel.url}
                              target="_blank"
                              rel="noreferrer"
                              className="font-mono text-[var(--color-accent-primary)] hover:underline"
                            >
                              GitHub Release ↗
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right Paper-Textured Spec Card */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="san-paper-dossier rounded-2xl border border-[var(--color-border-hover)] p-5 shadow-sm">
              <div className="san-eyebrow">Project Dossier</div>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between gap-2 border-b border-[var(--color-border-default)] pb-2">
                  <dt className="text-[var(--color-text-tertiary)]">Slug</dt>
                  <dd className="font-mono text-[var(--color-text-primary)]">/apps/{app.slug}/</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[var(--color-border-default)] pb-2">
                  <dt className="text-[var(--color-text-tertiary)]">Repository</dt>
                  <dd className="font-mono text-[var(--color-text-primary)]">{app.repo.name}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[var(--color-border-default)] pb-2">
                  <dt className="text-[var(--color-text-tertiary)]">Kind</dt>
                  <dd className="font-mono uppercase text-[var(--color-text-primary)]">{app.kind}</dd>
                </div>
                <div className="flex justify-between gap-2 pb-1">
                  <dt className="text-[var(--color-text-tertiary)]">Last Push</dt>
                  <dd className="font-mono text-[var(--color-text-primary)]">
                    {app.repo.pushed_at ? app.repo.pushed_at.slice(0, 10) : "—"}
                  </dd>
                </div>
              </dl>

              {app.tags && app.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {app.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]/80 px-2 py-0.5 font-mono text-[10.5px] text-[var(--color-text-secondary)]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {relatedApps.length > 0 && (
              <div className="rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5">
                <div className="san-eyebrow mb-3">More from San Studio</div>
                <ul className="space-y-2.5">
                  {relatedApps.map((rel) => (
                    <li key={rel.id}>
                      <Link
                        href={`/apps/${rel.slug}/`}
                        className="flex items-center justify-between gap-2 rounded-lg p-1.5 transition-colors hover:bg-[var(--color-bg-elevated)]"
                      >
                        <div className="flex items-center gap-2.5">
                          <AppEmblem name={rel.name} slug={rel.slug} platforms={rel.platforms} size={30} />
                          <span className="text-xs font-medium text-[var(--color-text-primary)]">
                            {rel.name}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">
                          {rel.platforms[0]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
