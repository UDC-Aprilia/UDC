# UDC Aprilia — guida di manutenzione unificata

## Struttura del codice

- data/: cataloghi JSON ufficiali, non modificare a mano il JavaScript generato.
- pubblicazioni/: schede e materiali editoriali approvati.
- js/sito.js: coordinamento e caricamento dei dati.
- js/pagine.js: contenuti dinamici delle pagine.
- js/ricerca.js, js/caroselli.js, js/filtri-archivio.js: moduli funzionali.
- js/utilita.js: utilità condivise e policy URL.
- modelli/: header e footer di riserva, sincronizzati da scripts/aggiorna_layout.py.
- css/stile.css, home-e-componenti.css, pagine.css, navigazione-e-archivi.css: fogli in ordine di cascata, non invertirli.
- scripts/ e tests/: generazione, validazione e collaudo.

## Aggiornamenti

Eseguire dalla radice:

    python scripts/aggiorna_cartelle.py
    python scripts/crea_copia_locale.py
    python scripts/aggiorna_layout.py
    python scripts/versiona_risorse.py

Verificare con pytest, node scripts/check-site.mjs e node scripts/test-utilita.mjs.
La build python scripts/prepara_sito_pubblico.py pubblica solo materiali ammessi in _site.
Non eliminare foto o PDF senza verificare riferimenti e collegamenti storici.
I moduli JavaScript classici defer mantengono il funzionamento file://.

## Manutenzione temporanea

Il solo interruttore è il file manutenzione.attiva già presente nel repository.
Crearlo e ripubblicare per oscurare, eliminarlo e ripubblicare per ripristinare.
Il modello istituzionale è manutenzione/pagina.html.
Non caricare materiali riservati nel repository pubblico.
