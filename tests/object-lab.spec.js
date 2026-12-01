const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = process.env.ASTRO_SITE_DIR || path.resolve(__dirname, '../_site');
let server, base;
test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    let file = path.resolve(root, '.' + decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(root + path.sep)) return res.writeHead(404).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    res.setHeader('Content-Type', ({ '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' })[path.extname(file)] || 'text/html; charset=utf-8');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.afterAll(async () => { await new Promise(resolve => server.close(resolve)); });
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  await page.goto(`${base}/labs/object-lab/`);
  await expect(page.locator('html')).toHaveClass('js');
});

async function snippet(page, kind, independent = false, touch = false, nameOverride) {
  const trainer = page.locator(`[data-snippet="${kind}"][data-independent="${independent}"]`);
  const editor = trainer.locator('.snippet-input');
  const key = async key => touch ? trainer.locator(`[data-snippet-key="${key}"]`).click() : editor.press(key);
  await editor.fill(kind); await key('Tab'); await key('Tab');
  await editor.fill('int'); await key('Tab');
  if (kind !== 'prop') { await editor.fill(independent ? 'energy' : 'age'); await key('Tab'); }
  await editor.fill(nameOverride || (independent ? 'Energy' : 'Age')); await key('Enter');
  await trainer.locator('[data-snippet-check]').click();
  return trainer;
}

test('gs requires manual understanding, guided expansion, and unaided expansion', async ({ page }) => {
  await page.locator('#manual-gs [name=getter]').fill('age = value;');
  await page.locator('#manual-gs [name=returnType]').fill('void');
  await page.locator('#manual-gs [name=setter]').fill('age = value;');
  await page.locator('#manual-gs button').click();
  await expect(page.locator('#manual-feedback')).toHaveClass(/error/);
  await page.locator('#manual-gs [name=getter]').fill('return age;');
  await page.locator('#manual-gs button').click();
  const guided = await snippet(page, 'gs');
  await expect(guided.locator('[data-snippet-status]')).toHaveClass(/success/);
  await expect(guided.locator('[data-snippet-code]')).toContainText('return age;');
  await expect(page.locator('#gs-trivia')).toBeVisible();
  await expect(page.locator('[data-stage-link=gs]')).not.toHaveClass(/complete/);
  await snippet(page, 'gs', true);
  await expect(page.locator('[data-stage-link=gs]')).toHaveClass(/complete/);
  await page.reload(); await expect(page.locator('[data-stage-link=gs]')).toHaveClass(/complete/);
  await page.locator('#reset-progress').click(); await expect(page.locator('[data-stage-link=gs]')).not.toHaveClass(/complete/);
});

test('placeholder links do not silently capitalize names; Escape releases focus', async ({ page }) => {
  const trainer = page.locator('[data-snippet=gs][data-independent=false]'), editor = trainer.locator('input');
  await editor.fill('gs'); await editor.press('Tab'); await editor.press('Tab');
  await editor.fill('string');
  await expect(trainer.locator('.token-type')).toHaveText(['string', 'string', 'string']);
  await editor.press('Tab'); await editor.fill('name');
  await expect(trainer.locator('[data-snippet-code]')).toContainText('GetGuy1');
  await expect(trainer.locator('.token-field')).toHaveText(['name', 'name', 'name']);
  await editor.press('Escape'); await expect(editor).not.toBeFocused();
  await trainer.locator('[data-snippet-reset]').click();
  const result = await snippet(page, 'gs', false, false, 'age');
  await expect(result.locator('[data-snippet-status]')).toHaveClass(/error/);
});

test('object tracing separates parameter binding, mutation, return, and aliases', async ({ page }) => {
  await page.locator('#object-target').selectOption('alias');
  await page.locator('#object-answer').fill('7'); await page.locator('#object-prediction button').click();
  await page.locator('#object-step').click(); await expect(page.locator('[data-age="0"]')).toHaveText('2');
  await page.locator('#object-step').click(); await expect(page.locator('[data-age="0"]')).toHaveText('7');
  await expect(page.locator('[data-age="1"]')).toHaveText('4');
  await page.locator('#object-step').click(); await expect(page.locator('#object-feedback')).toContainText('void');
  await page.locator('#object-action').selectOption('get');
  await page.locator('#object-prediction button').click();
  for (let i = 0; i < 3; i++) await page.locator('#object-step').click();
  await expect(page.locator('[data-age="0"]')).toHaveText('7');
  await expect(page.locator('#object-feedback')).toContainText('תוצאת הקריאה: 7');
  await expect(page.locator('[data-stage-link=objects]')).not.toHaveClass(/complete/);
  await page.locator('#object-action').selectOption('set');
  for (const target of ['0', '1']) {
    await page.locator('#object-target').selectOption(target);
    await page.locator('#object-prediction button').click();
    for (let i = 0; i < 3; i++) await page.locator('#object-step').click();
  }
  await expect(page.locator('[data-stage-link=objects]')).toHaveClass(/complete/);
  await page.locator('#object-reset').click();
  await expect(page.locator('[data-age="0"]')).toHaveText('2');
  await expect(page.locator('[data-age="1"]')).toHaveText('4');
});

