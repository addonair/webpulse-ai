/**
 * Clean and deduplicate crawled elements.
 * Returns a normalized array of interactive element descriptors.
 */
function parseElements(rawElements) {
  const seen = new Set();
  const elements = [];

  for (const el of rawElements) {
    // Skip duplicates by selector
    if (seen.has(el.selector)) continue;
    seen.add(el.selector);

    // Determine the best test action for this element type
    let action;
    switch (el.type) {
      case 'button':
        action = 'click';
        break;
      case 'link':
        action = 'navigate';
        break;
      case 'form':
        action = 'submit';
        break;
      case 'input':
        action = 'fill';
        break;
      default:
        action = 'click';
    }

    elements.push({
      type: el.type,
      selector: el.selector,
      tag: el.tag,
      text: el.text || '',
      action,
    });
  }

  return elements;
}

module.exports = { parseElements };
