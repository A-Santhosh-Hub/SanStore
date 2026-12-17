import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(process.argv[2] ?? "out");
const siteUrl = new URL(process.env.SANSTORE_SITE_URL ?? "https://a-santhosh-hub.github.io/SanStore/");
if (siteUrl.protocol !== "https:" || siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash) {
  throw new Error("SANSTORE_SITE_URL must be a public HTTPS URL without credentials, a query, or a fragment.");
}
siteUrl.pathname = `${siteUrl.pathname.replace(/\/+$/, "")}/`;
const catalog = JSON.parse(await readFile(new URL("../src/data/catalog.json", import.meta.url), "utf8"));

async function exportedPages(directory, route = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const pages = entries.some((entry) => entry.isFile() && entry.name === "index.html") ? [route] : [];

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || ["404", "500"].includes(entry.name)) continue;
    const child = `${route}${encodeURIComponent(entry.name)}/`;
    pages.push(...await exportedPages(resolve(directory, entry.name), child));
  }

  return pages;
}

const publicAppRoutes = new Set(catalog.apps.filter((app) => app.status === "published")
  .map((app) => `apps/${encodeURIComponent(app.slug)}/`));
const routes = (await exportedPages(root))
  .filter((route) => !/^apps\/[^/]+\/$/.test(route) || publicAppRoutes.has(route))
  .sort();

if (!routes.includes("")) throw new Error(`Static export has no homepage in ${root}.`);

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

const records = routes.map((route) => `  <url><loc>${escapeXml(new URL(route, siteUrl).href)}</loc></url>`);
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...records,
  '</urlset>',
  '',
].join("\n");

await writeFile(resolve(root, "sitemap.xml"), xml);
console.log(`Wrote sitemap with ${routes.length} published URLs.`);
