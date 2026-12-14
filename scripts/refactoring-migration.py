"""Riproduce il refactoring conservativo sul ramo di verifica; non tocca i cataloghi."""
from pathlib import Path
import re
import json
import shutil
import hashlib
import subprocess

root = Path.cwd()
def read(p): return Path(p).read_text(encoding="utf-8")
def write(p,s):
    Path(p).parent.mkdir(parents=True, exist_ok=True)
    Path(p).write_text(s,encoding="utf-8")
def replace(p, old, new):
    s=read(p)
    assert old in s, "Base inattesa: "+p
    write(p,s.replace(old,new,1))

assert Path('manutenzione.attiva').is_file()
assert not Path('js/pagine.js').exists()
write('scripts/crea_copia_locale.py','''"""Genera la copia offline dai soli cataloghi JSON pubblici, senza rete."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = {
    "foto": "foto.json",
    "stampa": "stampa.json",
    "attivita": "attivita.json",
    "documenti": "documenti.json",
    "lettere": "lettere.json",
    "webNews": "web-news.json",
}


def render(root=ROOT):
    cataloghi = {
        key: json.loads((root / "data" / name).read_text(encoding="utf-8"))
        for key, name in FILES.items()
    }
    return (
        "/* Cataloghi locali generati automaticamente. NON MODIFICARE A MANO. */\\n"
        "window.UDCLocalData = "
        + json.dumps(cataloghi, ensure_ascii=False, indent=4)
        + ";\\n"
    )


def generate(root=ROOT, destination=None, *, check=False):
    from valida_pubblicazione import validate

    if validate(root):
        raise ValueError("Cataloghi pubblici non validi: copia locale bloccata.")
    target = destination or root / "js" / "dati-locali.js"
    text = render(root)
    if check:
        return target.is_file() and target.read_text(encoding="utf-8") == text
    target.write_text(text, encoding="utf-8")
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verifica senza scrivere")
    args = parser.parse_args()
    if not generate(check=args.check):
        raise SystemExit("Copia locale non aggiornata: eseguire scripts/crea_copia_locale.py")
    print("Copia locale coerente." if args.check else "Copia locale aggiornata.")


if __name__ == "__main__":
    main()
''')
s=read('scripts/aggiorna_notizie.py'); a=s.index('def salva_snapshot(payload):'); b=s.index('\n\ndef main():',a)
s=s[:a]+'''def salva_snapshot(payload):
    """Compatibilità con i workflow esistenti: il JSON è la fonte ufficiale."""
    from crea_copia_locale import generate

    if json.loads(OUTPUT.read_text(encoding='utf-8')) != payload:
        raise ValueError('Salvare prima il catalogo web-news.json.')
    generate(ROOT)
'''+s[b:]; write('scripts/aggiorna_notizie.py',s)
replace('scripts/prepara_sito_pubblico.py','    editorial_fallback(publications, DEST)','''    from crea_copia_locale import generate as generate_local
    generate_local(ROOT, DEST / "js" / "dati-locali.js")
    editorial_fallback(publications, DEST)
    # Versiona tutte le risorse sulla base dei file effettivamente pubblicati.
    from versiona_risorse import version_assets
    version_assets(DEST)''')
