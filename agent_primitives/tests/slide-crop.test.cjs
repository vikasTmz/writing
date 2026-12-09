const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { slideViewport } = require('../scripts/slide-viewport.cjs');

test('standalone crops use canvas coordinates and determine the displayed aspect ratio', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'slide-crop-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, 'slide.html'), '<section data-canvas="1920x1080"></section>');
  const embed = { src: 'slide.html' };
  assert.deepEqual(slideViewport(embed, root), { src: 'slide.html', width: 1920, height: 1080 });
  assert.deepEqual(slideViewport({ ...embed, width: 900, height: 400 }, root), { src: 'slide.html', width: 900, height: 400 });
  const crop = { x: 20, y: 390, width: 1840, height: 260 };
  assert.deepEqual(slideViewport({ ...embed, width: 900, height: 400, crop }, root), {
    src: 'slide.html?crop=20,390,1840,260', width: 1840, height: 260
  });
  for (const bad of [null, {}, { ...crop, x: -1 }, { ...crop, width: 0 }, { ...crop, y: 1000 }, { ...crop, height: '260' }, { ...crop, width: Infinity }]) {
    assert.throws(() => slideViewport({ ...embed, crop: bad }, root), /crop needs/);
  }
});
