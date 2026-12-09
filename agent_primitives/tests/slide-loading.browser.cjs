// Run with a local preview server and Playwright installed; see SLIDE_MENUS.md.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.SLIDE_TEST_URL || 'http://127.0.0.1:8000';
const primary = '#slide-frame-geometry-slide';
const state = page => page.locator(`${primary}`).locator('..');
const media = frame => frame.locator('video').evaluateAll(videos => videos.map(v => ({ paused: v.paused, ready: v.readyState, src: v.currentSrc, duration: v.duration, rate: v.playbackRate, controls: v.controls })));
async function settle(page, selector = primary) {
  await page.waitForFunction(selector => document.querySelector(selector).parentElement.dataset.state === 'ready', selector, { timeout: 45000 });
  return (await page.locator(selector).elementHandle()).contentFrame();
}
async function open(browser, options = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 600 }, ...options });
  page.errors = [];
  page.on('pageerror', error => page.errors.push(error.message));
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  return page;
}
(async () => {
  const browser = await chromium.launch({ headless: true, channel: process.env.SLIDE_TEST_BROWSER || 'chrome' });
  try {
    const page = await open(browser);
    assert.equal(await page.locator('iframe.slide-frame[src]').count(), 0, 'Offscreen viewers have no src');
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    let held = false;
    await page.route('**/assets/media/*.webm', async route => {
      if (!held) { held = true; await gate; }
      await route.continue();
    });
    await page.locator(primary).scrollIntoViewIfNeeded();
    await page.waitForFunction(selector => document.querySelector(selector).contentDocument?.querySelectorAll('video').length === 3, primary);
    await page.waitForTimeout(700);
    const waitingFrame = await (await page.locator(primary).elementHandle()).contentFrame();
    assert.equal(await state(page).getAttribute('data-state'), 'loading');
    assert((await media(waitingFrame)).every(v => v.paused), 'All clips wait for the held download');
    assert.equal(await page.locator('#slide-frame-geometry-slide-secondary').getAttribute('src'), null);
    await page.screenshot({ path: '/tmp/slide-loading-light.png' });
    await page.locator('.theme-toggle').evaluate(button => button.click());
    await page.screenshot({ path: '/tmp/slide-loading-dark.png' });
    release();
    const first = await settle(page);
    assert((await media(first)).every(v => !v.paused && v.ready >= 3));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    assert((await media(first)).every(v => v.paused), 'Offscreen videos pause');
    await page.locator('[data-slide-id="elephant"]').evaluate(button => button.click());
    assert.equal(await page.locator(primary).getAttribute('src'), 'about:blank', 'Offscreen menu selection defers its download');
    assert.equal(new URL(page.url()).searchParams.get('geometry-slide'), 'elephant');
    await page.locator(primary).scrollIntoViewIfNeeded();
    const elephant = await settle(page);
    const clips = await media(elephant);
    assert.equal(clips.length, 3);
    assert(clips.every(v => !v.paused));
    const cycles = clips.map(v => v.duration / v.rate);
    assert(Math.max(...cycles) - Math.min(...cycles) < 0.01);
    assert.equal(await page.locator('#slide-frame-geometry-slide-secondary').isVisible(), false);
    for (const id of ['t-rex-head', 't-rex-legs', 'hatchback', 't-rex-tail']) {
      await page.locator(`[data-slide-id="${id}"]`).click();
      await page.locator(primary).scrollIntoViewIfNeeded();
      const frame = await settle(page);
      assert((await media(frame)).every(v => v.ready >= 3), `${id} loaded`);
      await page.locator('#slide-frame-geometry-slide-secondary').scrollIntoViewIfNeeded();
      await settle(page, '#slide-frame-geometry-slide-secondary');
    }
    await page.locator(primary).scrollIntoViewIfNeeded();
    await page.screenshot({ path: '/tmp/slide-ready-desktop.png' });
    assert.deepEqual(page.errors, []);
    await page.close();
    console.log('PASS viewport loading, slow asset barrier, themes, pause/resume, menu URLs, all paired viewers, synchronization');

    const errorPage = await open(browser);
    let abort = true;
    await errorPage.route('**/assets/media/*.webm', route => abort ? route.abort() : route.continue());
    await errorPage.locator(primary).scrollIntoViewIfNeeded();
    await errorPage.waitForFunction(selector => document.querySelector(selector).parentElement.dataset.state === 'error', primary);
    assert.equal(await state(errorPage).getAttribute('aria-busy'), 'false');
    abort = false;
    await state(errorPage).getByRole('button', { name: 'Retry' }).click();
    await settle(errorPage);
    assert.deepEqual(errorPage.errors, []);
    await errorPage.close();
    console.log('PASS failed video shows Retry and recovers');

    const mobile = await open(browser, { viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await mobile.locator(primary).scrollIntoViewIfNeeded();
    const mobileFrame = await settle(mobile);
    const mobileClips = await media(mobileFrame);
    assert(mobileClips.every(v => v.src.endsWith('-mobile.webm') && v.paused && v.controls));
    assert(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await mobile.screenshot({ path: '/tmp/slide-ready-mobile.png' });
    assert.deepEqual(mobile.errors, []);
    await mobile.close();
    console.log('PASS mobile profile, layout, reduced motion');

    const themed = await open(browser, { colorScheme: 'light' });
    // Exercise mixed policies without changing the author's layout.json.
    await themed.evaluate(() => {
      const tail = document.querySelector('[data-slide-id="t-rex-tail"]');
      tail.dataset.slideTheme = 'dark';
      window.articleSlideTheme.setTheme(document.querySelector('#slide-frame-geometry-slide'), 'dark');
      const head = document.querySelector('[data-slide-id="t-rex-head"]');
      head.dataset.slideTheme = 'light';
      head.dataset.secondarySrc = tail.dataset.secondarySrc;
      head.dataset.secondaryTheme = 'dark';
      window.articleSlideTheme.setTheme(document.querySelector('iframe[data-slide-src]'), 'light');
    });
    await themed.locator(primary).scrollIntoViewIfNeeded();
    const darkFrame = await settle(themed);
    await darkFrame.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    assert.equal(await themed.locator('html').getAttribute('data-theme'), 'light');
    assert.equal(await state(themed).getAttribute('data-slide-theme'), 'dark');
    const lowerSelector = '#slide-frame-geometry-slide-secondary';
    await themed.locator(lowerSelector).scrollIntoViewIfNeeded();
    const lowerFrame = await settle(themed, lowerSelector);
    await lowerFrame.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    const lowerSrc = await themed.locator(lowerSelector).getAttribute('src');
    await themed.locator('.theme-toggle').evaluate(button => button.click());
    await lowerFrame.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    assert.equal(await darkFrame.locator('html').getAttribute('data-theme'), 'dark');
    await themed.locator('[data-slide-id="t-rex-head"]').click();
    const lightFrame = await settle(themed);
    await lightFrame.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    assert.equal(await themed.locator(lowerSelector).getAttribute('src'), lowerSrc, 'A shared lower slide changes theme without reloading');
    await themed.locator('.theme-toggle').evaluate(button => button.click());
    await themed.waitForTimeout(100);
    assert.equal(await lowerFrame.locator('html').getAttribute('data-theme'), 'dark');
    assert.equal(await lightFrame.locator('html').getAttribute('data-theme'), 'light');
    await themed.locator('iframe[data-slide-src]').scrollIntoViewIfNeeded();
    const standalone = await settle(themed, 'iframe[data-slide-src]');
    await themed.locator('.theme-toggle').evaluate(button => button.click());
    await standalone.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    assert.deepEqual(themed.errors, []);
    await themed.close();
    console.log('PASS fixed/following themes, paired overrides, shared viewer reuse, standalone figures');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
