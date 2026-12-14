# Oscuramento temporaneo — udc-aprilia.it

## Attivazione (repository esistente)
1. Sostituire `scripts/prepara_sito_pubblico.py` con la versione fornita e aggiungere `manutenzione.attiva` nella radice del repository (accanto a `index.html`). Non cancellare altri file. Se il repository è stato aggiornato dopo il backup, integrare la modifica anziché sovrascrivere modifiche successive.
2. Confermare le modifiche sul branch di pubblicazione (`main` o `master`). In Settings > Pages, verificare che Source sia GitHub Actions, come previsto dal progetto.
3. In Actions eseguire «Verifica e pubblica il sito» (Run workflow), se il push non lo ha già avviato. Attendere l'esito positivo di build e deploy. I workflow esistenti non vengono disabilitati.
4. Aprire il dominio, una pagina interna e un vecchio URL diretto a un PDF: la home mostra la pagina di cortesia; i vecchi URL restituiscono 404 (pagina di cortesia quando il server la utilizza).

## Riattivazione
Eliminare esclusivamente `manutenzione.attiva` dal repository, confermare la modifica ed eseguire nuovamente «Verifica e pubblica il sito». Il normale processo di validazione e costruzione torna operativo. Non occorre ripristinare lo script originale o ricaricare i documenti.

## Note
- La modalità si applica al sito pubblicato tramite il workflow GitHub Pages. Se si serve direttamente la cartella sorgente, i contenuti restano visibili; usare `_site` per le prove locali.
- Gli aggiornamenti editoriali automatici rimangono attivi. Ogni build, finché il file esiste, pubblica solo la pagina di cortesia, la pagina 404, robots.txt, CNAME e .nojekyll.
- Le pagine non sono indicizzabili (meta noindex); l'aggiornamento dei risultati di ricerca, delle cache e degli archivi esterni non è immediato. Non è un sistema di autenticazione, non rende privato un repository GitHub pubblico e non cancella copie preesistenti o la cronologia.
- Il server statico non permette di impostare liberamente uno stato HTTP 503 per la home: la home di cortesia risponde normalmente con 200 e le risorse non pubblicate con 404. Il dominio non viene modificato.
- Questa modifica non ha effettuato il deploy remoto.
