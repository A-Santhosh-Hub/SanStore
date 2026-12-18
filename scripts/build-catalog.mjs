// Builds src/data/catalog.json from github-analysis/data/*. Owner: Claude Code.
// Usage: node scripts/build-catalog.mjs
import fs from "node:fs";
const D = "github-analysis/data/";
const J = (f) => JSON.parse(fs.readFileSync(D + f, "utf8"));
const curated = J("apps.curated.json"), releases = J("releases.json"), repos = J("repos.json");
const hashes = J("release-hashes.json"), live = J("live-link-check.json"), htmlApps = J("html-apps.json"), links = J("readme-links.json");
const repoBy = Object.fromEntries(repos.map((r) => [r.name, r]));
const relAsset = {}; // url -> {download_count}
const relByRepo = {};
for (const r of releases) {
  (relByRepo[r.repo] ??= []).push({ version: r.tag, published_at: r.published, url: r.url, prerelease: r.prerelease });
  for (const a of r.assets) relAsset[a.url] = a;
}
// Apps whose description is backed by their own README + official release/portal
const PUBLISHED = new Set(["sanden", "sanfile", "lowspecforge", "callmind", "sancode-android", "sanserver", "html-to-apk-builder", "alp-connect"]);
const FEATURED = ["sanden", "sanfile", "lowspecforge", "callmind", "sancode-android"];
const TAGLINE = {
  sanden: "Phone ⇄ PC sharing over your own Wi-Fi. No cloud, no account.",
  sanfile: "Rust + GPU powered Android file manager with a smart cleaner.",
  lowspecforge: "Play heavy offline PC games smoothly on low-spec PCs.",
  callmind: "Your calls. Your memory. Your next move.",
  sanserver: "High-speed resumable two-way file and folder transfer server.",
  "html-to-apk-builder": "Turn any HTML website into an Android app.",
  "alp-connect": "Official ALP Astrology Android app.",
};
const sha = (u) => hashes[u]?.sha256 ?? null;
const dl = (d) => {
  const rel = relAsset[d.url];
  const type = d.url.toLowerCase().endsWith(".pdf") ? "pdf" : d.type;
  const platform = type === "apk" ? "android" : d.type === "exe" ? "windows" : d.type === "zip" ? "windows" : "source";
  return {
    platform, label: d.label, url: d.url, type, size_bytes: d.size_bytes_override ?? d.size_bytes ?? null,
    sha256: sha(d.url), canonical: !!rel, source: rel ? "github-release" : "repo-file",
    download_count: rel ? rel.downloads : null, signature: "unknown",
  };
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const apps = [];
const byId = Object.fromEntries(curated.map((a) => [a.id, a]));
// merge SanDen Android + Windows into one app
const sd = byId["sanden-android"], sdw = byId["sanden-windows"];
sd.id = "sanden"; sd.name = "SanDen"; sd.platform = "android";
sd.downloads = [...sd.downloads, ...sdw.downloads];
delete byId["sanden-windows"];
const toApp = (a) => {
  const rep = repoBy[a.repo.split("/").pop()] ?? {};
  const downloads = a.downloads.map(dl);
  const platforms = a.source === "source-only" ? ["source"] : [...new Set(downloads.filter((d) => d.type !== "pdf" && d.type !== "doc").map((d) => d.platform))];
  const status = PUBLISHED.has(a.id) ? "published" : a.status === "source" ? "source" : "review";
  const repoName = a.repo.split("/").pop();
  return {
    id: a.id, slug: slug(a.id), name: a.name, tagline: TAGLINE[a.id] ?? null, summary: a.summary,
    kind: a.status === "source" ? "source" : a.platform === "windows" && a.category === "Developer Tools" ? "tool" : "app",
    status, featured: FEATURED.includes(a.id), category: a.category, tags: a.tags ?? [],
    version: a.version === "-" ? null : a.version, platforms,
    repo: { name: repoName, url: a.repo, stars: rep.stargazers_count ?? 0, pushed_at: rep.pushed_at ?? null, language: rep.language ?? null },
    links: { live: null, homepage: rep.homepage || null, docs: null }, media: { icon: null, screenshots: [] },
    releases: relByRepo[repoName] ?? [], downloads,
  };
};
for (const a of Object.values(byId)) apps.push(toApp(a));
// Web apps: README lines "Name --- ( url )" whose URL answered HTTP 200 in the link check
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const seen = new Set(apps.map((a) => a.id));
for (const repo of ["WEB_APPLICATION-S", "WEB_PROJECT", "HTML"]) {
  const md = fs.readFileSync(`github-analysis/readmes/${repo}.md`, "utf8");
  for (const line of md.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:#\s*)?(?:Project\s*)?\d+\.?\s*(.+?)\s*[-–—]{2,}>?\s*[\[(]?\s*\(?\s*(https?:\/\/[^\s)\]]+)/i);
    if (!m) continue;
    const name = m[1].replace(/[*`#]/g, "").replace(/\(.*$/, "").split(/\s[-–—:]\s/)[0].replace(/[^\p{L}\p{N}&+.' ]+$/u, "").replace(/^[^\p{L}\p{N}]+/u, "").replace(/\s*❮.*$/, "").trim(), url = m[2].replace(/[.,;]+$/, "");
    if (live[url] !== 200 || !name || name.length > 45 || name.length < 3 || /^\d+$/.test(name)) continue;
    const id = slug(name); if (!id || seen.has(id)) continue; seen.add(id);
    const f = htmlApps.find((h) => norm(h.folder) === norm(name) || norm(h.path).includes(norm(name)));
    const downloads = f ? [{ platform: "web", label: "Download .html", url: f.raw_url, type: "html", size_bytes: f.size, sha256: null, canonical: true, source: "raw-html", download_count: null }] : [];
    const liveUrl = url.replace(/^http:\/\/santhosh2025\.neocities\.org\//, "https://santhosh2025.neocities.org/");
    apps.push({ id, slug: id, name, tagline: "Open in your browser", summary: `${name} — a SanStudio web app. Runs in the browser, no install.`, kind: "web", status: "published", featured: false, category: "Web Apps", tags: ["web"], version: null, platforms: ["web"],
      repo: { name: repo, url: `https://github.com/A-Santhosh-Hub/${repo}`, stars: 0, pushed_at: repoBy[repo]?.pushed_at ?? null, language: "HTML" }, links: { live: liveUrl }, media: { icon: null, screenshots: [] }, releases: [], downloads });
  }
}
const published = apps.filter((a) => a.status === "published");
const by = {};
for (const a of published) for (const p of a.platforms) by[p] = (by[p] ?? 0) + 1;
const cat = {
  schema_version: 1, generated_at: new Date().toISOString(),
  totals: { apps: apps.length, published: published.length, by_platform: by, downloads: apps.flatMap((a) => a.downloads).reduce((s, d) => s + (d.download_count ?? 0), 0) },
  categories: [...new Set(published.map((a) => a.category))].sort(), apps,
};
// minimal validation (full JSON-Schema check is Codex's tests/ job)
for (const a of apps) {
  for (const k of ["id", "slug", "name", "kind", "status", "category", "summary", "platforms", "repo", "downloads"]) if (a[k] == null) throw new Error(`${a.id}: missing ${k}`);
  for (const d of a.downloads) if (d.sha256 && !/^[a-f0-9]{64}$/.test(d.sha256)) throw new Error(`${a.id}: bad sha256`);
}
fs.mkdirSync("src/data", { recursive: true });
fs.writeFileSync("src/data/catalog.json", JSON.stringify(cat, null, 2));
console.log(`catalog: ${apps.length} apps, ${published.length} published, platforms`, by);
for (const a of published) console.log(" -", a.status, a.featured ? "*" : " ", a.id, a.platforms.join("/"), a.downloads.filter((d) => d.sha256).length + "/" + a.downloads.length, "hashed");
