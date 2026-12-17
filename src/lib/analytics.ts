import type { App, Platform } from "../types/catalog";

export interface CatalogMetrics {
  publishedApps: number;
  byPlatform: Record<Platform, number>;
  githubReleaseDownloads: number | null;
}

export function getCatalogMetrics(apps: readonly App[]): CatalogMetrics {
  const published = apps.filter((app) => app.status === "published");
  const byPlatform = { android: 0, windows: 0, web: 0, source: 0 };
  const releaseCounts = new Map<string, number>();

  for (const app of published) {
    for (const platform of new Set(app.platforms)) byPlatform[platform] += 1;

    for (const download of app.downloads) {
      const count = download.download_count;
      if (download.source !== "github-release" || !download.canonical ||
          typeof count !== "number" || !Number.isSafeInteger(count) || count < 0) continue;

      releaseCounts.set(download.url, Math.max(count, releaseCounts.get(download.url) ?? 0));
    }
  }

  return {
    publishedApps: published.length,
    byPlatform,
    githubReleaseDownloads: releaseCounts.size > 0
      ? [...releaseCounts.values()].reduce((total, count) => total + count, 0)
      : null,
  };
}
