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

## Qualità del codice e seconda fase

- js/configurazione.js contiene il menu e le fonti istituzionali.
- La logica condivisa di codifica Base64 e formattazione delle date è in js/utilita.js.
- Le istruzioni JavaScript sono formattate con Prettier (4 spazi, obiettivo 100 caratteri).
- Le eccezioni oltre 120 caratteri sono inventariate in docs/qualita/ECCEZIONI-RIGHE.json.
- I cataloghi generati sono esclusi dalla formattazione manuale: usare i generatori esistenti.
- Le variabili CSS comuni sono in css/stile.css; gli override intenzionali restano nell'ordine originario.
- Per controllare le fotografie identiche usare scripts/verifica-foto.py. Gli alias storici restano
  disponibili, poiché GitHub Pages non offre redirect binari trasparenti per gli indirizzi delle foto.
- Per ripetere il controllo di formattazione installare Prettier 3.6.2 e usare
  node scripts/verifica-qualita.mjs. Non aggiornare le eccezioni senza giustificazione.
- Per i documenti storici consultare docs/storico/INDICE.md.
- Il confronto grafico automatizzato usa Chromium a due larghezze e confronta le build filtrate;
  il rapporto include controlli di accessibilità e misure indicative delle risorse.
