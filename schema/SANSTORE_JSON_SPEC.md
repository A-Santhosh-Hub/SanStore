# sanstore.json (optional, put in a repo root to control its store listing)
```json
{ "id": "sanfile", "name": "SanFile", "tagline": "...", "category": "Tools",
  "icon": "assets/icon.png", "screenshots": ["assets/s1.png"], "featured": false,
  "publish": true }
```
Rules: only repos with `publish: true` (or topic `sanstore`) are listed; Release assets are always the canonical download; the build script adds sizes, SHA-256 and download counts.
