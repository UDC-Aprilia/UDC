import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const [origin, output] = process.argv.slice(2);
assert(origin && output);
const sitemap = readFileSync('_site/sitemap.xml', 'utf8');
const pages = [...sitemap.matchAll(/<loc>https:\/\/udc-aprilia\.it(.*?)<\/loc>/g)].map(
    (match) => match[1] || '/'
);
assert(pages.length >= 17);
const sizes = [
    { width: 360, height: 800 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 }
];
const report = [];
const failures = [];
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    const browser = await engine.launch({ headless: true });
    try {
        for (const viewport of sizes) {
            for (const path of pages) {
                const context = await browser.newContext({
                    viewport,
                    reducedMotion: 'reduce',
                    locale: 'it-IT'
                });
                const page = await context.newPage();
                const errors = [];
                page.on('pageerror', (error) => errors.push(error.message));
                await page.route('**/*', (route) =>
                    new URL(route.request().url()).origin === origin
                        ? route.continue()
                        : route.abort()
                );
                try {
                    const response = await page.goto(origin + path);
                    assert(response?.ok(), 'HTTP');
                    await page.locator('#contenuto').waitFor({ state: 'attached' });
                    const layout = await page.evaluate(() => ({
                        overflow: document.documentElement.scrollWidth > innerWidth,
                        title: document.title
                    }));
                    assert(!layout.overflow, 'Overflow orizzontale');
                    assert(layout.title, 'Titolo mancante');
                    if (path === '/' || path === '/index.html') {
                        const search = page.locator('[data-global-search]');
                        await search.focus();
                        await page.keyboard.press('Enter');
                        const dialog = page.locator('#global-search');
                        await dialog.waitFor({ state: 'visible' });
                        await dialog.locator('#global-query').fill('UDC');
                        await dialog.locator('button[type=submit]').focus();
                        await page.keyboard.press('Enter');
                        await dialog
                            .locator('#global-results article')
                            .first()
                            .waitFor({ state: 'visible' });
                        await page.keyboard.press('Escape');
                        await dialog.waitFor({ state: 'hidden' });
                        assert.equal(
                            await search.evaluate((el) => el === document.activeElement),
                            true
                        );
                        const dots = page.locator('.elite-dots button');
                        if ((await dots.count()) > 1) {
                            await dots.nth(1).focus();
                            await page.keyboard.press('Enter');
                            assert.equal(await dots.nth(1).getAttribute('aria-current'), 'true');
                        }
                    }
                    assert.deepEqual(errors, []);
                } catch (error) {
                    failures.push({
                        engine: name,
                        width: viewport.width,
                        page: path,
                        error: error.message
                    });
                } finally {
                    report.push({ engine: name, width: viewport.width, page: path, errors });
                    await context.close();
                }
            }
        }
    } finally {
        await browser.close();
    }
}
writeFileSync(output, JSON.stringify({ scenarios: report, failures }, null, 2) + '\n');
console.log('Scenari multibrowser:', report.length, 'errori:', failures.length);
assert.equal(failures.length, 0, 'Errori multibrowser o tastiera');
