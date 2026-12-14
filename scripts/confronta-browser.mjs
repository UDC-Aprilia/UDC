import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';

const require = createRequire(import.meta.url);
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const [beforeUrl, afterUrl] = process.argv.slice(2);
assert(beforeUrl && afterUrl, 'Indicare gli URL delle due build locali.');
const browser = await chromium.launch({ headless: true });
const pages = [
    'index.html',
    'missione.html',
    'organi.html',
    'consiglio-generale.html',
    'tesseramento.html',
    'rete-udc.html',
    'programma.html',
    'notizie.html',
    'eventi.html',
    'comunicati.html',
    'foto.html',
    'cultura.html',
    'archivio-comunicati.html',
    'archivio-lettere.html',
    'collegamenti.html',
    'fonti-istituzionali.html',
    'contatti.html'
];
const sizes = [
    { width: 1280, height: 900 },
    { width: 390, height: 844 }
];
const results = [];
const problems = [];
function violationMap(items) {
    return Object.fromEntries(items.map((x) => [x.id, x.nodes.length]));
}
async function capture(url, name, viewport) {
    const context = await browser.newContext({
        viewport,
        reducedMotion: 'reduce',
        locale: 'it-IT',
        timezoneId: 'Europe/Rome'
    });
    const page = await context.newPage();
    const errors = [];
    const resources = [];
    const requests = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => {
        if (r.url().startsWith(url)) {
            if (r.status() >= 400)
                errors.push('HTTP ' + r.status() + ' ' + new URL(r.url()).pathname);
            const resource = r.request().resourceType();
            if (['script', 'stylesheet', 'document'].includes(resource))
                requests.push(
                    r
                        .body()
                        .then((b) =>
                            resources.push({
                                type: resource,
                                gzip: gzipSync(b).length,
                                bytes: b.length
                            })
                        )
                        .catch(() => {})
                );
        }
    });
    await page.route('**/*', (route) => {
        const u = new URL(route.request().url());
        return ['127.0.0.1', 'localhost'].includes(u.hostname) ? route.continue() : route.abort();
    });
    await page.addInitScript(() => {
        Math.random = () => 0.42;
    });
    await page.goto(url + '/' + name, { waitUntil: 'networkidle', timeout: 30000 });
    await page.locator('#contenuto').waitFor({ state: 'attached', timeout: 15000 });
    await page.evaluate(async () => {
        await document.fonts.ready;
    });
    const data = await page.evaluate(() => ({
        title: document.title,
        text: document.body.innerText.replace(/\s+/g, ' ').trim(),
        links: Array.from(document.querySelectorAll('a[href]')).map((x) => x.getAttribute('href')),
        images: Array.from(document.querySelectorAll('img')).map((x) => x.getAttribute('src')),
        horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
        nodes: document.querySelectorAll('*').length,
        loadMs: Math.round(performance.getEntriesByType('navigation')[0]?.duration || 0)
    }));
    const screenshot = await page.screenshot({ animations: 'disabled', caret: 'hide' });
    await page.addScriptTag({ content: axe });
    const access = await page.evaluate(
        async () =>
            (
                await axe.run(document, {
                    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }
                })
            ).violations
    );
    await Promise.all(requests);
    await context.close();
    return {
        data,
        errors,
        screenshot,
        access: violationMap(access),
        gzip: resources.reduce((n, r) => n + r.gzip, 0),
        bytes: resources.reduce((n, r) => n + r.bytes, 0)
    };
}
try {
    for (const viewport of sizes) {
        for (const name of pages) {
            const b = await capture(beforeUrl, name, viewport),
                a = await capture(afterUrl, name, viewport);
            const bp = PNG.sync.read(b.screenshot),
                ap = PNG.sync.read(a.screenshot);
            assert.equal(bp.width, ap.width);
            assert.equal(bp.height, ap.height);
            const changed = pixelmatch(bp.data, ap.data, null, bp.width, bp.height, {
                threshold: 0.1
            });
            const percent = (100 * changed) / (bp.width * bp.height);
            const regressions = Object.entries(a.access).filter(
                ([id, count]) => count > (b.access[id] || 0)
            );
            // Soltanto Home e Notizie contengono correzioni cromatiche intenzionali.
            const accessChanges =
                process.env.UDC_CORREZIONI_ACCESSIBILITA === '1' &&
                ['index.html', 'notizie.html'].includes(name);
            const sameText = b.data.text === a.data.text;
            const normalizeLinks = (links, origin) =>
                links.map((link) =>
                    typeof link === 'string' && link.startsWith(origin + '/')
                        ? link.slice(origin.length)
                        : link
                );
            const sameLinks =
                JSON.stringify(normalizeLinks(b.data.links, beforeUrl)) ===
                JSON.stringify(normalizeLinks(a.data.links, afterUrl));
            const sameImages =
                JSON.stringify(normalizeLinks(b.data.images, beforeUrl)) ===
                JSON.stringify(normalizeLinks(a.data.images, afterUrl));
            const row = {
                page: name,
                width: viewport.width,
                pixelDiffPercent: Number(percent.toFixed(4)),
                intentionalAccessibilityChange: accessChanges,
                sameText,
                sameLinks,
                sameImages,
                accessibilityBefore: b.access,
                accessibilityAfter: a.access,
                gzipBytesBefore: b.gzip,
                gzipBytesAfter: a.gzip,
                uncompressedBefore: b.bytes,
                uncompressedAfter: a.bytes,
                domNodesBefore: b.data.nodes,
                domNodesAfter: a.data.nodes,
                loadMsBefore: b.data.loadMs,
                loadMsAfter: a.data.loadMs,
                errorsBefore: b.errors,
                errorsAfter: a.errors
            };
            results.push(row);
            console.log(JSON.stringify(row));
            if (
                !sameText ||
                !sameLinks ||
                !sameImages ||
                b.data.title !== a.data.title ||
                percent > (accessChanges ? 5 : 0.5) ||
                regressions.length ||
                (a.data.horizontalOverflow && !b.data.horizontalOverflow) ||
                a.errors.some((x) => !b.errors.includes(x)) ||
                a.gzip > b.gzip * 1.15 + 4096
            )
                problems.push(row);
        }
    }
} finally {
    writeFileSync(
        'docs/qualita/CONFRONTO-BROWSER.json',
        JSON.stringify({ results, problems }, null, 2) + '\n'
    );
    await browser.close();
}
assert.equal(problems.length, 0, 'Regressioni rilevate nel confronto delle due build');
console.log(
    'Confronto grafico, contenuti, accessibilità e risorse superato:',
    results.length,
    'scenari'
);
