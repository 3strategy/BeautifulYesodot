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

async function labContrastFailures(page, scope = '.object-lab', samples = null) {
  return page.locator(scope).evaluate((root, samples) => {
    const rgb = color => {
      const values = color.match(/[\d.]+/g)?.map(Number) || [0, 0, 0];
      return [...values.slice(0, 3), values[3] ?? 1];
    };
    const over = (front, back) => front.slice(0, 3).map((value, i) => value * front[3] + back[i] * (1 - front[3]));
    const luminance = color => color.slice(0, 3).map(value => {
      const channel = value / 255;
      return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    }).reduce((sum, value, i) => sum + value * [.2126, .7152, .0722][i], 0);
    const background = element => {
      const ancestors = []; for (let node = element; node; node = node.parentElement) ancestors.unshift(node);
      return ancestors.reduce((color, node) => {
        const style = getComputedStyle(node);
        color = over(rgb(style.backgroundColor), color);
        if (style.backgroundImage.startsWith('linear-gradient')) {
          const stop = style.backgroundImage.match(/rgba?\([^)]+\)/)?.[0];
          if (stop) color = over(rgb(stop), color);
        }
        return color;
      }, [255, 255, 255]);
    };
    const selectors = samples || 'h1,h2,h3,.hero-description,.hero-meta,.mini-animal strong,.mini-animal span,.stage-nav a,.stage-nav a>span:first-child,.tag,.lead,.continue-link,label,button:not(:disabled),input:not([type=checkbox]),select,.feedback,.notice,.notice code,.code-window code,.token-type,.token-field,.token-name,th,td,.finale p code,.finale li code,.finale a,.validation-cards strong,.trivia strong';
    return [...root.querySelectorAll(selectors)].filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden').map(el => {
      const style = getComputedStyle(el), bg = background(el);
      const light = luminance(over(rgb(style.color), bg)), dark = luminance(bg);
      const ratio = (Math.max(light, dark) + .05) / (Math.min(light, dark) + .05);
      const large = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && parseFloat(style.fontWeight) >= 700);
      return { element: el.id || el.className || el.tagName, text: (el.textContent || el.value || '').trim().slice(0, 45), ratio: +ratio.toFixed(2), minimum: large ? 3 : 4.5 };
    }).filter(result => result.ratio < result.minimum);
  }, samples);
}

async function switchThemeThroughMenu(page) {
  const wasLight = await page.locator('body').evaluate(el => el.classList.contains('light-theme'));
  const mobile = await page.locator('.navbar-toggler').isVisible();
  if (mobile) {
    await page.locator('.navbar-toggler').click();
    await expect(page.locator('#main-navbar')).toHaveClass(/collapse show/);
  }
  const themeLink = page.locator('a[href="javascript:toggleTheme();"]');
  const settings = page.locator('.navbar-custom .nav-item.dropdown').filter({ has: themeLink });
  await settings.locator(':scope > .dropdown-toggle').click();
  await themeLink.click();
  await expect.poll(() => page.locator('body').evaluate(el => el.classList.contains('light-theme'))).toBe(!wasLight);
  if (mobile) {
    await page.locator('.navbar-toggler').click();
    await expect(page.locator('#main-navbar')).toBeHidden();
  }
}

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

for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
  test(`theme switching preserves exercises and readable colors at ${viewport.width}px`, async ({ page, context }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto(`${base}/labs/object-lab/`);
    const editor = page.locator('#gs-guided-input');
    await editor.fill('gs'); await editor.press('Tab'); await editor.press('Tab');
    await editor.fill('int'); await editor.press('Tab'); await editor.fill('age'); await editor.press('Tab');
    // Keep a linked placeholder active while switching themes.
    await editor.fill('Age'); await editor.press('Escape');
    await page.locator('#manual-gs button').click();
    await expect(page.locator('#manual-feedback')).toHaveClass(/error/);
    await page.locator('#nav-key').selectOption('2'); await page.locator('#nav-include').check();
    await page.locator('#nav-prediction').selectOption('2'); await page.locator('#navigation-task button').click();
    for (const theme of ['dark', 'light', 'dark']) {
      if (theme !== 'dark' || await page.locator('body').evaluate(el => el.classList.contains('light-theme'))) await switchThemeThroughMenu(page);
      expect(await page.locator('.object-lab').evaluate(el => getComputedStyle(el).colorScheme)).toBe(theme);
      expect(await labContrastFailures(page)).toEqual([]);
      await expect(editor).toHaveValue('Age');
      await expect(page.locator('#nav-object')).toContainText('דנה');
      await expect(page.locator('#nav-feedback')).toHaveClass(/success/);
      await expect(page.locator('#manual-feedback')).toHaveClass(/error/);
      if (theme === 'light') {
        const restored = await context.newPage(); await restored.goto(`${base}/labs/object-lab/`);
        expect(await restored.locator('.object-lab').evaluate(el => getComputedStyle(el).colorScheme)).toBe('light');
        await restored.close();
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await page.screenshot({ path: testInfo.outputPath(`theme-${theme}-hero.png`) });
      await page.locator('#navigation-scene').screenshot({ path: testInfo.outputPath(`theme-${theme}-relationships.png`) });
      await page.locator('#transfer').screenshot({ path: testInfo.outputPath(`theme-${theme}-transfer.png`) });
    }
    await page.reload();
    expect(await page.locator('.object-lab').evaluate(el => getComputedStyle(el).colorScheme)).toBe('dark');
    expect((await context.cookies()).find(cookie => cookie.name === 'theme').value).toBe('dark');
  });
}

test('the new lesson entry notes remain readable in both site themes', async ({ page }, testInfo) => {
  test.setTimeout(60000);
  const paths = ['/cs/Chapter1Shortcuts/', '/cs3e/Objects_02_BuildingClasses/', '/taba/13-animal-model/', '/taba/15-ef-sqlite/', '/taba/19-keepers-animals/'];
  const note = '.object-lab-note';
  for (const path of paths) {
    await page.goto(base + path);
    await expect(page.locator('main a[href*="/labs/object-lab/"]').first()).toBeVisible();
    for (const theme of ['dark', 'light']) {
      await page.evaluate(theme => { if (document.body.classList.contains('light-theme') !== (theme === 'light')) toggleTheme(); }, theme);
      expect(await labContrastFailures(page, 'main', `${note},:is(${note}) a,:is(${note}) code`), `${path} ${theme}`).toEqual([]);
      if (path.includes('Objects_02')) {
        const comparison = page.locator('details').filter({ has: page.locator('.code-diff') }).first();
        await comparison.evaluate(el => { el.open = true; });
        await comparison.screenshot({ path: testInfo.outputPath(`caller-comparison-${theme}.png`) });
      }
    }
  }
});
