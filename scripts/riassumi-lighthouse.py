"""Estrae le misure di laboratorio Lighthouse, non dati CrUX reali."""
from pathlib import Path
import json
import sys

source = Path(sys.argv[1])
target = Path(sys.argv[2])
rows = []
for path in sorted(source.glob("lh-*.json")):
    data = json.loads(path.read_text(encoding="utf-8"))
    if data.get("runtimeError"):
        raise RuntimeError(data["runtimeError"])
    audits = data["audits"]
    rows.append({
        "scenario": path.stem,
        "scores": {k: v.get("score") for k, v in data["categories"].items()},
        "LCP_ms": audits["largest-contentful-paint"].get("numericValue"),
        "CLS": audits["cumulative-layout-shift"].get("numericValue"),
        "TBT_ms": audits["total-blocking-time"].get("numericValue"),
        "FCP_ms": audits["first-contentful-paint"].get("numericValue"),
        "note": "Misure di laboratorio; TBT non è INP reale."
    })
assert len(rows) == 6
target.write_text(json.dumps(rows, indent=2) + "\n", encoding="utf-8")
print(json.dumps(rows, indent=2))
