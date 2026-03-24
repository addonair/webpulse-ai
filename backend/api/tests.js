const express = require('express');
const router = express.Router();
const db = require('../db/db');
const { runTests } = require('../tester/runner');

// POST /api/run/:site_id — Trigger a test run
router.post('/run/:site_id', async (req, res) => {
  const siteId = Number(req.params.site_id);
  const site = db.getSiteById.get(siteId);

  if (!site) {
    return res.status(404).json({ error: 'Site not found' });
  }

  try {
    // Get Socket.io instance from app
    const io = req.app.get('io');
    const run = await runTests(siteId, io);
    res.json(run);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/results — Get all results (paginated)
router.get('/results', (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 50, 200);
    const offset = Number(req.query.offset) || 0;
    const results = db.getAllResults.all(limit, offset);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/results/:run_id — Get results for a specific run
router.get('/results/:run_id', (req, res) => {
  try {
    const runId = Number(req.params.run_id);
    const run = db.getRunById.get(runId);
    if (!run) {
      return res.status(404).json({ error: 'Run not found' });
    }
    const results = db.getResultsByRun.all(runId);
    res.json({ run, results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
