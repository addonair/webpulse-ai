/**
 * Execute a test action on a page element.
 * Returns { status, duration_ms, error }
 */
async function executeAction(page, element) {
  const start = Date.now();

  try {
    const locator = page.locator(element.selector).first();

    // Wait for element to be visible (max 5s)
    await locator.waitFor({ state: 'visible', timeout: 5000 });

    switch (element.action) {
      case 'click':
        await locator.click({ timeout: 5000 });
        break;

      case 'navigate': {
        // For links, click and wait for navigation
        await Promise.all([
          page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {}),
          locator.click({ timeout: 5000 }),
        ]);
        break;
      }

      case 'fill': {
        // Fill with test data based on input type
        const inputType = await locator.getAttribute('type') || 'text';
        const testValue = getTestValue(inputType);
        await locator.fill(testValue, { timeout: 5000 });
        break;
      }

      case 'submit': {
        // Try clicking the submit button inside the form
        const submitBtn = locator.locator('button[type="submit"], input[type="submit"]').first();
        const hasSubmit = await submitBtn.count();
        if (hasSubmit > 0) {
          await submitBtn.click({ timeout: 5000 });
        }
        break;
      }

      case 'assert': {
        const isVisible = await locator.isVisible();
        if (!isVisible) throw new Error('Element not visible');
        break;
      }

      default:
        await locator.click({ timeout: 5000 });
    }

    const duration_ms = Date.now() - start;
    return { status: 'passed', duration_ms, error: null };
  } catch (err) {
    const duration_ms = Date.now() - start;
    return { status: 'failed', duration_ms, error: err.message };
  }
}

function getTestValue(inputType) {
  switch (inputType) {
    case 'email':
      return 'test@webpulse.ai';
    case 'password':
      return 'TestPass123!';
    case 'number':
      return '42';
    case 'tel':
      return '+1234567890';
    case 'url':
      return 'https://example.com';
    case 'search':
      return 'test search';
    default:
      return 'WebPulse Test';
  }
}

module.exports = { executeAction };
