const express = require('express');
const router = express.Router();
const db = require('../db/db');

// POST /api/sites — Register a new site
router.post('/', (req, res) => {
  const { url, name, schedule } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    const siteName = name || new URL(url).hostname;
    const siteSchedule = schedule || '*/15 * * * *';
    const { lastInsertRowid } = db.insertSite.run(url, siteName, siteSchedule);
    const site = db.getSiteById.get(lastInsertRowid);
    res.status(201).json(site);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/sites — List all monitored sites
router.get('/', (req, res) => {
  try {
    const sites = db.getAllSites.all();
    res.json(sites);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/sites/:id — Remove a site
router.delete('/:id', (req, res) => {
  try {
    const site = db.getSiteById.get(req.params.id);
    if (!site) {
      return res.status(404).json({ error: 'Site not found' });
    }
    db.deleteSite.run(req.params.id);
    res.json({ message: 'Site deleted', id: Number(req.params.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