write('scripts/versiona_risorse.py',r'''"""Aggiorna i riferimenti locali JS/CSS con l'impronta Git del contenuto."""
import hashlib
import re
from pathlib import Path

PATTERN = re.compile(r"((?:src|href)=[\"'])([^\"'?#]+\.(?:js|css))(?:\?v=[^\"'#]*)?([\"'])", re.I)


def version_assets(root: Path, check=False):
    changed = []
    for page in sorted(root.glob("*.html")):
        original = page.read_text(encoding="utf-8")

        def replace(match):
            prefix, path, suffix = match.groups()
            if re.match(r"(?:[a-z]+:|/)", path, re.I):
                return match.group(0)
            target = page.parent / path
            if not target.is_file():
                return match.group(0)
            content = target.read_bytes()
            blob = f"blob {len(content)}\0".encode() + content
            digest = hashlib.sha1(blob).hexdigest()[:12]
            return f"{prefix}{path}?v={digest}{suffix}"

        updated = PATTERN.sub(replace, original)
        if updated != original:
            changed.append(page.name)
            if not check:
                page.write_text(updated, encoding="utf-8")
    return changed


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    changed = version_assets(Path.cwd(), check=args.check)
    for name in changed:
        print(name)
    if args.check and changed:
        raise SystemExit(1)
''')
write('scripts/version-assets.mjs',""" /** Comando compatibile con le istruzioni precedenti; unica logica in versiona_risorse.py. */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./versiona_risorse.py', import.meta.url));
const python = process.platform === 'win32' ? 'python' : 'python3';
const result = spawnSync(python, [script, ...process.argv.slice(2)], { stdio: 'inherit' });
if (result.error) {
    console.error('Impossibile eseguire Python:', result.error.message);
}
process.exitCode = result.status ?? 1;
""".lstrip())
# Estrai i moduli con gli stessi confini del progetto verificato.
s=read('js/sito.js')
a=s.index('    // Ricerca globale:'); b=s.index("    if (page === 'comunicati')",a)
search=s[a:b]; write('js/ricerca.js','''/* Ricerca globale nei cataloghi pubblici. */
window.UDCInitSearch = function ({ d, safeUrl, archiveDate, eventId, safeDocumentName, books, profiles, fotoArchivio, asset, program, programUrl, groups, civicSources, civicPage, content }) {
    'use strict';
'''+search+'};\n'); s=s[:a]+'''    window.UDCInitSearch({ d, safeUrl, archiveDate, eventId, safeDocumentName, books, profiles, fotoArchivio, asset, program, programUrl, groups, civicSources, civicPage, content });
'''+s[b:]
a=s.index('    // Dissolvenza automatica.'); b=s.index('\n})();',a); carousel=s[a:b]
write('js/caroselli.js',"/* Slideshow e lightbox: controlli, tastiera e movimento ridotto. */\nwindow.UDCInitPhotos = function (fotoHome) {\n    'use strict';\n"+carousel+'\n};\n')
s=s[:a]+'    window.UDCInitPhotos(fotoHome);'+s[b:]
a=s.index('// Filtri delegati:'); write('js/filtri-archivio.js',"/* Filtri delegati per gli archivi documentali. */\n(() => {\n    'use strict';\n"+s[a:]+'\n})();\n'); s=s[:a]
a=s.index('    const safeUrl = value =>'); b=s.index('    // Le due sezioni',a)
s=s[:a]+"    const safeUrl = value => window.UDCUtils.validateUrl(value, { base: location.href, protocols: ['https:', 'http:'] });\n"+s[b:]
write('js/sito.js',s)
s=read('js/gestione-notizie.js'); a=s.index('    const safeUrl = s =>'); b=s.index('    const fileApi',a)
write('js/gestione-notizie.js',s[:a]+"    const safeUrl = value => window.UDCUtils.validateUrl(clean(value), { protocols: ['https:'] });\n"+s[b:])
s=read('js/utilita.js'); a=s.index('    safeUrl(value,')
s=s[:a]+'''    // Policy esplicita: nessun URL relativo nel CMS; HTTP ammesso solo dove previsto.
    validateUrl(value, { base, protocols = ['https:'] } = {}) {
        try {
            const raw = String(value ?? '').trim();
            if (!raw) return '';
            const url = base === undefined ? new URL(raw) : new URL(raw, base);
            return protocols.includes(url.protocol) ? url.href : '';
        } catch {
            return '';
        }
    },
'''+s[a:]; write('js/utilita.js',s)
# Layout statico comune.
for tag in ('header','footer'):
    pattern=re.compile(r'<'+tag+r'\b[^>]*>.*?</'+tag+r'>',re.S)
    fragment=pattern.search(read('index.html'))[0]
    write('modelli/'+tag+'.html',fragment+'\n')
    for p in Path('.').glob('*.html'):
        t=read(p)
        if 'static-shell' not in t: continue
        m=pattern.search(t)
        assert re.sub(r'\s+',' ',m[0])==re.sub(r'\s+',' ',fragment)
        t=t[:m.start()]+f'<!-- LAYOUT:{tag}:START -->'+m[0]+f'<!-- LAYOUT:{tag}:END -->'+t[m.end():]
        write(p,t)
