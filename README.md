# Ali Hamza — portfolio

Static site served by GitHub Pages.

- `index.html` — Engineering page (content lives in `assets/content.js`)
- `projects/` — one landing page per project
- `photography.html` — gallery, fed by `assets/photos.json`

## Photos update themselves
`.github/workflows/unsplash-sync.yml` runs every 6 hours (or on demand from the Actions tab → *Sync Unsplash photos* → *Run workflow*).
It pulls every photo from unsplash.com/@alihamza7 into `assets/photos.json` and commits it if anything changed.
It needs one repo secret: **Settings → Secrets and variables → Actions → New repository secret**, name `UNSPLASH_ACCESS_KEY`.

Custom titles/places, or `"hidden": true` to leave a photo off the site: `assets/photo-overrides.json`.
