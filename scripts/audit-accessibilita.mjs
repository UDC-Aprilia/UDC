/* Audit WCAG automatico: dettagli riproducibili, non una certificazione. */
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const [origin, output] = process.argv.slice(2);
assert(origin && output, 'Indicare indirizzo della build e percorso del rapporto.');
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
const browser = await chromium.launch({ headless: true });
const report = [];
try {
    for (const viewport of sizes) {
        for (const name of pages) {
            const context = await browser.newContext({
                viewport,
                reducedMotion: 'reduce',
                locale: 'it-IT',
                timezoneId: 'Europe/Rome'
            });
            try {
                const page = await context.newPage();
                await page.route('**/*', (route) =>
                    new URL(route.request().url()).origin === origin
                        ? route.continue()
                        : route.abort()
                );
                await page.addInitScript(() => {
                    Math.random = () => 0.42;
                });
                await page.goto(origin + '/' + name, { waitUntil: 'networkidle' });
                await page.locator('#contenuto').waitFor({ state: 'attached' });
                await page.addScriptTag({ content: axeSource });
                const data = await page.evaluate(async () => {
                    const result = await axe.run(document, {
                        runOnly: {
                            type: 'tag',
                            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
                        }
                    });
                    return {
                        violations: result.violations.map((rule) => ({
                            id: rule.id,
                            impact: rule.impact,
                            nodes: rule.nodes.map((node) => ({
                                target: node.target,
                                summary: node.failureSummary,
                                checks: node.any.map((check) => ({
                                    id: check.id,
                                    data: check.data,
                                    message: check.message
                                }))
                            }))
                        })),
                        incomplete: result.incomplete.map((rule) => ({
                            id: rule.id,
                            nodes: rule.nodes.map((node) => ({ target: node.target }))
                        })),
                        overflow: document.documentElement.scrollWidth > innerWidth
                    };
                });
                report.push({ page: name, width: viewport.width, ...data });
                console.log(name, viewport.width, JSON.stringify(data.violations));
            } finally {
                await context.close();
            }
        }
    }
} finally {
    writeFileSync(output, JSON.stringify({ scenarios: report }, null, 2) + '\n');
    await browser.close();
}
console.log('Scenari WCAG analizzati:', report.length);
if (process.argv.includes('--rigoroso')) {
    assert.equal(report.length, pages.length * sizes.length);
    assert.equal(
        report.filter((item) => item.violations.length || item.overflow).length,
        0,
        'Violazioni WCAG automatiche o overflow orizzontale'
    );
}
