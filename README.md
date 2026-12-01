# LuggageLater

Static Eleventy directory of staffed luggage storage at stations and airports, built from official pages.

- Live: https://truekao1.github.io/luggagelater/
- Data: `data/cities/<st>-<slug>.json` (see `scripts/new-city.md`, `scripts/city.template.json`)
- Config: `src/_data/site.js` (site URL, affiliate links)
- `npm ci && npm run check` validates data, builds to `dist/`, checks links, sitemap and JSON-LD.
- Deploy: push to `main`; GitHub Actions publishes to Pages.
- Affiliates: `AFFILIATES.md`
- IndexNow: `npm run indexnow` after deploy (key in src/_data/indexnow.js, file src/<key>.txt).
