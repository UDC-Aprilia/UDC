"""Controlli SEO e inventario dei collegamenti della build filtrata."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET
from bs4 import BeautifulSoup
import argparse
import json

root = Path("_site")
origin = "https://udc-aprilia.it"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("report", type=Path)
args = parser.parse_args()
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
urls = [e.text for e in ET.parse(root / "sitemap.xml").findall("s:url/s:loc", ns)]
assert len(urls) == len(set(urls)) and urls
pages = []
errors = []
external = set()
missing = []
for url in urls:
    parsed = urlsplit(url)
    assert parsed.scheme == "https" and parsed.netloc == "udc-aprilia.it"
    path = root / (unquote(parsed.path).lstrip("/") or "index.html")
    soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
    canonical = soup.select_one('link[rel="canonical"]')
    description = soup.select_one('meta[name="description"]')
    if not canonical or canonical.get("href") != url:
        errors.append(f"{path.name}: canonical incoerente")
    if not description or not description.get("content", "").strip():
        errors.append(f"{path.name}: descrizione assente")
    if not soup.title or not soup.title.get_text(strip=True):
        errors.append(f"{path.name}: titolo assente")
    robots = soup.select_one('meta[name="robots"]')
    if robots and "noindex" in robots.get("content", "").lower():
        errors.append(f"{path.name}: noindex nella sitemap")
    if soup.html.get("lang") != "it":
        errors.append(f"{path.name}: lingua non dichiarata")
    pages.append({"url": url, "title": soup.title.get_text(strip=True) if soup.title else ""})
# L'indirizzo privacy.html è un alias storico che conduce al PDF, non una pagina indicizzabile.
privacy = BeautifulSoup((root / "privacy.html").read_text(encoding="utf-8"), "html.parser")
redirect = privacy.select_one('meta[http-equiv="refresh"]')
expected = "documenti/Informativa-Privacy-UDC-Aprilia-2026.pdf"
target = root / expected
assert redirect and redirect.get("content") == "0;url=" + expected
assert target.is_file() and target.read_bytes().startswith(b"%PDF-")
assert privacy.select_one('a[href="' + expected + '"]')
assert origin + "/privacy.html" not in urls
for path in sorted(root.glob("*.html")):
    soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
    for item in soup.select("a[href], img[src], script[src], link[href]"):
        value = item.get("href") or item.get("src")
        if not value:
            continue
        p = urlsplit(value)
        if p.scheme in {"javascript", "vbscript"}:
            errors.append(f"{path.name}: URL non consentito")
        if p.scheme in {"http", "https"} and p.netloc != "udc-aprilia.it":
            external.add(value)
            continue
        if p.scheme and p.netloc != "udc-aprilia.it" or not p.path:
            continue
        if p.netloc and p.netloc != "udc-aprilia.it":
            external.add(value)
            continue
        target = root / unquote(p.path).lstrip("/") if p.path.startswith("/") else path.parent / unquote(p.path)
        if not target.exists():
            missing.append({"page": path.name, "url": value})
report = {
    "pages": pages, "errors": errors, "missingStaticLinks": missing,
    "externalLinks": sorted(external),
    "privacyRedirect": {"source": "privacy.html", "target": expected, "verified": True},
    "note": "Inventario statico; disponibilità remota e link dinamici non verificati."
}
args.report.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"SEO: {len(pages)} pagine; {len(errors)} errori; {len(missing)} riferimenti da verificare.")
assert not errors, errors
assert not missing, missing
