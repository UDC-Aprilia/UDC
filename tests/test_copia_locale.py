"""Il catalogo offline deriva da tutte le fonti pubbliche, incluse le lettere."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from crea_copia_locale import FILES, render


def test_cataloghi_offline_completi():
    text = render(ROOT)
    payload = json.loads(text.split('window.UDCLocalData = ', 1)[1].rstrip('\n;'))
    assert set(payload) == set(FILES)
    assert 'lettere' in payload
    for key, filename in FILES.items():
        expected = json.loads((ROOT / 'data' / filename).read_text(encoding='utf-8'))
        assert payload[key] == expected


def test_layout_sincronizzato():
    from aggiorna_layout import sync
    assert sync(ROOT, check=True) == []
