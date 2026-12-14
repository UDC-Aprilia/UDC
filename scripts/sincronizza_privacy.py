#!/usr/bin/env python3
"""Verifica il collegamento storico all'informativa ufficiale, senza riscrivere il PDF."""
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
TARGET = "documenti/Informativa-Privacy-UDC-Aprilia-2026.pdf"


class PrivacyRedirect(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refresh = False
        self.link = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "meta" and values.get("http-equiv", "").lower() == "refresh":
            self.refresh = values.get("content") == "0;url=" + TARGET
        if tag == "a" and values.get("href") == TARGET:
            self.link = True


def main():
    parser = PrivacyRedirect()
    parser.feed((ROOT / "privacy.html").read_text(encoding="utf-8"))
    assert parser.refresh and parser.link, "Collegamento privacy non valido"
    assert (ROOT / TARGET).read_bytes().startswith(b"%PDF-"), "PDF non valido"
    print("Informativa privacy: collegamento e firma PDF verificati.")


if __name__ == "__main__":
    main()
