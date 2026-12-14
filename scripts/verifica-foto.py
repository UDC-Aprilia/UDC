"""Inventario SHA-256: non eliminare gli alias pubblici di immagini identiche."""
from collections import defaultdict
from hashlib import sha256
from pathlib import Path
import argparse
import json

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "qualita" / "FOTO-ALIAS.json"


def inventory():
    groups = defaultdict(list)
    for path in sorted((ROOT / "assets").rglob("*")):
        if path.is_file() and path.suffix.lower() in {
            ".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif", ".ico"
        }:
            groups[sha256(path.read_bytes()).hexdigest()].append(path)
    return [
        {
            "sha256": digest,
            "canonical": paths[0].relative_to(ROOT).as_posix(),
            "aliases": [p.relative_to(ROOT).as_posix() for p in paths[1:]],
            "bytes_per_file": paths[0].stat().st_size,
        }
        for digest, paths in sorted(groups.items())
        if len(paths) > 1
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    data = inventory()
    if args.check:
        # Gli indirizzi già inventariati devono continuare a servire gli stessi byte.
        for group in json.loads(OUT.read_text(encoding="utf-8")):
            for name in [group["canonical"], *group["aliases"]]:
                assert sha256((ROOT / name).read_bytes()).hexdigest() == group["sha256"], name
    else:
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Gruppi identici: {len(data)}; alias: {sum(len(g['aliases']) for g in data)}")


if __name__ == "__main__":
    main()
