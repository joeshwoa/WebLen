/* Validation helpers for Practice levels */

const Validator = {
  /* Query helpers */
  hasTag(doc, tag, countAtLeast = 1) {
    const n = doc.getElementsByTagName(tag).length;
    return { pass: n >= countAtLeast, found: n, expected: `≥ ${countAtLeast} <${tag}>` };
  },
  hasId(doc, id) {
    const el = doc.getElementById(id);
    return { pass: !!el, expected: `element with id="#${id}"` };
  },
  hasClass(doc, cls) {
    const el = doc.querySelector('.' + cls);
    return { pass: !!el, expected: `element with class ".${cls}"` };
  },
  hasText(doc, text) {
    const found = (doc.body.textContent || '').toLowerCase().includes(String(text).toLowerCase());
    return { pass: found, expected: `text contains "${text}"` };
  },
  hasAttributeOn(doc, selector, attr) {
    const el = doc.querySelector(selector);
    const pass = !!el && el.hasAttribute(attr);
    return { pass, expected: `${selector} has attribute ${attr}` };
  },
  linkTo(doc, hrefSubstr) {
    const links = [...doc.querySelectorAll('a[href]')];
    const pass = links.some(a => a.getAttribute('href').includes(hrefSubstr));
    return { pass, expected: `a[href*="${hrefSubstr}"]` };
  },
  imageWithAlt(doc) {
    const imgs = [...doc.querySelectorAll('img')];
    const pass = imgs.some(img => img.hasAttribute('alt'));
    return { pass, expected: 'an <img> with alt attribute' };
  },
  /* CSS check: style computed value (basic) */
  computedIncludes(doc, selector, prop, substr) {
    const el = doc.querySelector(selector);
    if (!el) return { pass: false, expected: `${selector} exists with computed ${prop} containing ${substr}` };
    const val = getComputedStyle(el)[prop] + '';
    return { pass: val.includes(substr), expected: `${selector} computed ${prop} includes ${substr}` };
  }
};
