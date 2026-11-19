# Tasks

## 1. Setup

- [x] 1.1 Install `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-mono` as devDependencies and verify `npm ci && npm run build` still succeeds
- [x] 1.2 Add pass-through copies in `.eleventy.js` for the Newsreader variable `.woff2`, IBM Plex Mono 400/500 `.woff2` (to `/fonts/`) and `content/images/dimensions-discover.png` (to `/images/`), and verify the files exist under `public/` after a build
- [x] 1.3 Add an `npm test` script running `node --test` and verify it runs (zero tests is fine at this point)

## 2. Site theme

- [x] 2.1 Rewrite `src/css/styles.css`: `@theme` with the Day tokens and font families, `@media (prefers-color-scheme: dark)` override with the Night tokens, `@font-face` rules (`font-display: swap`), and base styles (body 19/30 serif, link underline in avio with lamp hover, 2px avio focus outline); verify the built CSS contains both colour sets
- [x] 2.2 Update `src/_includes/layouts/base.html`: `<html class="no-js">` with an inline script swapping to `js`, preload of the Newsreader `.woff2`, body classes `bg-surface text-ink font-serif`, a centred 760px column; keep the skip link and all SEO/JSON-LD tags; verify the home page source still contains canonical, OG, Twitter and JSON-LD tags
- [x] 2.3 Restyle `src/scuba.md` and `src/_includes/layouts/map.njk` with the new tokens (no content change) and verify `/scuba` renders its map and highlights in both themes (toggle the OS colour scheme)
- [x] 2.4 Check contrast for text, links and hairlines on `/` and `/scuba` in both themes with a browser contrast checker and verify every pair meets the `site-theme` contrast requirement
- [x] 2.5 Update `README.md` with a short "Design" note linking to the nightdrops design system and stating the light-default / dark-follows-system rule; verify the link opens

## 3. Dive-log summary data

- [x] 3.1 Log one imported dive object from `dive-log-importer` and confirm whether `max_depth`, `dive_time`, `date` and `location` are present; if not, switch the plan to reading `maxDepth`/`duration` from the raw XML and note it in design.md
- [x] 3.2 Create `src/_data/_lib/logbook.js` that reads and imports `content/dives/all.xml` once (memoised) and refactor `src/_data/dives_locations.js` to use it; verify `/api/dives.json` is byte-identical to the current build output
- [x] 3.3 Create `src/_data/dive_stats.js` producing totals, records, dives per year (zero-filled), top three places and bar heights, with the validity filter and a `console.warn` per excluded dive; verify the build log names the 2018-05-22 200 m dive as excluded
- [x] 3.4 Add `test/dive_stats.test.js` with a small fixture logbook covering an invalid depth, a zero-duration dive, a year gap and a place tie, and verify `npm test` passes
- [x] 3.5 Verify against the real export that the summary reads 274 dives, 205 h, 102 sites, 6 countries, 63 m at Scaletta (Villefranche-sur-Mer), 89 min, and Argentario 40 / Santo Stefano al Mare 37 / Isola Gallinara 32

## 4. Home page content

- [x] 4.1 Rewrite `src/index.html`: "Hi! I am Carlo." heading, the opening sentence with `data-reveal` spans for tech leader / fullstack developer / scuba diver, and the read-all control (hidden by default); remove the photo and the old `data-show` links; verify the page builds and shows the sentence
- [x] 4.2 Add the leadership block with nested YOOX and Dimensions blocks (screenshot with `width`/`height`, `loading="lazy"` and descriptive alt text) and the developer block with the GitHub link; verify the copy matches the "v2 — the sentence that grows" artboard
- [x] 4.3 Add the diving block with nested log block (figures from `dive_stats`, per-year bars with `role="img"` and `aria-label`, most-dived places, map container with a no-JS fallback linking to `/scuba`) and trainer block (teaching paragraph, M1 2019 / M2 2023 line); verify no figure is hard-coded by grepping the template for "274"
- [x] 4.4 Add the closing links sentence and update `seo_description` to "tech leader"; verify the three URLs and the meta description in the built HTML
- [x] 4.5 Load the page with JavaScript disabled and verify every block is visible in reading order and the read-all control is absent

## 5. Reveal behaviour

- [x] 5.1 Write `src/js/reveal.js`: upgrade spans to buttons with `aria-expanded`/`aria-controls`, toggle blocks, close and reset nested blocks when a parent closes, apply the open-state highlight; verify opening and closing "tech leader" with "Dimensions" open behaves as the `home-page` spec scenarios describe
- [x] 5.2 Implement the read-all control ("or read it all at once" ↔ "fold it back"); verify both scenarios in the spec
- [ ] 5.3 Add the 150 ms opacity fade disabled under `prefers-reduced-motion`; verify with the OS reduced-motion setting on and off
- [x] 5.4 Point `home.html` at `reveal.js`, delete `src/js/more.js` and its references; verify the build output has no `more.js`
- [ ] 5.5 Keyboard pass: Tab through all phrases and the read-all control, operate each with Enter and Space, and verify a screen reader (VoiceOver) announces expanded/collapsed

## 6. Map on the home page

- [x] 6.1 Refactor `src/js/map.js` so it can initialise on demand: inject Leaflet CSS/JS with the existing SRI hashes, build the map in the given container, call `invalidateSize()`, use avio `circleMarker`s with the existing accessible labels; verify `/scuba` still works with eager init
- [x] 6.2 Have `reveal.js` trigger map init the first time the log block becomes visible (single open or read-all); verify the map shows tiles (not grey) on first open and Leaflet is not requested before that in the network panel

## 7. Integration checks

- [x] 7.1 With everything expanded at 320px and 360px widths, verify there is no horizontal scrolling and the screenshot, chart and map fit the column
- [ ] 7.2 Run Lighthouse on `/` (mobile) and verify Accessibility ≥ 95 and CLS < 0.1 with all blocks closed and after read-all
- [ ] 7.3 Verify `static/images/myself.png` is no longer referenced anywhere in `src/`, then push the branch and verify the GitHub Actions build passes

## Workflow follow-up

- Review the deployed preview against the "nightdrops.com redesign" canvas.
- Archive the change with `openspec archive redesign-home-page` once merged and verified.
