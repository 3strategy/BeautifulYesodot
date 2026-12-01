const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

const root = process.env.ASTRO_SITE_DIR || path.resolve(__dirname, '../_site');
const prefix = process.env.ASTRO_BASE_PATH || '';
let server, base;

test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (prefix && !pathname.startsWith(prefix + '/')) return res.writeHead(404).end();
    let file = path.resolve(root, '.' + decodeURIComponent(pathname.slice(prefix.length)));
    if (!file.startsWith(root + path.sep)) return res.writeHead(404).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    res.setHeader('Content-Type', ({ '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' })[path.extname(file)] || 'text/html; charset=utf-8');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}${prefix}`;
});
test.afterAll(async () => { await new Promise(resolve => server.close(resolve)); });

test('Astro lesson uses one shared shell and retains its assets, metadata and Taba menu', async ({ page, context }) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await context.addCookies([{ name: 'menu-set', value: 'part-c', url: base }]);
  await page.goto(`${base}/labs/object-lab/#gs`);
  await expect(page.locator('.navbar-custom')).toHaveCount(1);
  await expect(page.locator('#main-navbar')).toHaveCount(1);
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('[data-standalone-header]')).toHaveCount(0);
  await expect(page.locator('.navbar-page-title span')).toHaveText('מעבדת האובייקטים');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#current-course')).toHaveAttribute('data-active-course', 'taba');
  expect(new URL(page.url()).hash).toBe('#gs');
  expect(new URL(page.url()).searchParams.get('menu')).toBe('taba');
  await expect(page.locator('head meta[name=description]')).toHaveAttribute('content', /מסע אינטראקטיבי/);
  expect(new URL(await page.locator('link[rel=canonical]').getAttribute('href'), base).pathname).toBe(`${prefix}/labs/object-lab/`);
  for (const asset of await page.locator('script[src^="/labs/"],script[src^="/preview/labs/"],link[href*="/labs/assets/"]').evaluateAll(nodes => nodes.map(node => node.src || node.href))) {
    expect((await page.request.get(asset)).status(), asset).toBe(200);
  }
  const editor = page.locator('#gs-guided-input');
  await editor.fill('gs'); await editor.press('Tab'); await editor.press('Tab');
  await editor.fill('int'); await editor.press('Tab'); await editor.fill('age'); await editor.press('Tab'); await editor.fill('Age'); await editor.press('Enter');
  await page.locator('[data-snippet=gs][data-independent=false] [data-snippet-check]').click();
  await expect(page.locator('#gs-guided-status')).toHaveClass(/success/);
  expect(errors).toEqual([]);
});

test('desktop menu and settings keep the shared appearance while the lab remains readable', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${base}/taba/13-animal-model/`);
  const menuStyle = () => page.locator('#course-selector').evaluate(el => {
    const style = getComputedStyle(el);
    return { color: style.color, background: style.backgroundColor, fontSize: style.fontSize, padding: style.padding, borderRadius: style.borderRadius };
  });
  const expectedStyle = await menuStyle();
  await page.goto(`${base}/labs/object-lab/`);
  expect(await menuStyle()).toEqual(expectedStyle);
  await expect(page.locator('#main-navbar')).toBeVisible();
  await page.locator('#course-selector').click();
  await expect(page.locator('#course-menu')).toBeVisible();
  await page.locator('#course-selector').press('Escape');
  await expect(page.locator('#course-menu')).toBeHidden();
  const nav = await page.locator('.navbar-custom').boundingBox();
  const hero = await page.locator('.hero').boundingBox();
  expect(hero.y).toBeGreaterThanOrEqual(nav.y + nav.height - 1);
  await page.locator('[data-stage-link=gs]').click();
  const stages = await page.locator('.stage-nav').boundingBox();
  expect(stages.y).toBeGreaterThanOrEqual(nav.height - 1);
  await page.evaluate(() => toggleTheme());
  await expect(page.locator('body')).toHaveClass(/light-theme/);
  expect(await page.locator('.object-lab').evaluate(el => getComputedStyle(el).color)).toBe('rgb(22, 54, 60)');
  await page.goto(`${base}/labs/object-lab/`);
  await page.screenshot({ path: testInfo.outputPath('astro-menu-desktop.png') });
});

test('mobile menu opens by keyboard and the course selector returns to native lessons', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/labs/object-lab/`);
  await expect(page.locator('#main-navbar')).toBeHidden();
  const toggle = page.locator('.navbar-toggler');
  await toggle.focus(); await toggle.press('Enter');
  await expect(page.locator('#main-navbar')).toBeVisible();
  await expect(page.locator('#main-navbar')).toHaveClass(/collapse show/);
  await toggle.press('Enter');
  await expect(page.locator('#main-navbar')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: testInfo.outputPath('astro-menu-mobile.png') });
  await page.locator('#course-selector').click();
  await page.locator('[data-course-menu=part-c]').click();
  await expect(page).toHaveURL(`${base}/cs3e/?menu=part-c`);
  await expect(page.locator('#current-course')).toHaveAttribute('data-active-course', 'part-c');
});

test('the combined lesson and navigation remain in static HTML without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage(); await page.goto(`${base}/labs/object-lab/`);
  await expect(page.locator('.navbar-custom')).toBeVisible();
  await expect(page.locator('[data-menu-sets~=taba]').first()).not.toHaveAttribute('hidden');
  await expect(page.locator('#gs')).toContainText('משלימים בלי קיצור');
  await expect(page.locator('noscript')).toBeVisible();
  await context.close();
});
