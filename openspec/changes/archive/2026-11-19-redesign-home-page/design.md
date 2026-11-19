# Design

## Context

The site is Eleventy 3 + Tailwind v4 CLI (`@import "tailwindcss"` in `src/css/styles.css`; the v3-style `tailwind.config.js` is not read by the v4 CLI). Pages are Nunjucks/HTML under `src/`, layouts in `src/_includes/layouts/`. The current home page already uses a reveal pattern (`src/js/more.js`, `data-show` on links) and `/scuba` uses Leaflet 1.9.4 from unpkg with markers from `/api/dives.json`, built by `src/_data/dives_locations.js` via `dive-log-importer` on `content/dives/all.xml` (~24 MB MacDive export). Only `static/images`, `static/responses` and `src/js` are passed through; `content/images` is not. Motivation: see proposal.md — Why. Requirements: see `specs/`.

## Goals / Non-Goals

**Goals:**
- One progressive-enhancement reveal mechanism that handles nesting and "read all", with no framework.
- Theme tokens defined once in CSS and used through Tailwind utilities.
- Parse the 24 MB logbook once per build and derive both map locations and the summary from it.

**Non-Goals:**
- Rendering the full CV from `cv.json` or the portfolio YAML files.
- A manual light/dark toggle (the system setting decides).
- Restyling OpenStreetMap tiles for the Night theme.
- Changing `/scuba` content or URL.

## Decisions

**1. Reveal markup: phrases are spans upgraded to buttons; blocks are visible by default.**
Server-rendered HTML contains each phrase as `<span data-reveal="id">` and each block as `<div id="id" data-reveal-block>`, nested blocks inside their parent block. A tiny inline script in `<head>` swaps `no-js` for `js` on `<html>`; CSS hides closed blocks only under `.js`. `reveal.js` then replaces each span with `<button type="button" aria-expanded="false" aria-controls="id">` carrying the same text, and un-hides the read-all control.
*Why:* satisfies "works without JavaScript" with no dead controls and no flash of hidden content. *Alternatives:* `<details>/<summary>` (cannot sit mid-sentence; summary must be the first child), always-buttons (inert controls without JS).

**1b. The sentence grows inline (revised after review).**
Blocks sit directly after their phrase inside one sentence container, with no whitespace between phrase, block and the following punctuation. Text blocks are inline (`<span>`, or `<div class="inline">` when they contain media); media blocks (`.reveal-media`) are block-level and split the sentence, which continues below. The base sentence's own `,`/`.` are wrapped in `.reveal-sep`, hidden when the preceding block is open (`.is-open + .reveal-sep`) and always hidden without JS (everything is open), so the inserted text carries the punctuation instead: each insert starts with a full stop, keeps the original wording as full sentences, and ends with a short connector ("I am also", "And, in my free time, I am") that leads back into the base sentence. No dashes as separators (user rule). The growing sentence is set at 22–28px rather than the 40px hero size so it stays readable as it grows. *Why:* blocks stacked below the sentence broke the reading flow; inline growth keeps the context.

**2. Nesting by DOM containment.**
Closing a block hides everything inside it and resets nested buttons to `aria-expanded="false"`, so reopening a parent shows it collapsed. "Read all" walks every block. *Alternative:* a `data-parent` graph — more bookkeeping for the same result.

**3. No height animation.**
Blocks appear with a 150 ms opacity fade, disabled under `prefers-reduced-motion`. *Why:* the old `max-height` transition needed a CLS fix (commit 0f6f665); opacity-only avoids layout thrash.

**4. Tokens as Tailwind v4 theme variables with a dark override.**
`@theme` declares the Day values (`--color-surface`, `--color-ink`, `--color-avio`, …, `--font-serif`, `--font-mono`); `@media (prefers-color-scheme: dark) { :root { … } }` overrides the same variables with Night values, exactly as in the design system README. Components use `bg-surface`, `text-ink`, `decoration-avio`. *Alternative:* Tailwind `dark:` variants on every element — duplicates every colour decision in markup.

**5. Self-hosted fonts.**
Install `@fontsource-variable/newsreader` and `@fontsource/ibm-plex-mono` (400, 500), pass the needed `.woff2` files through to `/fonts/`, declare `@font-face` with `font-display: swap`, and preload the Newsreader file. *Why:* no third-party request (EU/GDPR exposure of embedding Google Fonts), one fewer origin, works offline in dev. *Alternative:* Google Fonts `<link>` (used in the canvas mock-ups only).

**6. One logbook parse, two data files.**
Move the parse into `src/_lib/logbook.js`, which reads and imports `all.xml` once and memoises the promise. `dives_locations.js` and a new `dive_stats.js` both consume it; the pure computation lives in `src/_lib/dive_stats.js` so it can be unit-tested. (`src/_lib/`, not `src/_data/_lib/`: Eleventy loads every file under `_data`, subfolders included, as global data.) Fields used: `date`, `max_depth`, `location.{site,place,country,lat,lng}` from the importer (verified present); durations come from the raw `<duration>` (seconds) in the XML, because the importer rounds `dive_time` to whole minutes and the rounding shifts totals (204 h vs 205 h, 88 vs 89 min). Validity per spec: depth records need depth ≤ 100 m and a site; duration figures need duration > 0; counts include every dive. Excluded dives are logged via `console.warn`. *Alternative:* parse in each data file — doubles the most expensive step of the build.

**7. Chart in plain HTML/CSS.**
Dives per year render as a flex row of bars with heights computed in the data file (percent of the max year), wrapped in `role="img"` with an `aria-label` summarising range and peak; each bar has a `title`. *Alternative:* a chart library — unnecessary weight for 27 bars.

**8. Map loaded lazily on the home page.**
The home layout does not load Leaflet up front. The first time "logged every dive" opens (or "read all" runs, or JS starts with blocks visible), `reveal.js` dispatches an event that `map.js` handles by injecting Leaflet CSS/JS (same unpkg URLs and SRI hashes as today), creating the map in the now-visible container, and calling `invalidateSize()`. Markers become avio `circleMarker`s with the existing accessible labels. Without JS the container shows a short text fallback linking to `/scuba`. `/scuba` keeps eager loading. *Why:* Leaflet sized inside a hidden element renders grey tiles; lazy loading also keeps the first view light.

**9. Content written in the template.**
Copy lives directly in `src/index.html` (Nunjucks), not in `cv.json`, because it is Carlo's prose rather than structured CV data. Figures come from `dive_stats`.

## Risks / Trade-offs

- [`dive-log-importer` output may not expose `max_depth`/`dive_time` after its schema parse] → checked (task 3.1): all fields are present; only durations are read from the raw XML for precision.
- [`src/api/dives.json` and `src/robots.txt` were not Eleventy templates, so `/api/dives.json` (used by the `/scuba` map) and `/robots.txt` were never built] → renamed to `.njk` with permalinks.
- [Hidden-by-default content and SEO] → content is in the server-rendered HTML and fully visible without JS; crawlers that run JS still see it in the DOM.
- [Breaking change: role phrases no longer link out] → LinkedIn and GitHub stay in the closing sentence; `/scuba` is linked from the map fallback and the diving block.
- [24 MB XML parse slows builds] → single memoised parse (Decision 6); no regression versus today.
- [OSM tiles look bright in the Night theme] → accepted for now (non-goal).

## Migration Plan

Ship as one branch/PR; CI (`.github/workflows`) runs `npm ci && npm run build`. Deploy the same way the site deploys today. Rollback: revert the merge commit; no data or URL changes to undo.

## Open Questions

- A new portrait photo may be added later; the layout reserves no space for one.
