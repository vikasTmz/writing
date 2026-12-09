const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { slideMenus, renderMenu, slideTheme } = require('../scripts/slide-menus.cjs');
const escape = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'slide-menu-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'deck'));
  const parse = slides => slideMenus({ embeds: { examples: { type:'slide-menu', title:'Examples', deck:'deck', slides } } }, root)[0];
  return { root, parse };
}
test('shared lower slides export once and get independent canvas dimensions and accessible controls', t => {
  const {root,parse} = fixture(t);
  const menu = parse([{label:'Tail',slide:1,secondarySlide:2},{label:'Head',slide:3,secondarySlide:2}]);
  assert.equal(menu.exports.length, 3);
  fs.mkdirSync(path.join(root,'slides'));
  for (const slide of menu.exports) fs.writeFileSync(path.join(root,slide.src), `<section data-slide-id="test" data-canvas="${slide.number===2?'800x600':'1920x1080'}"></section>`);
  const html = renderMenu(menu,root,escape,'viewer');
  assert.match(html,/aria-controls="viewer viewer-secondary"/);
  assert.match(html,/data-secondary-ratio="800\/600"/);
  assert.match(html,/id="viewer-secondary"[^>]*hidden/);
  assert.match(html,/<noscript>[\s\S]*examples-2-secondary.html/);
  assert.doesNotMatch(html,/<iframe id="[^"]+"[^>]*\ssrc=/);
});

test('themes inherit predictably, allow per-viewer overrides, and reject invalid settings', t => {
  const { root, parse } = fixture(t);
  assert.equal(slideTheme(undefined), 'website');
  for (const value of [null, false, 'system', 'Dark', 'original']) assert.throws(() => slideTheme(value), /website, dark, or light/);
  const menu = slideMenus({ embeds: { examples: { type: 'slide-menu', title: 'Examples', deck: 'deck', theme: 'dark', slides: [
    { label: 'Tail', slide: 1, secondarySlide: 2 },
    { label: 'Head', slide: 3, theme: 'light', secondarySlide: 2, secondaryTheme: 'website' }
  ] } } }, root)[0];
  assert.equal(menu.slides[0].theme, 'dark');
  assert.equal(menu.slides[0].secondary.theme, 'dark');
  assert.equal(menu.slides[1].theme, 'light');
  assert.equal(menu.slides[1].secondary.theme, 'website');
  assert.equal(menu.exports.length, 3, 'A shared slide can have different themes without duplicate exports');
  fs.mkdirSync(path.join(root, 'slides'));
  for (const slide of menu.exports) fs.writeFileSync(path.join(root, slide.src), '<section data-canvas="1920x1080"></section>');
  const html = renderMenu(menu, root, escape, 'viewer');
  assert.match(html, /data-slide-theme="dark" data-secondary-src=[^>]+data-secondary-theme="dark"/);
  assert.match(html, /data-slide-theme="light" data-secondary-src=[^>]+data-secondary-theme="website"/);
  assert.throws(() => parse([{ label: 'Tail', slide: 1, theme: false }]), /theme must/);
  assert.throws(() => parse([{ label: 'Tail', slide: 1, secondaryTheme: 'dark' }]), /requires secondarySlide/);
  assert.throws(() => parse([{ label: 'Tail', slide: 1, secondarySlide: 2, secondaryTheme: 'system' }]), /secondaryTheme must/);
});
test('single-slide configurations stay valid and repeated primary slides can have different pairs', t => {
  const {parse} = fixture(t);
  assert.equal(parse([{label:'Tail',slide:1}]).slides[0].secondary,null);
  const menu = parse([{label:'A',slide:1,secondarySlide:2},{label:'B',slide:1,secondarySlide:3}]);
  assert.equal(menu.exports.length,3);
  assert.throws(()=>parse([{label:'A',slide:1},{label:'B',slide:1,syncVideos:true}]),/conflicting syncVideos/);
});
test('invalid pairings fail early and lower synchronization is independent of upper synchronization', t => {
  const {parse} = fixture(t);
  for (const value of [0,-1,1.5,'2',{},true]) assert.throws(()=>parse([{label:'Tail',slide:1,secondarySlide:value}]),/secondarySlide/);
  assert.throws(()=>parse([{label:'Tail',slide:1,secondarySlide:2,secondarySyncVideos:'yes'}]),/secondarySyncVideos/);
  assert.throws(()=>parse([{label:'Tail',slide:1,secondarySyncVideos:true}]),/requires secondarySlide/);
  const menu=parse([{label:'Tail',slide:1,syncVideos:true,secondarySlide:2}]);
  assert.equal(menu.slides[0].syncVideos,true);
  assert.equal(menu.slides[0].secondary.syncVideos,false);
});
