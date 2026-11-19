const MAX_VALID_DEPTH = 100;
const BAR_MAX_HEIGHT = 100; // percent of the busiest year

const site = d => (d.location && d.location.site ? String(d.location.site).trim() : "");
const seconds = d => Number(d.duration_s ?? Number(d.dive_time) * 60);
const dateOf = d => String(d.date).slice(0, 10);
const yearOf = d => new Date(d.date).getUTCFullYear();
const distinct = values => new Set(values.filter(Boolean)).size;

/**
 * Why a dive cannot be used for records and averages, or null if it can.
 * - depth records: depth > 100 m or no site name
 * - duration figures (hours, longest): zero duration
 */
function depthIssue(d) {
  if (!(Number(d.max_depth) <= MAX_VALID_DEPTH)) return `depth ${d.max_depth} m`;
  if (!site(d)) return "no site";
  return null;
}
function durationIssue(d) {
  if (!(seconds(d) > 0)) return "zero duration";
  return null;
}

/**
 * Derives the dive-log summary from imported dives.
 * Counts (dives, sites, countries, per year, places) include every logged dive;
 * invalid records are excluded from records and averages and reported via `warn`.
 */
function computeStats(dives, { warn = console.warn } = {}) {
  const forDepth = [];
  const forDuration = [];
  for (const d of dives) {
    const issues = [depthIssue(d), durationIssue(d)].filter(Boolean);
    if (issues.length) {
      warn(`[dive_stats] dive #${d.number ?? "?"} on ${dateOf(d)} excluded from records: ${issues.join(", ")}`);
    }
    if (!depthIssue(d)) forDepth.push(d);
    if (!durationIssue(d)) forDuration.push(d);
  }

  const totalSeconds = forDuration.reduce((sum, d) => sum + seconds(d), 0);
  const deepest = forDepth.reduce((a, d) => (!a || Number(d.max_depth) > Number(a.max_depth) ? d : a), null);
  const longest = forDuration.reduce((a, d) => (!a || seconds(d) > seconds(a) ? d : a), null);

  // Dives per year, zero-filled from first to latest year
  const counts = new Map();
  for (const d of dives) counts.set(yearOf(d), (counts.get(yearOf(d)) || 0) + 1);
  const years = [...counts.keys()];
  const perYear = [];
  if (years.length) {
    for (let y = Math.min(...years); y <= Math.max(...years); y++) {
      perYear.push({ year: y, count: counts.get(y) || 0 });
    }
  }
  const peak = perYear.reduce((a, y) => (!a || y.count > a.count ? y : a), null);
  for (const y of perYear) {
    y.height = peak && peak.count ? Math.round((y.count / peak.count) * BAR_MAX_HEIGHT) : 0;
  }

  // Most-dived places; ties keep the order of first appearance in the log
  const placeCounts = new Map();
  for (const d of dives) {
    const p = d.location && d.location.place;
    if (p) placeCounts.set(p, (placeCounts.get(p) || 0) + 1);
  }
  const topPlaces = [...placeCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return {
    totals: {
      dives: dives.length,
      hours: Math.round(totalSeconds / 3600),
      sites: distinct(dives.map(d => site(d) && `${site(d)}|${d.location.place}`)),
      countries: distinct(dives.map(d => d.location && d.location.country)),
    },
    deepest: deepest && {
      depth: Math.round(Number(deepest.max_depth)),
      site: site(deepest),
      place: deepest.location.place,
    },
    longest: longest && { minutes: Math.round(seconds(longest) / 60) },
    perYear,
    peak,
    topPlaces,
  };
}

module.exports = { computeStats };