test('properties require correct caller syntax and preserve the validation distinction', async ({ page }) => {
  await page.locator('#caller-set').fill('animal.Name = "נורי";');
  await page.locator('#caller-get').fill('Console.WriteLine(animal.Name);');
  await page.locator('#caller-task button').click();
  await expect(page.locator('#caller-feedback')).toHaveClass(/success/);
  await snippet(page, 'propfull'); await snippet(page, 'prop');
  await page.locator('#validation-answer').fill('2'); await page.locator('#validation-task button').click();
  await expect(page.locator('#guarded-age')).toHaveText('2'); await expect(page.locator('#auto-age')).toHaveText('-1');
  await expect(page.locator('[data-stage-link=properties]')).toHaveClass(/complete/);
});

test('persistence does not happen at migration creation, Add, or setter assignment', async ({ page }) => {
  const action = async (action, rows) => { await page.locator('#ef-action').selectOption(action); await page.locator('#ef-prediction').fill(String(rows)); await page.locator('#ef-task button').click(); };
  await action('save', 0); await expect(page.locator('#ef-feedback')).toContainText('הטבלה עדיין לא קיימת');
  await action('migration', 0); await expect(page.locator('#ef-table-wrap')).toBeHidden();
  await action('update', 0); await expect(page.locator('#ef-empty')).toBeVisible();
  await action('add', 0); await expect(page.locator('#ef-rows tr')).toHaveCount(0);
  await action('save', 1); await expect(page.locator('#ef-rows')).toContainText('נורי');
  await action('rename', 1); await expect(page.locator('#ef-memory-name')).toHaveText('נורי החדש');
  await expect(page.locator('#ef-rows')).not.toContainText('החדש');
  await action('save', 1); await expect(page.locator('#ef-rows')).toContainText('נורי החדש');
  await expect(page.locator('#ef-rows tr')).toHaveCount(1); await expect(page.locator('[data-stage-link=ef]')).toHaveClass(/complete/);
});

test('navigation distinguishes unassigned, unloaded and loaded, without magic fetches', async ({ page }) => {
  const load = async prediction => { await page.locator('#nav-prediction').selectOption(prediction); await page.locator('#navigation-task button').click(); };
  await load('null'); await expect(page.locator('#nav-feedback')).toContainText('לא נטען');
  await page.locator('#nav-include').check(); await load('1'); await expect(page.locator('#nav-object')).toContainText('צוות המקלט');
  await page.locator('#nav-key').selectOption('2'); await load('2'); await expect(page.locator('#nav-object')).toContainText('דנה');
  await page.locator('#nav-key').selectOption('null'); await load('null'); await expect(page.locator('#nav-feedback')).toContainText('טרם שויך');
  await expect(page.locator('#relation-nori')).toBeHidden();
  await expect(page.locator('[data-stage-link=navigation]')).toHaveClass(/complete/);
});

test('desktop has code left, objects right, working assets and return links', async ({ page, request }, testInfo) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: testInfo.outputPath('object-lab-desktop.png'), fullPage: false });
  const code = await page.locator('#object-scene .code-panel').boundingBox(), objects = await page.locator('#object-scene .visual-panel').boundingBox();
  expect(code.x).toBeLessThan(objects.x); expect(code.y).toBe(objects.y);
  const broken = await page.locator('img').evaluateAll(images => images.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src));
  expect(broken).toEqual([]);
  for (const href of await page.locator('.object-lab a[href^="/"]').evaluateAll(links => [...new Set(links.map(link => link.getAttribute('href').split('#')[0]))])) expect((await request.get(base + href)).status(), href).toBe(200);
  expect(errors).toEqual([]);
  await page.locator('#object-scene').screenshot({ path: testInfo.outputPath('object-lab-objects.png') });
});

test('mobile uses touch keys, contains overflow, supports reduced motion and deep links', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${base}/labs/object-lab/#gs`);
  await expect(page.locator('#gs')).toBeVisible();
  const trainer = await snippet(page, 'gs', false, true);
  await expect(trainer.locator('[data-snippet-status]')).toHaveClass(/success/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.locator('.animal-card').first().evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
  await page.goto(`${base}/labs/object-lab/`); await page.screenshot({ path: testInfo.outputPath('object-lab-mobile.png') });
});

test('the lesson remains readable without JavaScript or local storage', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false }); const page = await context.newPage();
  await page.goto(`${base}/labs/object-lab/`); await expect(page.locator('h1')).toContainText('האובייקטים');
  await expect(page.locator('noscript')).toBeVisible(); await expect(page.locator('#gs')).toContainText('משלימים בלי קיצור');
  await expect(page.locator('#transfer')).toContainText('בלי קיצורים'); await context.close();
  const storageContext = await browser.newContext(); await storageContext.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('unavailable'); } }); });
  const storedPage = await storageContext.newPage(); await storedPage.goto(`${base}/labs/object-lab/`); await expect(storedPage.locator('html')).toHaveClass('js'); await storageContext.close();
});
