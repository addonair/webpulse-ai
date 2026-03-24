const { chromium } = require('playwright');
const { executeAction } = require('./actions');
const { saveResults } = require('./reporter');
const { crawlSite } = require('../crawler/crawler');
const db = require('../db/db');

/**
 * Run all tests for a given site.
 * 1. Crawl the site to discover elements
 * 2. Test each element
 * 3. Save results to DB
 * Returns the completed test run record.
 */
async function runTests(siteId, io) {
  const site = db.getSiteById.get(siteId);
  if (!site) throw new Error(`Site ${siteId} not found`);

  // Create a new test run
  const { lastInsertRowid: runId } = db.insertRun.run(siteId);

  // Emit run started
  if (io) io.emit('run:started', { runId, siteId });

  // Step 1: Crawl the site
  const crawlResult = await crawlSite(site.url);
  if (!crawlResult.success) {
    db.updateRun.run(0, 0, 0, 'failed', runId);
    if (io) io.emit('run:finished', { runId, siteId, status: 'failed' });
    return db.getRunById.get(runId);
  }

  const elements = crawlResult.elements;

  // Step 2: Open browser and test each element
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });

  let passed = 0;
  let failed = 0;
  const results = [];

  for (const element of elements) {
    // Open a fresh page for each test to avoid state leakage
    const page = await context.newPage();

    try {
      await page.goto(site.url, { waitUntil: 'networkidle', timeout: 30000 });
    } catch {
      results.push({
        element,
        status: 'failed',
        duration_ms: 0,
        error: 'Failed to load page',
        screenshot: null,
      });
      failed++;
      await page.close();
      continue;
    }

    const result = await executeAction(page, element);

    let screenshotPath = null;
    if (result.status === 'failed') {
      try {
        screenshotPath = `screenshots/${runId}_${element.type}_${Date.now()}.png`;
        await page.screenshot({
          path: `${__dirname}/../${screenshotPath}`,
          fullPage: false,
        });
      } catch {
        // Screenshot failed, continue
      }
      failed++;
    } else {
      passed++;
    }

    results.push({
      element,
      status: result.status,
      duration_ms: result.duration_ms,
      error: result.error,
      screenshot: screenshotPath,
    });

    // Emit per-result progress
    if (io) {
      io.emit('result:new', {
        runId,
        siteId,
        element_type: element.type,
        selector: element.selector,
        action: element.action,
        status: result.status,
        duration_ms: result.duration_ms,
        error: result.error,
      });
    }

    await page.close();
  }

  await browser.close();

  // Step 3: Save all results to DB
  saveResults(runId, results);

  // Update the test run
  const total = passed + failed;
  const overallStatus = failed === 0 ? 'passed' : 'failed';
  db.updateRun.run(total, passed, failed, overallStatus, runId);

  // Emit run finished
  if (io) {
    io.emit('run:finished', {
      runId,
      siteId,
      status: overallStatus,
      total,
      passed,
      failed,
    });
  }

  return db.getRunById.get(runId);
}

module.exports = { runTests };
