import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { format } from 'prettier';

const options = {
    parser: 'babel',
    printWidth: 100,
    tabWidth: 4,
    singleQuote: true,
    trailingComma: 'none'
};
const generated = new Set(['dati-locali.js', 'pubblicazioni.js']);
const paths = [
    ...readdirSync('js')
        .filter((n) => n.endsWith('.js') && !generated.has(n))
        .map((n) => 'js/' + n),
    ...readdirSync('scripts')
        .filter((n) => n.endsWith('.mjs'))
        .map((n) => 'scripts/' + n)
].sort();
const manifest = 'docs/qualita/ECCEZIONI-RIGHE.json';
const current = [];
for (const path of paths) {
    const source = readFileSync(path, 'utf8');
    assert((await format(source, options)) === source, 'Formattazione non uniforme: ' + path);
    for (const [index, line] of source.split('\n').entries()) {
        if (line.length <= 120) continue;
        const reason = /https?:\/\//.test(line)
            ? 'URL atomica: mantenere leggibile il collegamento senza alterarne il valore.'
            : /\/[^/]+\/[gimsuy]*[;),. ]/.test(line)
              ? 'Espressione regolare o percorso: non spezzare un token lessicale.'
              : 'Eccezione residua del formatter: richiede scomposizione manuale e verifica del comportamento.';
        current.push({
            path,
            line: index + 1,
            length: line.length,
            hash: createHash('sha256').update(line.trim()).digest('hex'),
            reason
        });
    }
}
if (process.argv.includes('--inizializza')) {
    writeFileSync(manifest, JSON.stringify(current, null, 2) + '\n');
} else {
    const previous = JSON.parse(readFileSync(manifest, 'utf8'));
    const allowed = new Map();
    for (const e of previous) {
        const k = e.path + ':' + e.hash;
        allowed.set(k, (allowed.get(k) || 0) + 1);
    }
    for (const e of current) {
        const k = e.path + ':' + e.hash;
        assert(
            (allowed.get(k) || 0) > 0,
            'Nuova riga oltre 120 caratteri: ' + e.path + ':' + e.line
        );
        allowed.set(k, allowed.get(k) - 1);
    }
}
console.log(
    'Formattazione verificata:',
    paths.length,
    'file; eccezioni oltre 120:',
    current.length
);
