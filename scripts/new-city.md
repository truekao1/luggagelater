# Adding a city page (LuggageLater)

Used by the nightly city-page routine. One city per night.

As of 2026-12-02, LuggageLater ships short pages: at least one sourced listing is enough. Do not skip a city for being under 8 listings. Still never invent listings. Still official sources only. Still do not list individual Bounce, LuggageHero, or Radical Storage shops.

1. Pick a travel-heavy city not yet in `data/cities/` (candidates: Washington DC, Boston, Philadelphia, Seattle, San Francisco, Las Vegas, Miami, Fort Lauderdale, New Orleans).
2. Official sources only:
   - Amtrak staffed stations with temporary bag storage (station page on amtrak.com; rates on https://www.amtrak.com/baggage-services). amtrak.com blocks curl — use a fetch tool.
   - Station operator pages (e.g. Union Station FAQs).
   - Airport "services/amenities" pages and the concession operator's own page (e.g. Smarte Carte airport pages).
   - Independent storefronts only if they publish address, hours, and price on their own site (e.g. bagstogo.net in Las Vegas / Fort Lauderdale).
   - If an official airport services page shows no storage, say so in `tips` with the date — never guess.
3. Do NOT list individual Bounce/LuggageHero/Radical Storage shops as listings; those are covered by the affiliate box.
4. Create `data/cities/<st>-<city-slug>.json` from `scripts/city.template.json` (file name must match `state` + `citySlug`). Each listing needs `sources` (https), `lastChecked`, and `address` or `locationNote`. Prices: "as listed on <date>".
5. `npm run check` must pass. Commit as the site identity (no personal names), push to `main`, then ping IndexNow for the new URL.
