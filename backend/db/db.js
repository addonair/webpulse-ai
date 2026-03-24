const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'webpulse.db');
const db = new Database(DB_PATH);

// Enable WAL mode and foreign keys
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize schema
const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
db.exec(schema);

// --- Sites ---
const insertSite = db.prepare(
  'INSERT INTO sites (url, name, schedule) VALUES (?, ?, ?)'
);

const getAllSites = db.prepare('SELECT * FROM sites ORDER BY created_at DESC');

const getSiteById = db.prepare('SELECT * FROM sites WHERE id = ?');

const deleteSite = db.prepare('DELETE FROM sites WHERE id = ?');

const updateSiteActive = db.prepare(
  'UPDATE sites SET active = ? WHERE id = ?'
);

// --- Test Runs ---
const insertRun = db.prepare(
  'INSERT INTO test_runs (site_id) VALUES (?)'
);

const updateRun = db.prepare(
  `UPDATE test_runs SET finished_at = datetime('now'), total = ?, passed = ?, failed = ?, status = ? WHERE id = ?`
);

const getRunById = db.prepare('SELECT * FROM test_runs WHERE id = ?');

const getRunsBySite = db.prepare(
  'SELECT * FROM test_runs WHERE site_id = ? ORDER BY started_at DESC'
);

const getLatestRun = db.prepare(
  'SELECT * FROM test_runs WHERE site_id = ? ORDER BY started_at DESC LIMIT 1'
);

// --- Results ---
const insertResult = db.prepare(
  `INSERT INTO results (run_id, element_type, selector, action, status, duration_ms, error, screenshot)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
);

const getResultsByRun = db.prepare(
  'SELECT * FROM results WHERE run_id = ? ORDER BY id'
);

const getAllResults = db.prepare(
  'SELECT r.*, tr.site_id FROM results r JOIN test_runs tr ON r.run_id = tr.id ORDER BY r.id DESC LIMIT ? OFFSET ?'
);

const getResultById = db.prepare('SELECT * FROM results WHERE id = ?');

const updateResultAI = db.prepare(
  'UPDATE results SET ai_analysis = ? WHERE id = ?'
);

// --- Alerts ---
const insertAlert = db.prepare(
  'INSERT INTO alerts (site_id, result_id, message) VALUES (?, ?, ?)'
);

const getUnresolvedAlerts = db.prepare(
  'SELECT * FROM alerts WHERE resolved = 0 ORDER BY sent_at DESC'
);

const resolveAlert = db.prepare(
  'UPDATE alerts SET resolved = 1 WHERE id = ?'
);

module.exports = {
  db,
  // Sites
  insertSite,
  getAllSites,
  getSiteById,
  deleteSite,
  updateSiteActive,
  // Test Runs
  insertRun,
  updateRun,
  getRunById,
  getRunsBySite,
  getLatestRun,
  // Results
  insertResult,
  getResultsByRun,
  getAllResults,
  getResultById,
  updateResultAI,
  // Alerts
  insertAlert,
  getUnresolvedAlerts,
  resolveAlert,
};