write('scripts/aggiorna_layout.py','''"""Sincronizza header/footer HTML di riserva; preserva i contenuti delle pagine."""
import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def sync(root=ROOT, check=False):
    changed = []
    for path in sorted(root.glob("*.html")):
        original = path.read_text(encoding="utf-8")
        if "static-shell" not in original:
            continue
        text = original
        for tag in ("header", "footer"):
            start = f"<!-- LAYOUT:{tag}:START -->"
            end = f"<!-- LAYOUT:{tag}:END -->"
            fragment = (root / "modelli" / f"{tag}.html").read_text(encoding="utf-8").rstrip("\\n")
            pattern = re.escape(start) + r".*?" + re.escape(end)
            text, count = re.subn(pattern, lambda _: start + fragment + end, text, flags=re.S)
            if count != 1:
                raise ValueError(f"Marcatori {tag} mancanti o duplicati: {path.name}")
        if original != text:
            changed.append(path.name)
            if not check:
                path.write_text(text, encoding="utf-8")
    return changed


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    changed = sync(check=args.check)
    print("Layout:", ", ".join(changed) or "coerente")
    if args.check and changed:
        raise SystemExit(1)
''')
for p in Path('.').glob('*.html'):
    t=read(p)
    if 'src="js/sito.js' in t:
        t=re.sub(r'(<script[^>]*src="js/sito\.js)',lambda m: ''.join(f'<script defer src="js/{x}.js"></script>\n  ' for x in ('pagine','ricerca','caroselli','filtri-archivio'))+m[0],t,count=1)
    if p.name=='gestione-notizie.html':
        t=t.replace('<script defer="" src="js/gestione-notizie.js','<script defer src="js/utilita.js"></script>\n  <script defer="" src="js/gestione-notizie.js')
    write(p,t)
# Mantieni la cascata e rimuovi una sola regola identica.
s=read('css/stile.css')
repeated='/* Archivio comunicati: raggruppamento cronologico per mese */\n.archive-month { margin: 1.8rem 0 .75rem; padding-bottom: .45rem; border-bottom: 1px solid #d8e0eb; text-transform: capitalize; color: #16395d; font-size: 1.15rem; }\n\n'
assert s.count(repeated)==2
s=s.replace(repeated,'',1)
markers=['/* SUPER PREMIUM ELITE · Home', '/* Identità e radici', '/* Navigazione accessibile 2026:']
positions=[0]+[s.index(m) for m in markers]+[len(s)]
cssfiles=['stile.css','home-e-componenti.css','pagine.css','navigazione-e-archivi.css']
for i,name in enumerate(cssfiles): write('css/'+name,s[positions[i]:positions[i+1]])
for p in Path('.').glob('*.html'):
    t=read(p)
    if 'css/stile.css' in t:
        t=re.sub(r'(<link\b[^>]*href="css/stile\.css[^>]*>)',lambda m:m[0]+''.join(f'\n  <link href="css/{x}" rel="stylesheet"/>' for x in cssfiles[1:]),t,count=1)
        write(p,t)
subprocess.run(['node','scripts/refactoring-migration.cjs'],check=True)
s=read('js/ricerca.js')
# Il file prodotto dal formatter non conserva il commento di testa originale.
s=s.replace('window.UDCInitSearch =',"'use strict';\nwindow.UDCInitSearch =",1).replace("    'use strict';\n",'',1)
write('js/ricerca.js',s)
s=read('js/utilita.js')
a=s.index('    safeUrl(value,'); b=s.index('    formatDate(value)',a)
s=s[:a]+'''    safeUrl(value, allowRelative = false) {
        const raw = String(value || '').trim();
        const protocols = ['https:'];
        if (allowRelative) {
            protocols.push('http:');
            // Mantiene il supporto ai collegamenti locali senza accettare //host in file://.
            if (raw && !raw.startsWith('//')) {
                protocols.push('file:');
            }
        }
        return window.UDCUtils.validateUrl(raw, {
            base: window.location.href,
            protocols
        });
    },
'''+s[b:]
write('js/utilita.js',s)
# Verifica esatta degli asset stabili, già confrontati nella copia ZIP.
expected = {
    'css/stile.css':'a024fe79b972da8c88dfd28de0a94eeaf94df1e1ccdf67157bf9f5a4e80de1d9',
    'css/home-e-componenti.css':'9929648c09d21bf956a4ebd0f1d0dcf7cefc21e65235dd6f22e5ac93328d6f6e',
    'css/pagine.css':'eaa74aa2e5b47c8e4f6e8e1dbd1aed98c00d157005da8410c7a0ea562d2cf026',
    'css/navigazione-e-archivi.css':'fb497b2216c10ebc83e6a516e6a382f873cc516c0e312cc04e4123ae776a55e0',
    'js/sito.js':'1f40527e3a9f8671c0d199abbc0ca5669d41a151ec1b12a7981ad117f196d233',
    'js/pagine.js':'63d1fa8d1fe29db6c44e2cb250248475c0543bc680a84f64965ebb3b07cf6f08',
    'js/ricerca.js':'d19e8788d19d39d7c1a69013e57be6b20c4984314f3987b474ca03d8b5322ee9',
    'js/utilita.js':'c6b72a52f776ab0d26013dcb0b526474a653b82e4831eb037109db99a0aa1df6',
    'js/caroselli.js':'b8c4d4e4828d7edb6a5f53288d8069bdc14f1267d850e2eb59c82b507675dbfb',
    'js/filtri-archivio.js':'775c99d5848e747cfb2e5dad8d3cf4abda20c79dd65fa95511aa8342cf23efd1',
    'js/gestione-notizie.js':'6b3a450a4774541928c2b7a76bba87f5075a0038937114a3025171093e8b2917',
}
for path, digest in expected.items():
    assert hashlib.sha256(Path(path).read_bytes()).hexdigest()==digest, 'Divergenza asset: '+path
