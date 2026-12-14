"""Raccoglie le note storiche senza modificare i contenuti originali."""
from pathlib import Path
import shutil

ROOT = Path.cwd()
archive = ROOT / "docs" / "storico"
archive.mkdir(parents=True, exist_ok=True)
prefixes = (
    "AGGIORNAMENTO", "CORREZIONE", "GUIDA", "ISTRUZIONI", "LEGGIMI",
    "NOTE", "REPORT", "VERIFICA"
)
moved = []
for path in sorted(ROOT.iterdir()):
    if not path.is_file() or path.suffix.lower() not in {".md", ".txt"}:
        continue
    if not path.name.startswith(prefixes) or path.name == "LEGGIMI-REFACTORING.md":
        continue
    target = archive / path.name
    assert not target.exists(), target
    shutil.move(path, target)
    moved.append(path.name)
index = [
    "# Archivio storico delle guide e revisioni", "",
    "Documenti conservati nel contenuto originale. Le istruzioni attuali sono nella",
    "[guida unificata](../GUIDA-MANUTENZIONE-UNIFICATA.md).", "",
    "I collegamenti relativi interni alle vecchie guide possono riferirsi alla radice originaria.", ""
]
index += [f"- [{name}]({name})" for name in moved]
(archive / "INDICE.md").write_text("\n".join(index) + "\n", encoding="utf-8")
(ROOT / "LEGGIMI.txt").write_text(
    "UDC Aprilia — guida aggiornata\n"
    "Consultare docs/GUIDA-MANUTENZIONE-UNIFICATA.md.\n"
    "Le istruzioni precedenti sono conservate in docs/storico/INDICE.md.\n",
    encoding="utf-8"
)
guide = ROOT / "docs" / "GUIDA-MANUTENZIONE-UNIFICATA.md"
text = guide.read_text(encoding="utf-8")
text += """
## Qualità del codice e seconda fase

- js/configurazione.js contiene il menu e le fonti istituzionali.
- La logica condivisa di codifica Base64 e formattazione delle date è in js/utilita.js.
- Le istruzioni JavaScript sono formattate con Prettier (4 spazi, obiettivo 100 caratteri).
- Le eccezioni oltre 120 caratteri sono inventariate in docs/qualita/ECCEZIONI-RIGHE.json.
- I cataloghi generati sono esclusi dalla formattazione manuale: usare i generatori esistenti.
- Le variabili CSS comuni sono in css/stile.css; gli override intenzionali restano nell'ordine originario.
- Per controllare le fotografie identiche usare scripts/verifica-foto.py. Gli alias storici restano
  disponibili, poiché GitHub Pages non offre redirect binari trasparenti per gli indirizzi delle foto.
- Per ripetere il controllo di formattazione installare Prettier 3.6.2 e usare
  node scripts/verifica-qualita.mjs. Non aggiornare le eccezioni senza giustificazione.
- Per i documenti storici consultare docs/storico/INDICE.md.
- Il confronto grafico automatizzato usa Chromium a due larghezze e confronta le build filtrate;
  il rapporto include controlli di accessibilità e misure indicative delle risorse.
"""
guide.write_text(text, encoding="utf-8")
