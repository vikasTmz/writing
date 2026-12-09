const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { parse, contrast, mapColor, palettes } = require('../slides/theme.js');
const { monochromeSVG, markMonochromeImages } = require('../scripts/slide-theme.cjs');

test('neutral foregrounds stay legible on light and dark backgrounds', () => {
  for (const palette of Object.values(palettes)) {
    for (const color of ['#faf9f5', '#c4c3bb', 'rgb(184, 188, 182)']) {
      const mapped = parse(mapColor(color, 'text', true, palette));
      assert.ok(contrast(mapped, parse(palette.background)) >= 4.49);
    }
  }
  assert.equal(mapColor('none', 'fill', true, palettes.light), null);
  assert.equal(mapColor('rgba(0, 0, 0, 0)', 'background', true, palettes.light), null);
  assert.equal(mapColor('#ffffff80', 'stroke', true, palettes.light), 'rgba(37, 37, 35, 0.5019607843137255)');
  assert.equal(mapColor('#111111', 'text', false, palettes.light), 'rgba(37, 37, 35, 1)');
});

test('diagram accents retain their color and pastel text gains contrast', () => {
  for (const color of ['#79c7c3', '#e59cab', '#b69ad7']) {
    assert.equal(mapColor(color, 'fill', true, palettes.light), null);
    assert.equal(mapColor(color, 'stroke', true, palettes.dark), null);
    assert.ok(contrast(parse(mapColor(color, 'text', true, palettes.light)), parse(palettes.light.background)) >= 4.49);
  }
});

test('only confirmed monochrome SVG artwork is marked for adaptation', () => {
  assert.equal(monochromeSVG('<svg><path style="fill:#faf9f5;stroke:none" d="M0 0"/></svg>'), true);
  assert.equal(monochromeSVG('<svg><path fill="red"/></svg>'), false);
  assert.equal(monochromeSVG('<svg><path fill="#000"/><path fill="#fff"/></svg>'), false);
  assert.equal(monochromeSVG('<svg><image href="photo.png"/></svg>'), false);
  assert.equal(monochromeSVG('<svg><linearGradient id="a"/></svg>'), false);
  assert.equal(markMonochromeImages('<img src="photo.png"><video src="clip.webm"></video>', '/tmp'), '<img src="photo.png"><video src="clip.webm"></video>');
});

function bridge() {
  const events = {}, listeners = {}, messages = [], otherMessages = [];
  const viewer = { dataset: {} };
  const frames = [{ dataset: {}, closest: () => viewer, contentWindow: { postMessage: message => messages.push(message) } }];
  const button = { setAttribute() {}, addEventListener: (name, fn) => { listeners[name] = fn; } };
  const root = { dataset: { defaultTheme: 'light' } };
  const document = { documentElement: root, querySelectorAll: () => frames, querySelector: () => button, addEventListener: (name, fn) => { events['doc:' + name] = fn; } };
  const context = { document, window: { addEventListener: (name, fn) => { events[name] = fn; } }, location: { protocol: 'file:', origin: 'null' },
    localStorage: { getItem() {}, setItem() {} }, matchMedia: () => ({ matches: false, addEventListener() {} }),
    getComputedStyle: () => ({ getPropertyValue: () => '' }) };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../assets/theme.js'), 'utf8'), context);
  return { events, listeners, messages, frames, otherMessages, root, api: context.window.articleSlideTheme, viewer };
}
test('the page sends current themes on load, toggle, and requests from known viewers only', () => {
  const env = bridge();
  env.events['doc:DOMContentLoaded']();
  assert.equal(env.messages.at(-1).theme, 'light');
  env.listeners.click();
  assert.equal(env.messages.at(-1).theme, 'dark');
  const before = env.messages.length;
  env.events.message({ source: {}, data: { source: 'article-slide-theme', type: 'request-theme' } });
  assert.equal(env.messages.length, before);
  env.events.message({ source: env.frames[0].contentWindow, data: { source: 'article-slide-theme', type: 'request-theme' } });
  assert.equal(env.messages.at(-1).theme, 'dark');
  env.events['doc:load']({ target: { matches: () => true, contentWindow: env.frames[0].contentWindow } });
  assert.equal(env.messages.length, before + 2);
});

test('fixed viewer themes ignore page toggles and never receive the opposite page palette', () => {
  const env = bridge();
  env.events['doc:DOMContentLoaded']();
  env.api.setTheme(env.frames[0], 'dark');
  assert.equal(env.root.dataset.theme, 'light');
  assert.equal(env.messages.at(-1).theme, 'dark');
  assert.equal(Object.keys(env.messages.at(-1).palette).length, 0);
  assert.equal(env.viewer.dataset.slideTheme, 'dark');
  env.listeners.click();
  env.listeners.click();
  assert.equal(env.messages.at(-1).theme, 'dark');
  env.api.setTheme(env.frames[0], 'light');
  env.listeners.click();
  assert.equal(env.root.dataset.theme, 'dark');
  assert.equal(env.messages.at(-1).theme, 'light');
  env.api.setTheme(env.frames[0], 'website');
  assert.equal(env.messages.at(-1).theme, 'dark');
  assert.equal(env.viewer.dataset.slideTheme, 'website');
});
