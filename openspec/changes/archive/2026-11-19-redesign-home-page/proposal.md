# Proposal

## Why

The current home page is a short bio with a plain slate/sky Tailwind look, and the CV, portfolio and most of the dive log never reach visitors. The new "nightdrops" design system and the "sentence that grows" design (reviewed in the Design canvas, 2026-11-19) let both the work profile and the personal profile emerge from one page, in Carlo's own voice, without falling back on a generic portfolio template.

## What Changes

- Replace the home page with a single sentence — "I am a tech leader, a fullstack developer and, in my free time, a scuba diver." — whose underlined phrases expand in place into further paragraphs, some of which contain their own expandable phrases (YOOX, Dimensions, logged every dive, instructor trainer).
- Add a "read it all at once" control that expands (and folds back) every paragraph.
- Show work context inside the reveals: the leadership story (YOOX → Dimensions, Head of Engineering), the developer story, and a Dimensions screenshot.
- Show diving context inside the reveals: totals computed from the dive log at build time (dives, hours underwater, sites, countries, deepest, longest), a dives-per-year bar chart, most-dived places, the dive-site map, and the instructor path (Istruttore M1 2019, M2 2023).
- End the page with one sentence linking LinkedIn, GitHub and Mastodon.
- Apply the nightdrops design system site-wide: white "Day" theme by default, "Night" theme via `prefers-color-scheme: dark`, Newsreader for text, IBM Plex Mono for data, denim/avio accent links with amber hover, hairlines instead of shadows.
- Restyle the existing `/scuba` page with the same tokens (content unchanged).
- **BREAKING (content)**: the three role links no longer navigate to LinkedIn, GitHub and `/scuba`; they expand content in place. Those destinations remain reachable from the page.
- Remove the old portrait photo from the site; no photo is shown until a new one is supplied.

## Capabilities

### New Capabilities
- `site-theme`: the visual system applied to every page — colour tokens for the Day and Night themes and how the theme is chosen, typefaces, link and focus styling, layout measure, contrast guarantees.
- `home-page`: the expandable-sentence home page — its content structure, expand/collapse behaviour, the read-all control, accessibility, and behaviour without JavaScript.
- `dive-log-summary`: figures and series derived from the dive log at build time (totals, records, dives per year, most-dived places) and how invalid log records are excluded.

### Modified Capabilities
<!-- None: the project has no existing specs. -->

## Impact

- `src/index.html`, `src/_includes/layouts/base.html`, `src/_includes/layouts/home.html`, `src/_includes/layouts/map.njk`, `src/scuba.md`.
- `src/css/styles.css` (Tailwind v4 `@theme` tokens, light/dark variables); the unused v3-style `tailwind.config.js` stays untouched.
- `src/js/more.js` replaced by an expand/collapse script supporting nested reveals and the read-all control.
- New `src/_data/dive_stats.js` using `dive-log-importer` (already a dependency) on `content/dives/all.xml`.
- `.eleventy.js`: pass-through copy for `content/images/dimensions-discover.png` (currently not copied to the build).
- `static/images/myself.png` no longer referenced.
- Dependencies: self-hosted Newsreader and IBM Plex Mono font files (via `@fontsource` packages) instead of a third-party font service.
- Design references: the nightdrops design system and the "nightdrops.com redesign" canvas (artboard "v2 — the sentence that grows").
