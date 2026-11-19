const { test } = require("node:test");
const assert = require("node:assert/strict");
const { computeStats } = require("../src/_lib/dive_stats");

const dive = (number, date, max_depth, minutes, site, place, country = "Italy") => ({
  number,
  date: `${date}T10:00:00Z`,
  max_depth,
  dive_time: minutes,
  duration_s: minutes * 60,
  location: { site, place, country },
});

const fixture = [
  dive(1, "2010-06-01", 20, 40, "Secca A", "Argentario"),
  dive(2, "2010-07-01", 30, 50, "Secca B", "Gallinara"),
  dive(3, "2013-05-01", 200, 25, null, null), // corrupt depth, no site
  dive(4, "2013-08-01", 45, 0, "Scaletta", "Villefranche", "France"), // zero duration
  dive(5, "2013-09-01", 25, 61.5, "Secca A", "Argentario"),
  dive(6, "2013-09-02", 18, 30, "Secca C", "Gallinara"),
];

function run(dives = fixture) {
  const warnings = [];
  const stats = computeStats(dives, { warn: m => warnings.push(m) });
  return { stats, warnings };
}

test("totals count every logged dive", () => {
  const { stats } = run();
  assert.deepEqual(stats.totals, { dives: 6, hours: 3, sites: 4, countries: 2 });
});

test("hours exclude zero-duration dives and round to whole hours", () => {
  const { stats } = run();
  // 40 + 50 + 25 + 61.5 + 30 = 206.5 min (dive 3 counts for duration, dive 4 is 0)
  assert.equal(stats.totals.hours, Math.round(206.5 / 60));
});

test("deepest ignores depths above 100 m and dives without a site", () => {
  const { stats } = run();
  assert.deepEqual(stats.deepest, { depth: 45, site: "Scaletta", place: "Villefranche" });
});

test("longest ignores zero-duration dives and rounds to minutes", () => {
  const { stats } = run();
  assert.deepEqual(stats.longest, { minutes: 62 });
});

test("excluded dives are reported by date without throwing", () => {
  const { warnings } = run();
  assert.equal(warnings.length, 2);
  assert.match(warnings[0], /2013-05-01.*depth 200 m/);
  assert.match(warnings[1], /2013-08-01.*zero duration/);
});

test("dives per year are zero-filled and chronological", () => {
  const { stats } = run();
  assert.deepEqual(
    stats.perYear.map(y => [y.year, y.count]),
    [[2010, 2], [2011, 0], [2012, 0], [2013, 4]],
  );
  assert.deepEqual(stats.perYear.map(y => y.height), [50, 0, 0, 100]);
  assert.deepEqual(stats.peak, { year: 2013, count: 4, height: 100 });
});

test("top places are ordered by count, ties keep log order", () => {
  const { stats } = run();
  assert.deepEqual(stats.topPlaces, [
    { name: "Argentario", count: 2 },
    { name: "Gallinara", count: 2 },
    { name: "Villefranche", count: 1 },
  ]);
});

test("adding a dive increases the total by one", () => {
  const more = [...fixture, dive(7, "2014-01-01", 10, 20, "Secca D", "Elba")];
  assert.equal(run(more).stats.totals.dives, run().stats.totals.dives + 1);
});

test("empty logbook does not throw", () => {
  const { stats } = run([]);
  assert.equal(stats.totals.dives, 0);
  assert.equal(stats.deepest, null);
  assert.deepEqual(stats.perYear, []);
});
