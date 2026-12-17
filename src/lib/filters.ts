import type { App, Platform } from "../types/catalog";

export type CatalogSort = "featured" | "name" | "updated" | "stars";

export interface CatalogFilters {
  platform?: Platform | "all";
  category?: string;
  tag?: string;
}

export function listPublishedApps(apps: readonly App[]): App[] {
  return apps.filter((app) => app.status === "published");
}

export function filterApps(apps: readonly App[], filters: CatalogFilters = {}): App[] {
  const { platform, category, tag } = filters;
  const categoryKey = category?.trim().toLowerCase();
  const tagKey = tag?.trim().toLowerCase();

  return listPublishedApps(apps).filter((app) => (
    (!platform || platform === "all" || app.platforms.includes(platform)) &&
    (!categoryKey || categoryKey === "all" || app.category.toLowerCase() === categoryKey) &&
    (!tagKey || app.tags?.some((value) => value.toLowerCase() === tagKey))
  ));
}

function latestUpdate(app: App): number {
  const dates = app.releases?.filter((release) => !release.prerelease)
    .map((release) => release.published_at) ?? [];

  return [...dates, app.repo.pushed_at].reduce((latest, value) => {
    const time = value ? Date.parse(value) : Number.NaN;
    return Number.isFinite(time) ? Math.max(latest, time) : latest;
  }, 0);
}

export function sortApps(apps: readonly App[], sort: CatalogSort = "featured"): App[] {
  const byName = (a: App, b: App) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  switch (sort) {
    case "updated":
      return [...apps].sort((a, b) => latestUpdate(b) - latestUpdate(a) || byName(a, b));
    case "stars":
      return [...apps].sort((a, b) => (b.repo.stars ?? 0) - (a.repo.stars ?? 0) || byName(a, b));
    case "name":
      return [...apps].sort(byName);
    case "featured":
      return [...apps].sort((a, b) => Number(b.featured) - Number(a.featured) || byName(a, b));
  }
}
