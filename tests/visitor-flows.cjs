// Optional browser checks: npm install --no-save --package-lock=false playwright
// Run with installed Chrome: node tests/visitor-flows.cjs
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const root = path.resolve(__dirname, '..');
const base = 'http://localhost/QubitHRS/';

async function run() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(4500);
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    // Simulate a static subdirectory deployment without sending real inquiries.
    await page.route('**/*', route => {
      const url = route.request().url();
      if (!url.startsWith(base) || route.request().method() !== 'GET') return route.abort();
      const file = new URL(url).pathname.slice('/QubitHRS/'.length) || 'index.html';
      if (file.endsWith('.mp4') && file !== 'assets/videos/aisle.mp4') return route.abort();
      return route.fulfill({ path: path.join(root, file) });
    });
    for (const [width, height] of [[320, 568], [390, 820], [844, 390], [1366, 820]]) {
      await page.setViewportSize({ width, height });
      await page.goto(base);
      const title = await page.locator('h1').boundingBox();
      const nav = await page.locator('#navbar').boundingBox();
      assert.ok(title.y >= nav.y + nav.height, 'Clipped homepage title at ' + width);
      assert.ok(await page.isHidden('.motion-control'));
      await page.locator('#division-03').focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.getAttribute('[role=tab][aria-selected=true]', 'id'), 'division-02');
      assert.equal(await page.getAttribute('[role=tabpanel]:visible .case-link', 'href'), 'ai-automation.html');
      await page.keyboard.press('End');
      assert.equal(await page.getAttribute('[role=tabpanel]:visible .case-link', 'href'), 'cybersecurity-defense.html');
      await page.keyboard.press('Home');
      assert.equal(await page.getAttribute('[role=tabpanel]:visible .case-link', 'href'), 'software-web.html');
      const tabBar = await page.locator('.service-tabs').boundingBox();
      assert.ok(Math.abs(tabBar.y - nav.height) <= 2, 'Service tabs moved away from header at ' + width);
      await page.click('.service-view:visible [data-step="-1"]');
      assert.equal(await page.getAttribute('[role=tab][aria-selected=true]', 'id'), 'division-05');
      await page.click('.service-view:visible [data-step="1"]');
      assert.equal(await page.getAttribute('.service-view:visible .service-plan', 'href'), 'scope.html?service=software-web#service-options');
      if (width > 920) {
        await page.click('.st-dropdown summary');
        assert.equal(await page.locator('.st-dropdown a:visible').count(), 6);
        await page.keyboard.press('Escape');
        assert.ok(await page.locator('.st-dropdown summary:focus').count());
      } else {
        await page.click('#menu-toggle-btn');
        await page.keyboard.press('Shift+Tab');
        assert.ok(await page.locator('#nav-modal :focus').count());
        await page.keyboard.press('Escape');
        assert.ok(await page.locator('#menu-toggle-btn:focus').count());
      }
    }
    for (const width of [390, 1366]) {
      await page.setViewportSize({ width, height: 820 });
      for (const file of fs.readdirSync(root).filter(f => f.endsWith('.html'))) {
        await page.goto(base + file);
        assert.equal(await page.locator('h1').count(), 1, file);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), file);
      }
    }
    await page.goto(base + 'index.html#division-04');
    assert.equal(await page.getAttribute('[role=tabpanel]:visible .case-link','href'), 'cloud-devops.html');
    await page.click('.service-view:visible .service-plan');
    await page.waitForURL('**/scope.html?service=cloud-devops#service-options');
    await page.waitForSelector('[data-scope-service="cloud-devops"][aria-pressed="true"]');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(base);
    await page.waitForFunction(() => document.querySelector('.cinema video').currentTime > 0);
    await page.click('[aria-label="Pause animation"]');
    const sample = () => page.locator('.cinema video').evaluate(el => el.currentTime);
    const still = await sample();
    await page.waitForTimeout(160);
    assert.ok((await sample()) === still, 'Animation continued while paused');
    await page.click('[aria-label="Play animation"]');
    await page.waitForFunction(t => document.querySelector('.cinema video').currentTime > t, still);
    assert.ok((await sample()) !== still, 'Animation did not restart');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForSelector('.motion-control', {state:'hidden'});
    await page.click('[data-case="ruvi"]');
    await page.waitForSelector('#project-modal.active');
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('[data-case="ruvi"]:focus').count());
    await page.goto(base + 'industries.html');
    assert.equal(await page.locator('.st-sector').count(), 8);
    await page.locator('.st-sector summary').last().click();
    await page.locator('.st-sector[open] a').click();
    await page.waitForURL('**/contact.html?industry=ecommerce');
    assert.match(await page.inputValue('#contact-message'), /E-Commerce/);
    await page.goto(base + 'portfolio.html');
    await page.setViewportSize({ width: 390, height: 820 });
    await page.waitForSelector('#projects-carousel-dots .carousel-dot');
    for (const [filter, count] of Object.entries({'embedded-iot': 1, 'ai-automation': 3, 'web-platform': 3, all: 7})) {
      await page.click('[data-filter="' + filter + '"]');
      assert.equal(await page.locator('.project-card').count(), count);
    }
    await page.locator('.project-content button[data-project-open]').first().click();
    await page.waitForSelector('#project-modal.active');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#project-modal.active', { state: 'detached' });
    const services = ['data-analytics', 'ai-automation', 'software-web', 'cloud-devops', 'cybersecurity-defense'];
    const timelines = ['Immediate / High Priority', '1 - 2 Months', 'Long-term Retainer', 'Flexible / Exploring'];
    for (const [i, service] of services.entries()) {
      await page.goto(base + service + '.html');
      await page.locator('a.btn-clean-primary').first().click();
      await page.waitForSelector('[data-scope-service][aria-pressed="true"]');
      assert.equal(await page.locator('[data-scope-service].active').getAttribute('data-scope-service'), service);
      if (i < 4) await page.locator('[data-scope-timeline]').nth(i).click();
      const timeline = await page.innerText('#summary-timeline');
      await page.click('#scope-continue-btn');
      await page.waitForURL('**/contact.html?**', { waitUntil: 'domcontentloaded' });
      assert.equal(await page.inputValue('#contact-timeline'), timelines[Math.min(i, 3)]);
      assert.equal(await page.locator('#contact-service-type').evaluate(el => el.selectedIndex), i);
      assert.ok((await page.inputValue('#contact-message')).includes(timeline));
    }
    await page.fill('#contact-name', 'Test Visitor');
    await page.fill('#contact-email', 'test@example.com');
    await page.evaluate(() => { window.QUBITHRS_CONTACT_ENDPOINT = '/custom'; });
    let relayCalls = 0;
    await page.route('https://formsubmit.co/**', route => {
      relayCalls++;
      return route.fulfill({ json: { success: true }, headers: { 'Access-Control-Allow-Origin': '*' } });
    });
    await page.route('**/custom', route => route.fulfill({ status: 404, json: {} }));
    await page.click('#contact-submit-btn');
    await page.waitForSelector('#contact-fallback');
    assert.equal(relayCalls, 0);
    assert.equal(await page.inputValue('#contact-name'), 'Test Visitor');
    await page.evaluate(() => { delete window.QUBITHRS_CONTACT_ENDPOINT; });
    await page.route('**/api/contact', route => route.fulfill({ status: 405 }));
    await page.click('#contact-submit-btn');
    await page.waitForFunction(() => !document.querySelector('#contact-name').value);
    assert.equal(relayCalls, 1);
    assert.ok(await page.isHidden('#contact-fallback'));
    assert.deepEqual(errors, []);
    console.log('Visitor flow checks passed');
  } finally {
    await browser.close();
  }
}
run().catch(err => { console.error(err); process.exitCode = 1; });
