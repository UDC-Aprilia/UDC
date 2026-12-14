"""Ottimizza esclusivamente le copie PNG pubblicate, conservando tutti i chunk non IDAT."""
from pathlib import Path
import struct
import zlib
import json
import argparse

SIGNATURE = b"\x89PNG\r\n\x1a\n"


def chunk(kind, data):
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))


def optimize(original):
    if not original.startswith(SIGNATURE):
        raise ValueError("Firma PNG non valida")
    pos = len(SIGNATURE)
    chunks = []
    while pos < len(original):
        size = struct.unpack_from(">I", original, pos)[0]
        end = pos + 12 + size
        kind = original[pos + 4:pos + 8]
        data = original[pos + 8:pos + 8 + size]
        if end > len(original) or chunk(kind, data) != original[pos:end]:
            raise ValueError("Chunk PNG non valido")
        chunks.append((kind, data))
        pos = end
    # APNG e file non standard restano identici.
    if any(k in {b"acTL", b"fdAT", b"fcTL"} for k, _ in chunks):
        return original
    indices = [i for i, (k, _) in enumerate(chunks) if k == b"IDAT"]
    if not indices or indices != list(range(indices[0], indices[-1] + 1)):
        return original
    raw = zlib.decompress(b"".join(chunks[i][1] for i in indices))
    packed = zlib.compress(raw, 9)
    assert zlib.decompress(packed) == raw
    # Stessi pixel, filtri, profili colore e metadati; cambia soltanto la compressione IDAT.
    candidate = SIGNATURE + b"".join(
        chunk(k, d) for k, d in (
            chunks[:indices[0]] + [(b"IDAT", packed)] + chunks[indices[-1] + 1:]
        )
    )
    return candidate if len(candidate) < len(original) else original


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    root = Path("_site")
    assert (root / "index.html").is_file() and not root.is_symlink()
    rows = []
    for path in sorted(root.rglob("*.png")):
        assert path.is_file() and not path.is_symlink()
        original = path.read_bytes()
        updated = optimize(original)
        if updated != original:
            path.write_bytes(updated)
        rows.append({"path": path.relative_to(root).as_posix(), "before": len(original), "after": len(updated)})
    result = {
        "files": rows,
        "before": sum(x["before"] for x in rows),
        "after": sum(x["after"] for x in rows),
        "changed": sum(x["before"] != x["after"] for x in rows)
    }
    if args.report:
        args.report.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in result.items() if k != "files"}))


if __name__ == "__main__":
    main()
