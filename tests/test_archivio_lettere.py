import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def test_archivio_lettere():
    assert (ROOT/'archivio-lettere.html').is_file()
    assert (ROOT/'data/lettere.json').is_file()
    rows = json.loads((ROOT/'data/lettere.json').read_text(encoding='utf-8'))
    assert isinstance(rows, list)
    for row in rows:
        assert row['pubblica'] is True and row['verifica_privacy'] is True
        assert (ROOT/'lettere'/str(row['anno'])/row['file']).is_file()
    assert all((ROOT/'lettere'/y).is_dir() for y in ('2025','2026'))
    js = (ROOT/'js/sito.js').read_text()
    pages = (ROOT / "js/pagine.js").read_text(encoding="utf-8")
    assert "documentCards(d.lettere || [], 'lettera')" in " ".join(pages.split())
    assert "['lettere.json', 'lettere', 'lettere']" in " ".join(js.split())
    assert 'Lettere istituzionali' in js
