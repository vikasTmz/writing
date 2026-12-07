const test = require('node:test');
const assert = require('node:assert/strict');
const render = require('../scripts/math.cjs');

test('math retains calligraphic and number-set notation with native STIX rendering', () => {
  const html = render(String.raw`\mathcal C(\Gamma)\in\mathcal B_{\mathrm{valid}}\subseteq\mathbb R`, true);
  for (const symbol of ['𝒞', 'ℬ', 'ℝ']) assert.ok(html.includes(symbol));
  assert.match(html, /display="block"/);
  assert.match(html, /<annotation encoding="application\/x-tex">/);
  assert.doesNotMatch(html, /mathvariant="(?:script|double-struck)"/);
  assert.doesNotMatch(html, /katex-html/);
});

test('bold vectors, fractions, subscripts, and inline math retain their meaning', () => {
  const html = render(String.raw`\mathbf{x}_i + \frac{a}{b}`, false);
  assert.ok(html.includes('𝐱'));
  assert.match(html, /<mfrac>/);
  assert.match(html, /<msub>/);
  assert.doesNotMatch(html, /display="block"/);
  assert.throws(() => render(String.raw`\notarealcommand`, false));
});
