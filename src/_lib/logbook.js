const { readFileSync } = require("fs");
const { importer } = require("dive-log-importer");

const divesExportFile = "./content/dives/all.xml";

/**
 * The importer rounds `dive_time` to whole minutes; the MacDive export keeps
 * the exact duration in seconds. Map dive number -> seconds from the raw XML.
 */
function rawDurations(xml) {
  const map = new Map();
  for (const [, body] of xml.matchAll(/<dive>([\s\S]*?)<\/dive>/g)) {
    const number = body.match(/<diveNumber>\s*([^<]+?)\s*<\/diveNumber>/);
    const duration = body.match(/<duration>\s*([^<]+?)\s*<\/duration>/);
    if (number && duration) map.set(String(number[1]), Number(duration[1]));
  }
  return map;
}

let cached;

/**
 * Reads and imports the logbook export once per build.
 * Both the map locations and the dive-log summary use it.
 */
function loadLogbook() {
  if (!cached) {
    cached = Promise.resolve().then(() => {
      const xml = readFileSync(divesExportFile, "utf-8");
      const logbook = importer(xml) || { dives: [] };
      const seconds = rawDurations(xml);
      for (const d of logbook.dives) {
        const s = seconds.get(String(d.number));
        d.duration_s = Number.isFinite(s) ? s : Number(d.dive_time) * 60;
      }
      return logbook;
    });
  }
  return cached;
}

module.exports = { loadLogbook };