# Aggiorna i test, senza indebolire le verifiche di pubblicazione.
replace('tests/test_archivio_lettere.py',"    assert json.loads((ROOT/'data/lettere.json').read_text()) == []",'''    rows = json.loads((ROOT/'data/lettere.json').read_text(encoding='utf-8'))
    assert isinstance(rows, list)
    for row in rows:
        assert row['pubblica'] is True and row['verifica_privacy'] is True
        assert (ROOT/'lettere'/str(row['anno'])/row['file']).is_file()''')
replace('tests/test_archivio_lettere.py',"    assert \"documentCards(d.lettere || [], 'lettera')\" in js",'''    pages = (ROOT / "js/pagine.js").read_text(encoding="utf-8")
    assert "documentCards(d.lettere || [], 'lettera')" in pages''')
replace('tests/test_archivio_pubblico_riservato.py',"def test_catalogo_inizialmente_vuoto():\n    assert json.loads((ROOT / 'data/lettere.json').read_text(encoding='utf-8')) == []",'''def test_catalogo_solo_lettere_approvate():
    rows = json.loads((ROOT / 'data/lettere.json').read_text(encoding='utf-8'))
    assert isinstance(rows, list)
    for row in rows:
        assert row.get('pubblica') is True
        assert row.get('verifica_privacy') is True
        if row.get('file_risposta'):
            assert row.get('risposta_pubblicabile') is True
            assert row.get('verifica_privacy_risposta') is True''')
replace('tests/test_privacy_e_contatti.py',"(ROOT / 'js/sito.js').read_text()", "(ROOT / 'js/pagine.js').read_text()")
write('tests/test_copia_locale.py','''"""Il catalogo offline deriva da tutte le fonti pubbliche, incluse le lettere."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from crea_copia_locale import FILES, render


def test_cataloghi_offline_completi():
    text = render(ROOT)
    payload = json.loads(text.split('window.UDCLocalData = ', 1)[1].rstrip('\\n;'))
    assert set(payload) == set(FILES)
    assert 'lettere' in payload
    for key, filename in FILES.items():
        expected = json.loads((ROOT / 'data' / filename).read_text(encoding='utf-8'))
        assert payload[key] == expected


def test_layout_sincronizzato():
    from aggiorna_layout import sync
    assert sync(ROOT, check=True) == []
''')
write('scripts/test-utilita.mjs',"""import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = { URL, window: { location: { href: 'https://example.test/index.html' } } };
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
""")
write('.gitignore','''# File locali e artefatti di build
__pycache__/
*.py[cod]
.pytest_cache/
node_modules/
_site/
.DS_Store
Thumbs.db
.env
.env.*
''')
write('.editorconfig','''root = true
[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = space
indent_size = 4
[*.{html,json,yml,yaml}]
indent_size = 2
''')
for p in root.rglob('__pycache__'):
    if p.is_dir(): shutil.rmtree(p)
