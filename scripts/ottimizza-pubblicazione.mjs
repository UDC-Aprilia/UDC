/* Ottimizza soltanto l'artefatto pubblico, mai i sorgenti o i documenti. */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync, existsSync, lstatSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { minify } from 'terser';

const root = '_site';
assert(existsSync(root + '/index.html'), 'Eseguire prima la build pubblica.');
assert(!lstatSync(root).isSymbolicLink(), 'Destinazione non valida.');
const directory = root + '/js';
if (!existsSync(directory)) {
    assert(!existsSync(root + '/data'), 'Build di manutenzione inattesa.');
    console.log('Manutenzione: nessuna risorsa JavaScript da ottimizzare.');
    process.exit(0);
}
assert(!lstatSync(directory).isSymbolicLink(), 'Directory JavaScript non valida.');
const report = [];
for (const name of readdirSync(directory).sort()) {
    if (!name.endsWith('.js')) continue;
    const file = directory + '/' + name;
    assert(lstatSync(file).isFile(), 'Risorsa non regolare: ' + file);
    const source = readFileSync(file, 'utf8');
    // Nessuna rinomina o compressione semantica; conservare i contratti pubblici.
    const input =
        name === 'dati-locali.js' ? source + '\nwindow.UDCBuildSnapshot = true;\n' : source;
    const result = await minify(input, {
        compress: false,
        mangle: false,
        format: { comments: false, ascii_only: false, semicolons: true }
    });
    assert(typeof result.code === 'string', 'Ottimizzazione non riuscita: ' + name);
    const output = result.code + '\n';
    const before = Buffer.byteLength(source);
    const after = Buffer.byteLength(output);
    const beforeGzip = gzipSync(source).length;
    const afterGzip = gzipSync(output).length;
    // Non sostituire una risorsa se l'ottimizzazione la appesantisce.
    const use = after < before && afterGzip <= beforeGzip;
    if (use) writeFileSync(file, output, 'utf8');
    // Non perdere il marcatore anche se un catalogo eccezionalmente non si riduce.
    else if (name === 'dati-locali.js') writeFileSync(file, input, 'utf8');
    report.push({
        file: name,
        bytesBefore: before,
        bytesAfter: use ? after : Buffer.byteLength(input),
        gzipBefore: beforeGzip,
        gzipAfter: use ? afterGzip : gzipSync(input).length
    });
}
const totals = report.reduce(
    (sum, item) => ({
        bytesBefore: sum.bytesBefore + item.bytesBefore,
        bytesAfter: sum.bytesAfter + item.bytesAfter,
        gzipBefore: sum.gzipBefore + item.gzipBefore,
        gzipAfter: sum.gzipAfter + item.gzipAfter
    }),
    { bytesBefore: 0, bytesAfter: 0, gzipBefore: 0, gzipAfter: 0 }
);
assert(totals.bytesAfter < totals.bytesBefore, 'Nessun risparmio di byte.');
console.log(JSON.stringify({ totals, files: report }, null, 2));
if (process.env.UDC_METRICHE_OUTPUT) {
    writeFileSync(
        process.env.UDC_METRICHE_OUTPUT,
        JSON.stringify({ totals, files: report }, null, 2) + '\n'
    );
}
