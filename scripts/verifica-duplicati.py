"""Inventario di blocchi identici non banali; non elimina codice automaticamente."""
from pathlib import Path
from hashlib import sha256
from collections import defaultdict
import argparse
import json
import re

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--inizializza", action="store_true")
args = parser.parse_args()
manifest = Path("docs/qualita/EXCELLENCE-DUPLICATI.json")
groups = defaultdict(list)
files = sorted(Path("js").glob("*.js")) + sorted(Path("css").glob("*.css"))
for path in files:
    if path.name in {"dati-locali.js", "pubblicazioni.js"}:
        continue
    rows = []
    for index, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        clean = re.sub(r"\s+", " ", line.strip())
        if len(clean) >= 12 and not clean.startswith(("//", "/*", "*")):
            rows.append((index, clean))
    for i in range(len(rows) - 7):
        block = "\n".join(x[1] for x in rows[i:i + 8])
        if len(block) < 260:
            continue
        key = sha256(block.encode()).hexdigest()
        groups[key].append({"path": path.as_posix(), "line": rows[i][0]})
duplicates = {key: locations for key, locations in groups.items() if len(locations) > 1}
if args.inizializza:
    manifest.write_text(json.dumps(duplicates, indent=2) + "\n", encoding="utf-8")
else:
    previous = json.loads(manifest.read_text(encoding="utf-8"))
    new = [key for key, value in duplicates.items() if len(value) > len(previous.get(key, []))]
    assert not new, "Nuovi blocchi identici da revisionare: " + ", ".join(new)
print(f"Blocchi ripetuti esatti (finestre sovrapposte): {len(duplicates)}")
