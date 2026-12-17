import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const output = process.env.SANSTORE_EXPORT_DIR ?? "out";
const siteUrl = new URL(process.env.SANSTORE_SITE_URL ?? "https://a-santhosh-hub.github.io/SanStore/");
siteUrl.pathname = `${siteUrl.pathname.replace(/\/+$/, "")}/`;
const basePath = siteUrl.pathname.replace(/\/$/, "");
const catalog = JSON.parse(readFileSync("src/data/catalog.json", "utf8"));

function exported(route) {
  return readFileSync(join(output, route, "index.html"), "utf8");
}

test("export serves portfolio pages and bundles under the Pages project path", () => {
  const home = exported("");
  assert.ok(home.includes(`href="${basePath}/explore/"`), "missing catalog link");
  assert.ok(home.includes(`src="${basePath}/_next/`), "missing base path on scripts");

  for (const route of ["explore", "web-apps", "about"]) {
    assert.ok(exported(route).includes("<title>"), `${route} has no title`);
  }
});

test("SanDen exports both official release links and SanCode has a live app action", () => {
  const sanden = catalog.apps.find((app) => app.slug === "sanden");
  const sandenPage = exported("apps/sanden");
  for (const platform of ["android", "windows"]) {
    const asset = sanden?.downloads.find((download) => download.platform === platform);
    assert.ok(asset?.url, `SanDen missing ${platform} in catalog`);
    assert.ok(sandenPage.includes(`href="${asset.url}"`), `SanDen missing ${platform} in HTML`);
  }

  const web = catalog.apps.find((app) => app.slug === "sancode");
  assert.ok(web?.links?.live, "SanCode missing live URL in catalog");
  assert.ok(exported("apps/sancode").includes(`href="${web.links.live}"`), "SanCode missing a live app action");
});

test("sitemap matches all published detail pages and excludes review and hidden records", () => {
  const sitemap = readFileSync(join(output, "sitemap.xml"), "utf8");
  for (const app of catalog.apps) {
    const canonical = new URL(`apps/${encodeURIComponent(app.slug)}/`, siteUrl);
    if (app.status === "published") {
      assert.ok(sitemap.includes(`<loc>${canonical.href}</loc>`), `${app.slug} missing from sitemap`);
      assert.ok(existsSync(join(output, "apps", app.slug, "index.html")), `${app.slug} missing from export`);
    } else if (app.status === "review" || app.status === "hidden") {
      assert.ok(!sitemap.includes(canonical.href), `${app.slug} was included in sitemap`);
      assert.ok(!existsSync(join(output, "apps", app.slug, "index.html")), `${app.slug} was exported`);
    }
  }
});
