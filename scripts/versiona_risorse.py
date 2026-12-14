"""Aggiorna i riferimenti locali JS/CSS con l'impronta Git del contenuto."""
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
