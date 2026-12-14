"""Sincronizza header/footer HTML di riserva; preserva i contenuti delle pagine."""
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
            fragment = (root / "modelli" / f"{tag}.html").read_text(encoding="utf-8").rstrip("\n")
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
