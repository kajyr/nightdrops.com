const { loadLogbook } = require("../_lib/logbook");
const { computeStats } = require("../_lib/dive_stats");

module.exports = async function () {
  const logbook = await loadLogbook();
  return computeStats(logbook.dives);
};
