import type { App } from "../types/catalog";

function normalize(value: string): string {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function searchApps(apps: readonly App[], query: string): App[] {
  const phrase = normalize(query);
  const published = apps.filter((app) => app.status === "published");
  if (!phrase) return published;

  const terms = [...new Set(phrase.split(" "))];
  const results = published.flatMap((app) => {
    const name = normalize(app.name);
    const identifiers = normalize([app.slug, app.category, ...app.platforms, ...(app.tags ?? [])].join(" "));
    const description = normalize([app.tagline, app.summary, app.repo.language].join(" "));
    const matches = terms.map((term) => {
      if (name.includes(term)) return 3;
      if (identifiers.includes(term)) return 2;
      return description.includes(term) ? 1 : 0;
    });
    if (matches.includes(0)) return [];

    const phraseScore = name === phrase ? 10 : name.startsWith(phrase) ? 5 : 0;
    return [{ app, score: matches.reduce((sum, weight) => sum + weight, phraseScore) }];
  });

  return results.sort((a, b) => b.score - a.score).map(({ app }) => app);
}
