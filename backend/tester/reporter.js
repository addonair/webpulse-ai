const db = require('../db/db');

/**
 * Save an array of test results to the database.
 */
function saveResults(runId, results) {
  const insertMany = db.db.transaction((items) => {
    for (const r of items) {
      db.insertResult.run(
        runId,
        r.element.type,
        r.element.selector,
        r.element.action,
        r.status,
        r.duration_ms,
        r.error || null,
        r.screenshot || null
      );
    }
  });

  insertMany(results);
}

module.exports = { saveResults };
