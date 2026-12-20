// Puzzles are prepared up to six days ahead. Allow ample time for missed runs.
function retainedDays(days, now = new Date()) {
  const cutoff = new Date(now.getTime() - 140 * 86400000).toISOString().slice(0, 10);
  return days.filter(day => day.date >= cutoff);
}

module.exports = { retainedDays };
