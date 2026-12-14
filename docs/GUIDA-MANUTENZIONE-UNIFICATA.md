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

Il solo interruttore è il file manutenzione.attiva nella radice del repository.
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

## Esiti e limiti del perfezionamento

Il rapporto del confronto è in docs/qualita/CONFRONTO-BROWSER.json.
Sono stati verificati 34 scenari, con zero differenze di pixel rilevate e zero nuove regressioni.
Il controllo automatico ha rilevato problemi di contrasto preesistenti in Home e Notizie.
Non equivale a una certificazione WCAG. Le risorse compresse misurate aumentano mediamente
di circa il 3,8%; i tempi di caricamento sono indicativi e non misurati sul sito in produzione.
Le eccezioni residue al limite di 120 caratteri sono registrate, non tutte inevitabili.
I nomi pubblici e i contratti dei moduli restano invariati per compatibilità.
Le fotografie identiche sono inventariate ma non eliminate; i vecchi URL restano validi.
I controlli permanenti sono nel workflow Controlli sito.
Per ripetere il confronto installare anche playwright@1.56.1, axe-core@4.10.3,
pngjs@7.0.0 e pixelmatch@7.1.0, predisporre due build locali e passare i rispettivi
URL a node scripts/confronta-browser.mjs.

## Fase Premium Elite

I sorgenti JavaScript restano leggibili e versionati in Git. Il workflow di pubblicazione
ottimizza soltanto le copie in _site/js con Terser 5.44.1, senza rinominare identificatori
né attivare compressioni semantiche. Il versionamento delle risorse viene ricalcolato
sull'artefatto finale. La modalità manutenzione non contiene JavaScript da ottimizzare.

I controlli permanenti eseguono il collaudo funzionale sia sui sorgenti sia sulla build
ottimizzata e l'audit automatico WCAG 2.2 AA su 17 pagine a due larghezze.
I rapporti Premium Elite sono in docs/qualita/PREMIUM-*.json. Risultato del collaudo:
34 scenari, zero violazioni automatiche e zero overflow orizzontali; 38 segnalazioni
non conclusive richiedono verifica manuale. Non è una certificazione di conformità WCAG.
Il contrasto dei testi secondari e le aree interattive del carosello sono stati corretti.
La riduzione misurata del JavaScript è del 29,8% in byte e dell'8,1% in gzip;
non si tratta di misure dei tempi di caricamento effettivi degli utenti.
La soglia indicativa di 120 caratteri resta in vigore, con le eccezioni documentate.

## Fase Premium Elite Excellence

Le dipendenze di sviluppo sono dichiarate in package.json e bloccate in package-lock.json.
Usare Node.js 24 e npm ci --ignore-scripts --no-audit. Non pubblicare node_modules,
package.json, il lockfile o i rapporti tecnici. I workflow usano Terser 5.51.4 e
Lighthouse 13.8.0; l'audit npm del collaudo ha rilevato zero vulnerabilità note.
Il controllo permanente blocca le vulnerabilità alte o critiche.

La build pubblica ottimizzata riutilizza lo snapshot degli stessi cataloghi JSON,
generato ad ogni pubblicazione. Le copie restituite ai moduli sono indipendenti.
La versione sorgente continua a supportare i cataloghi via rete e il funzionamento locale.
Dopo l'aggiornamento dei cataloghi è necessaria una nuova pubblicazione per vedere
lo snapshot aggiornato. Non riutilizzare l'artefatto di una build precedente.
I PNG pubblicati vengono ricompressi senza modificare pixel, filtri o metadati;
gli originali e gli URL rimangono invariati. JPEG e WebP non sono modificati.
La sitemap contiene le 17 pagine HTML indicizzabili. privacy.html rimane un
reindirizzamento al PDF originale, verificato separatamente.

### Risultati del collaudo

Consultare docs/qualita/EXCELLENCE-*.json. Risultati della build del 14 dicembre 2026:
43 eccezioni al limite di 120 caratteri (prima 77), nessun blocco identico rilevato
dal controllo euristico, 153 scenari multibrowser, 34 confronti grafici a pixel
identici, zero violazioni automatiche WCAG e zero errori SEO statici.
Tre PNG ottimizzati: 3.924.094 -> 3.522.313 byte.
Lighthouse 13.8.0: 99–100/100 nelle prestazioni delle tre pagine analizzate a
due profili; accessibilità, SEO e best practices 100/100. Sono test di laboratorio,
non misure di campo né certificazioni. I risultati di versioni Lighthouse diverse
non sono direttamente comparabili.

Il workflow Controlli sito verifica formattazione, duplicazioni esatte, sicurezza,
SEO, immagini, tastiera e tre motori browser. Il collaudo Lighthouse è ripetibile
con scripts/riassumi-lighthouse.py e i rapporti sono conservati nel repository.

### Verifiche manuali ancora necessarie

- Contrasto: esaminare i 34 gruppi non conclusivi in EXCELLENCE-WCAG.json,
  considerando sfondi, gradienti, stati interattivi e fotografie.
- Lettori vocali: verificare NVDA con Firefox e VoiceOver con Safari, leggendo
  navigazione, titoli, ricerca, carosello, filtri, dialoghi e documenti PDF.
- Verificare zoom al 200% e al 400%, modalità ad alto contrasto e percorsi
  completi con tastiera, compresa la restituzione del focus.
- Core Web Vitals: misurare LCP, INP e CLS al 75° percentile con dati reali
  sufficienti, distinti per mobile e desktop. TBT non equivale a INP.
- Rivedere periodicamente la disponibilità e l'attendibilità dei link esterni.
  Il controllo SEO statico non verifica la raggiungibilità remota.
