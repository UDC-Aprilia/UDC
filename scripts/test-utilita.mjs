import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = {
    URL,
    structuredClone,
    window: { location: { href: 'https://example.test/index.html' } }
};
vm.createContext(context);
vm.runInContext(readFileSync('js/utilita.js', 'utf8'), context);
const { validateUrl } = context.window.UDCUtils;
assert.equal(validateUrl('https://example.test/x'), 'https://example.test/x');
assert.equal(validateUrl('http://example.test/x'), '');
assert.equal(validateUrl('javascript:alert(1)'), '');
assert.equal(validateUrl('data:text/html,test'), '');
assert.equal(validateUrl(''), '');
assert.equal(validateUrl('contatti.html'), '');
const publicPolicy = { base: 'https://example.test/index.html', protocols: ['https:', 'http:'] };
assert.equal(validateUrl('contatti.html', publicPolicy), 'https://example.test/contatti.html');
assert.equal(validateUrl('http://example.test/x', publicPolicy), 'http://example.test/x');
assert.equal(validateUrl('javascript:alert(1)', publicPolicy), '');
const { safeUrl } = context.window.UDCUtils;
assert.equal(safeUrl(''), '');
assert.equal(safeUrl('https://example.test/x'), 'https://example.test/x');
assert.equal(safeUrl('http://example.test/x'), '');
assert.equal(safeUrl('http://example.test/x', true), 'http://example.test/x');
context.window.location.href = 'file:///tmp/index.html';
assert.equal(safeUrl('foto.html', true), 'file:///tmp/foto.html');
assert.equal(safeUrl('//other.example/x', true), '');
assert.equal(safeUrl('javascript:alert(1)', true), '');
console.log('Policy URL: 16 verifiche superate');

context.window.UDCBuildSnapshot = true;
context.window.UDCLocalData = { foto: [{ titolo: 'Test' }] };
const snapshot = await context.window.UDCUtils.loadJson('foto.json', 'foto');
snapshot[0].titolo = 'Modificato';
assert.equal(context.window.UDCLocalData.foto[0].titolo, 'Test');
assert.equal((await context.window.UDCUtils.loadJson('foto.json', 'foto'))[0].titolo, 'Test');
console.log('Snapshot pubblico: copia indipendente verificata');
