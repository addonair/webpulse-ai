const { chromium } = require('playwright');
const { parseElements } = require('./parser');

/**
 * Crawl a URL and discover all interactive elements.
 * Returns an array of { type, selector, tag, text } objects.
 */
async function crawlSite(url) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    viewport: { width: 1280, height: 720 },
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    // Wait a bit for any JS-rendered content
    await page.waitForTimeout(1000);

    const rawElements = await page.evaluate(() => {
      const els = [];

      // Buttons
      document.querySelectorAll('button, [role="button"], input[type="button"], input[type="submit"]').forEach((el) => {
        const selector = buildSelector(el);
        if (selector) {
          els.push({
            type: 'button',
            selector,
            tag: el.tagName.toLowerCase(),
            text: (el.textContent || el.value || '').trim().slice(0, 100),
          });
        }
      });

      // Links
      document.querySelectorAll('a[href]').forEach((el) => {
        const selector = buildSelector(el);
        if (selector) {
          els.push({
            type: 'link',
            selector,
            tag: 'a',
            text: (el.textContent || '').trim().slice(0, 100),
            href: el.getAttribute('href'),
          });
        }
      });

      // Forms
      document.querySelectorAll('form').forEach((el) => {
        const selector = buildSelector(el);
        if (selector) {
          els.push({
            type: 'form',
            selector,
            tag: 'form',
            text: '',
            action: el.getAttribute('action') || '',
          });
        }
      });

      // Input fields (standalone, not in forms already captured)
      document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]), textarea, select').forEach((el) => {
        const selector = buildSelector(el);
        if (selector) {
          els.push({
            type: 'input',
            selector,
            tag: el.tagName.toLowerCase(),
            text: el.getAttribute('placeholder') || el.getAttribute('name') || '',
          });
        }
      });

      function buildSelector(el) {
        if (el.id) return `#${CSS.escape(el.id)}`;
        if (el.getAttribute('data-testid'))
          return `[data-testid="${el.getAttribute('data-testid')}"]`;
        if (el.getAttribute('name'))
          return `${el.tagName.toLowerCase()}[name="${el.getAttribute('name')}"]`;
        // Fallback: build a path-based selector
        const path = [];
        let current = el;
        while (current && current !== document.body) {
          let seg = current.tagName.toLowerCase();
          if (current.id) {
            seg = `#${CSS.escape(current.id)}`;
            path.unshift(seg);
            break;
          }
          const parent = current.parentElement;
          if (parent) {
            const siblings = Array.from(parent.children).filter(
              (c) => c.tagName === current.tagName
            );
            if (siblings.length > 1) {
              const idx = siblings.indexOf(current) + 1;
              seg += `:nth-of-type(${idx})`;
            }
          }
          path.unshift(seg);
          current = current.parentElement;
        }
        return path.join(' > ') || null;
      }

      return els;
    });

    const elements = parseElements(rawElements);
    return { success: true, url, elements, count: elements.length };
  } catch (err) {
    return { success: false, url, elements: [], count: 0, error: err.message };
  } finally {
    await browser.close();
  }
}

module.exports = { crawlSite };
