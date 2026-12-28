# Montréal Metro Rent Map

[Explore the bilingual rent map](https://arnaudjoakim.com/montreal-metro-rent-map/)

How much might the advertised rent change if you moved one or two stops? Compare the monthly median, price range and number of listings for studios and one-, two- and three-bedroom apartments near the 68 Montréal métro stations. Search with or without accents, filter by budget and line, and share a comparison via the URL. The list offers the same station selection as the schematic.

## Data and limitations

- The December 9–13, 2026 snapshot uses published station-level asking rent statistics from [Lou-Ka](https://www.lou-ka.com/en/near). Each station panel links to the underlying page. Computation dates vary. Each area is an 800 m straight-line radius. Samples overlap and do not represent a count of unique homes across the map.
- The interactive tool uses 260 station and size comparisons. Coverage is 60 stations for studios, 67 each for 3½ and 4½, and 66 for 5½. No rent is assigned to Jean-Drapeau. Lou-Ka reports size statistics starting at five priced ads. Samples below 20 get a caution. The displayed range is the middle half of advertised rents.
- Asking rents can differ from signed rents. Missing medians are never imputed. Monthly differences are annualized over twelve months and exclude fares, utilities, and moving costs.
- Line sequences follow the [STM network](https://www.stm.info/horaires-et-trajets/metro). The diagram is original, schematic and independent of the STM. Stop counts minimize métro hops and then transfers. They do not estimate walking distance, service availability or journey time. The REM is outside scope.

## Run and verify

Open index.html directly or serve the directory using a static HTTP server. Run `node test.cjs` with Node 18 or later. The tests compare the routing logic with an independent all-pairs distance calculation and check every sample, search normalization and a savings example.

The map uses local data and a separate stylesheet. The production site uses Google Tag Manager for GA4 measurement without a popup. The footer lets visitors opt out. The tag respects earlier opt-outs and Global Privacy Control. The embedded font is a subset of DM Sans with its SIL Open Font License included in index.html. Links to external sites open only by user action.

## Refresh

Refresh the published snapshot manually from appropriately licensed sources before presenting newer figures. In the DATA constant each station has a name, source-page slug, calculation day and four entries for studio through three bedrooms. Entries contain median, listing count, lower quartile and upper quartile, in that order. Use null for a missing sample. Update the month, date range, coverage, test fixtures and both language versions together. Run the checks, review mobile and desktop, and review both the mobile and desktop previews before merging.

## Publishing

Changes to `map.css`, `index.html` on `main` trigger **Publish to InMotion** in GitHub Actions. Deployment code changes also trigger a check. Review changes on a branch first. A merge is a release. The workflow previews phone and desktop layouts with the shared /brand/ assets, then publishes only the listed files and checks their live bytes over HTTPS. No hosting password is stored in GitHub.

To retry, run the workflow manually on the latest main. To roll back, revert the affected files on main. A direct cPanel change pauses deployment if it conflicts with GitHub. Reconcile both copies first. New filenames require a matching change to the server allowlist, client and workflow. For local checks, run `python3 -I deploy.py check` with Python 3.10+, Node and Chrome available. The deployed page uses the site's shared /brand/ directory.

## 2026-12-27 · Bilingual URLs

English pages use the original root paths. French equivalents use /fr/ with self-canonical URLs and reciprocal language links. Keep both versions in sync. The registered release file list is unchanged. Routing and separately hosted translations are maintained at domain level.

For recovery, compare against fec08db9e702c85f860769a7b7671e452e6f01d8 before reverting the migration commit. Coordinate the domain routing and sitemap rollback with the page restoration. Keep the new destinations available for cached redirects. Verify both direct loads, language switches, local links, metadata and the main interaction over HTTPS.
