import json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def test_approvazione_esplicita():
    code = (ROOT / 'js/sito.js').read_text(encoding='utf-8')
    normalized = ' '.join(code.split())
    assert 'x.pubblica === true && x.verifica_privacy === true' in normalized
    assert 'x.risposta_pubblicabile === true && x.verifica_privacy_risposta === true' in normalized
    assert 'Sintesi del riscontro:' in code

def test_catalogo_solo_lettere_approvate():
    rows = json.loads((ROOT / 'data/lettere.json').read_text(encoding='utf-8'))
    assert isinstance(rows, list)
    for row in rows:
        assert row.get('pubblica') is True
        assert row.get('verifica_privacy') is True
        if row.get('file_risposta'):
            assert row.get('risposta_pubblicabile') is True
            assert row.get('verifica_privacy_risposta') is True