# Conserva l'interruttore già in produzione e sostituisci solo il modello.
s=read('scripts/prepara_sito_pubblico.py')
a=s.index('MAINTENANCE_HTML = '); b=s.index('\n\ndef build_maintenance():',a)
s=s[:a]+"MAINTENANCE_PAGE = ROOT / 'manutenzione' / 'pagina.html'\n"+s[b:]
old="    if DEST.exists():\n        shutil.rmtree(DEST)\n    DEST.mkdir()\n    for name in ('index.html', '404.html'):\n        (DEST / name).write_text(MAINTENANCE_HTML, encoding='utf-8')"
new="""    if DEST.is_symlink():
        raise SystemExit('Destinazione _site non valida.')
    logo = ROOT / 'assets' / 'logo.png'
    for source in (MAINTENANCE_PAGE, logo):
        if source.is_symlink() or not source.is_file():
            raise SystemExit(f'Risorsa di manutenzione non valida: {source}')
    if DEST.exists():
        shutil.rmtree(DEST)
    DEST.mkdir()
    for name in ('index.html', '404.html'):
        shutil.copy2(MAINTENANCE_PAGE, DEST / name)
    (DEST / 'assets').mkdir()
    shutil.copy2(logo, DEST / 'assets' / 'logo.png')"""
assert old in s
write('scripts/prepara_sito_pubblico.py',s.replace(old,new,1))
write('LEGGIMI-REFACTORING.md',"""# UDC Aprilia — progetto riorganizzato

La guida operativa è in docs/GUIDA-MANUTENZIONE-UNIFICATA.md. Utilizzare la build filtrata e GitHub Actions per pubblicare; non pubblicare la radice sorgente.
""")
write('docs/GUIDA-MANUTENZIONE-UNIFICATA.md',"""# UDC Aprilia — guida di manutenzione unificata

## Struttura del codice

- data/: cataloghi JSON ufficiali, non modificare a mano il JavaScript generato.
- pubblicazioni/: schede e materiali editoriali approvati.
- js/sito.js: coordinamento e caricamento dei dati.
- js/pagine.js: contenuti dinamici delle pagine.
- js/ricerca.js, js/caroselli.js, js/filtri-archivio.js: moduli funzionali.
- js/utilita.js: utilità condivise e policy URL.
- modelli/: header e footer di riserva, sincronizzati da scripts/aggiorna_layout.py.
- css/stile.css, home-e-componenti.css, pagine.css, navigazione-e-archivi.css: fogli in ordine di cascata, non invertirli.
- scripts/ e tests/: generazione, validazione e collaudo.

## Aggiornamenti

Eseguire dalla radice:

    python scripts/aggiorna_cartelle.py
    python scripts/crea_copia_locale.py
    python scripts/aggiorna_layout.py
    python scripts/versiona_risorse.py

Verificare con pytest, node scripts/check-site.mjs e node scripts/test-utilita.mjs.
La build python scripts/prepara_sito_pubblico.py pubblica solo materiali ammessi in _site.
Non eliminare foto o PDF senza verificare riferimenti e collegamenti storici.
I moduli JavaScript classici defer mantengono il funzionamento file://.

## Manutenzione temporanea

Il solo interruttore è il file manutenzione.attiva già presente nel repository.
Crearlo e ripubblicare per oscurare, eliminarlo e ripubblicare per ripristinare.
Il modello istituzionale è manutenzione/pagina.html.
Non caricare materiali riservati nel repository pubblico.
""")
write('docs/RAPPORTO-REFACTORING.md',"""# Refactoring conservativo

Il codice principale è stato separato in moduli; il CSS conserva la cascata originaria e perde una regola identica. I dati correnti del repository sono preservati e le copie locali vengono rigenerate. Le immagini duplicate restano disponibili per non interrompere collegamenti pubblicati. Il ramo di verifica esegue test Python, controlli URL, build normale e manutenzione e collaudo browser. Consultare l'esito effettivo delle GitHub Actions prima del merge.
""")
# Inventario delle immagini identiche, senza rimozione dei file.
groups={}
for p in sorted(Path('assets').rglob('*')):
    if p.is_file():
        groups.setdefault(hashlib.sha256(p.read_bytes()).hexdigest(), []).append(p.as_posix())
write('docs/MAPPA-FOTO-DUPLICATE.json',json.dumps([{'sha256':k,'files':v} for k,v in groups.items() if len(v)>1],ensure_ascii=False,indent=2)+'\n')
# Le fonti correnti sono authoritative, non si copia il catalogo obsoleto dello ZIP.
for script in ('aggiorna_cartelle.py','crea_copia_locale.py','aggiorna_layout.py','versiona_risorse.py'):
    subprocess.run(['python','scripts/'+script],check=True)
print('Migrazione riprodotta; asset principali identici allo ZIP verificato.')
