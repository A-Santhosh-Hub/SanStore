import assert from "node:assert/strict";
import test from "node:test";
import { getCatalogMetrics } from "../src/lib/analytics.ts";
import { copySha256, formatFileSize, getSha256 } from "../src/lib/download.ts";
import { filterApps, sortApps } from "../src/lib/filters.ts";
import { searchApps } from "../src/lib/search.ts";

function app(slug, details = {}) {
  return {
    slug, name: slug, status: "published", category: "Tools", featured: false,
    platforms: ["android"], summary: "Tools for sending files", tags: ["sharing"],
    repo: { name: slug, stars: 0 }, downloads: [], ...details,
  };
}

test("search normalizes accent and punctuation and prioritizes product names", () => {
  const exact = app("sanden", { name: "Sán-Den", platforms: ["android", "windows"] });
  const other = app("helper", { name: "Helper", tagline: "Works with San-Den on Windows" });
  assert.deepEqual(searchApps([other, exact], "SAN DEN"), [exact, other]);
  assert.deepEqual(searchApps([other, exact], "san den windows"), [exact, other]);
  assert.deepEqual(searchApps([other, exact], "san den video"), []);
});

test("search and filters exclude review and hidden apps, including a blank query", () => {
  const shipped = app("sanden", { platforms: ["android", "windows"], tags: ["LAN"] });
  const review = app("draft", { status: "review" });
  const hidden = app("hidden", { status: "hidden" });
  const all = [shipped, review, hidden];
  assert.deepEqual(searchApps(all, "  "), [shipped]);
  assert.deepEqual(searchApps(all, "draft"), []);
  assert.deepEqual(filterApps(all, { platform: "windows", category: " tools ", tag: "lan" }), [shipped]);
  assert.deepEqual(filterApps(all, { platform: "web" }), []);
});

test("updated sorting considers all stable releases and leaves the input intact", () => {
  const newer = app("newer", {
    releases: [{ published_at: "2026-11-19" }, { published_at: "2026-01-20" }],
  });
  const older = app("older", {
    releases: [{ published_at: "2026-12-17", prerelease: true }, { published_at: "2026-05-01" }],
  });
  const apps = [older, newer];
  assert.deepEqual(sortApps(apps, "updated"), [newer, older]);
  assert.deepEqual(apps, [older, newer]);
});

test("release metrics deduplicate assets and distinguish unavailable counts from zero", () => {
  const release = { source: "github-release", canonical: true, url: "https://github.com/demo/a", download_count: 10 };
  const shared = { ...release, download_count: 12 };
  const raw = { ...release, source: "repo-file", download_count: 50 };
  const results = getCatalogMetrics([
    app("a", { platforms: ["android", "android", "windows"], downloads: [release] }),
    app("b", { downloads: [shared, raw] }),
    app("draft", { status: "review", downloads: [{ ...release, download_count: 100 }] }),
  ]);
  assert.deepEqual(results, {
    publishedApps: 2,
    byPlatform: { android: 2, windows: 1, web: 0, source: 0 },
    githubReleaseDownloads: 12,
  });
  assert.equal(getCatalogMetrics([app("no-count")]).githubReleaseDownloads, null);
  assert.equal(getCatalogMetrics([app("zero", { downloads: [{ ...release, download_count: 0 }] })]).githubReleaseDownloads, 0);
});

test("download presentation handles missing metadata and unavailable clipboard access", async () => {
  assert.equal(formatFileSize(1536), "1.5 KiB");
  assert.equal(formatFileSize(null), null);
  assert.equal(formatFileSize(-1), null);
  assert.equal(getSha256("ABCDEF01".repeat(8)), "abcdef01".repeat(8));
  assert.equal(getSha256("not-a-digest"), null);
  assert.equal(await copySha256(null), false);
});
