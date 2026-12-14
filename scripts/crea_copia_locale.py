"""Genera la copia offline dai soli cataloghi JSON pubblici, senza rete."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = {
    "foto": "foto.json",
    "stampa": "stampa.json",
    "attivita": "attivita.json",
    "documenti": "documenti.json",
    "lettere": "lettere.json",
    "webNews": "web-news.json",
}


def render(root=ROOT):
    cataloghi = {
        key: json.loads((root / "data" / name).read_text(encoding="utf-8"))
        for key, name in FILES.items()
    }
    return (
        "/* Cataloghi locali generati automaticamente. NON MODIFICARE A MANO. */\n"
        "window.UDCLocalData = "
        + json.dumps(cataloghi, ensure_ascii=False, indent=4)
        + ";\n"
    )


def generate(root=ROOT, destination=None, *, check=False):
    from valida_pubblicazione import validate

    if validate(root):
        raise ValueError("Cataloghi pubblici non validi: copia locale bloccata.")
    target = destination or root / "js" / "dati-locali.js"
    text = render(root)
    if check:
        return target.is_file() and target.read_text(encoding="utf-8") == text
    target.write_text(text, encoding="utf-8")
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verifica senza scrivere")
    args = parser.parse_args()
    if not generate(check=args.check):
        raise SystemExit("Copia locale non aggiornata: eseguire scripts/crea_copia_locale.py")
    print("Copia locale coerente." if args.check else "Copia locale aggiornata.")


if __name__ == "__main__":
    main()
