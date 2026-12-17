# SanStore

SanStore is the app catalog and development portfolio of Santhosh A and San Studio. It brings Android apps, Windows tools, and browser projects into one directory. App pages point to the original project repositories, releases, and web apps.

## Develop locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

The site reads the versioned catalog in `src/data/catalog.json`. Its schema is in `schema/catalog.schema.json`. When updating a listing, keep its stable slug and check that download metadata matches the linked release.

## Verify and publish

```sh
npm run typecheck
node --test tests/catalog.test.mjs
```

GitHub Actions builds a static export for the `/SanStore` project path, generates its sitemap, checks the exported pages, and publishes `out/` to GitHub Pages. The published site links to release files on GitHub and web apps on their own hosts.
