window.UDCBuildPages = function (dependencies) {
    'use strict';
    const {
        archiveControls,
        archiveLinks,
        asset,
        bookCards,
        books,
        civicSection,
        council,
        d,
        directors,
        displayPomeziaFeature,
        documentCards,
        escape,
        eventCards,
        eventFeature,
        formerProfiles,
        fotoArchivio,
        fotoHome,
        heading,
        homeDots,
        homeSlides,
        leadership,
        people,
        pressCards,
        pressRelevant,
        pressTicker,
        program,
        programPublished,
        selectedEvents,
        selectedPhotos,
        selectedPress,
        territorial
    } = dependencies;
    return {
        fonti:
            heading(
                'Fonti istituzionali e trasparenza',
                'Centro di documentazione civica: collegamenti al Comune di Aprilia.'
            ) + civicSection,
        home:
            '<section class="elite-hero editorial-hero" aria-labelledby="homepage-title">' +
            '<div class="container elite-hero-grid">' +
            ('<div class="elite-copy"><div class="elite-overline"><span ' +
                'class="elite-mark"></span> UDC · APRILIA · COORDINAMENTO COMUNALE</div>') +
            ('<h1 id="homepage-title">Il coordinamento<br><em>UDC Aprilia.</em></h1><p>' +
                'Informazioni, iniziative e documenti del coordinamento comunale. Un punto ' +
                "di riferimento per seguire l'attività del partito sul territorio.</p>") +
            ('<div class="elite-actions"><a class="btn btn-elite-primary" ' +
                'href="organi.html">Il coordinamento <span aria-hidden="true">↗</span>') +
            ('</a><a class="btn btn-elite-quiet" href="eventi.html">Eventi e iniziative ' +
                '<span aria-hidden="true">→</span>') +
            ('</a></div><div class="elite-caption-line">Unione dei Democratici Cristiani ' +
                'e di Centro <span>·</span> Aprilia</div>') +
            ('</div><div class="elite-visual"><div class="elite-main-photo ' +
                'elite-slideshow" role="region" aria-roledescription="carosello" ' +
                'aria-label="Tutte le fotografie dell’archivio UDC Aprilia">' +
                `${
                    homeSlides ||
                    '<div class="elite-slide active"><img src="assets/nomina.jpg" alt="Incontro ' +
                        'del coordinamento UDC Aprilia"></div>'
                }` +
                '<div class="elite-slide-shade" aria-hidden="true">') +
            ('</div><div class="elite-slide-ui"><div class="elite-slide-text"><span ' +
                'class="elite-slide-kicker">ARCHIVIO FOTOGRAFICO</span>') +
            `<strong id="slide-caption">${escape(fotoHome[0]?.titolo || 'Il coordinamento sul territorio')}</strong>` +
            ('<a class="elite-gallery-link" href="foto.html">Guarda tutte le fotografie ' +
                '→</a></div><div class="elite-slide-controls">') +
            ('<div class="elite-dots" role="group" aria-label="Seleziona fotografia">' +
                `${homeDots}` +
                '</div><button class="elite-playpause" type="button" aria-label="Metti in ' +
                'pausa la dissolvenza" title="Metti in pausa la dissolvenza">Ⅱ</button>') +
            ('</div></div></div></div></div></section>' +
                `${
                    displayPomeziaFeature
                        ? '<section class="incontro-feature compact-event" ' +
                          'aria-labelledby="incontro-2026-title"><div class="container incontro-grid">' +
                          ('<div class="incontro-text"><div class="incontro-kicker"><span ' +
                              'class="incontro-marker" aria-hidden="true">') +
                          ('</span> APPUNTAMENTO UDC · POMEZIA</div><p class="incontro-date"><time ' +
                              'datetime="2026-11-18T18:00:00">18 NOVEMBRE 2026 · ORE 18:00</time>') +
                          ('</p><h2 id="incontro-2026-title">La politica dell’UDC: <em>i territori al ' +
                              'centro</em></h2>') +
                          ('<p class="incontro-subtitle">Dalle nostre radici il futuro delle nuove ' +
                              'generazioni</p><p class="incontro-description">Hotel Selene, Via Pontina Km ' +
                              '30, Pomezia. Informazioni e partecipanti sono disponibili nella scheda ' +
                              'dell’evento.</p>') +
                          ('<div class="incontro-actions"><a class="incontro-button" ' +
                              'href="eventi.html?anno=2026#incontro-pomezia-2026">Leggi i dettagli ' +
                              'dell\'evento <span aria-hidden="true">→</span>') +
                          ('</a></div></div><a class="incontro-poster" ' +
                              'href="assets/evento-udc-pomezia-18-novembre-2026.jpg" target="_blank" ' +
                              'rel="noopener noreferrer" aria-label="Apri la locandina originale ' +
                              'dell\'evento in una nuova scheda">') +
                          ('<img src="assets/evento-udc-pomezia-18-novembre-2026.jpg" width="605" ' +
                              'height="807" alt="Locandina ufficiale: La politica dell’UDC, i territori al ' +
                              'centro, 18 novembre 2026, Hotel Selene Pomezia" loading="lazy">') +
                          ('<span class="incontro-poster-hint">Apri la locandina originale ↗</span></a>' +
                              '</div></section>')
                        : ''
                }` +
                '<section class="prog2027-home" aria-labelledby="prog2027-home-title">') +
            ('<div class="container prog2027-home-inner"><div><span ' +
                'class="prog2027-home-label">AMMINISTRATIVE 2027 · DOCUMENTI</span>') +
            ('<h2 id="prog2027-home-title">Programma amministrativo 2027–2032</h2><p>' +
                `${
                    program
                        ? 'Il documento programmatico è disponibile: consulta la versione corrente in PDF.'
                        : 'La proposta è in fase di esame. Il documento ufficiale sarà pubblicato dopo ' +
                          'l’approvazione del Consiglio Generale UDC Aprilia.'
                }` +
                '</p>') +
            ('</div><a href="programma.html" class="prog2027-home-link" aria-label="Vai ' +
                'alla pagina del programma amministrativo 2027–2032">' +
                `${program ? 'Consulta il programma' : 'Segui il percorso'}` +
                ' <span aria-hidden="true">→</span>') +
            ('</a></div></section><section class="home-quickpaths" aria-label="Percorsi ' +
                'principali"><div class="container home-quickpaths-grid">') +
            ('<a href="rete-udc.html" class="home-quickpath"><span>RETE UDC</span><strong>' +
                'Aprilia, Latina, Lazio e nazionale</strong>') +
            ('<small>Iniziative e documenti →</small></a><a href="cultura.html" ' +
                'class="home-quickpath"><span>APRILIA · CULTURA</span>') +
            ('<strong>Identità e radici della città</strong><small>Luoghi, libri e ' +
                'memoria →</small></a>') +
            ('<a href="programma.html" class="home-quickpath"><span>AMMINISTRATIVE ' +
                '2027</span><strong>Il percorso del programma</strong>') +
            ('<small>Documenti e stato dei lavori →</small></a></div></section><section ' +
                'class="section section-white editorial-news" aria-labelledby="news-title">') +
            ('<div class="container"><div class="editorial-heading"><div><span ' +
                'class="kicker">Informazione e territorio</span>') +
            ('<h2 id="news-title">Le ultime <em>notizie.</em></h2></div><p>Le ' +
                'pubblicazioni più recenti, in ordine cronologico, con data, fonte e ' +
                'collegamento alla testata.</p>') +
            ('</div><div id="udc-home-teasers" class="udc-home-teasers" ' +
                'aria-live="polite"><p class="note">Caricamento delle notizie in ' +
                'evidenza…</p>') +
            ('</div><div class="udc-news-bottom"><span class="udc-news-bottom-label">' +
                'ESPLORA</span><a class="text-link udc-news-all-link" href="notizie.html">' +
                "Apri l'osservatorio: tutte le aree →</a>") +
            ('<a class="text-link" href="eventi.html">Eventi →</a><a class="text-link" ' +
                'href="comunicati.html">Rassegna stampa →</a>') +
            ('</div></div></section><section class="home-coordination-strip"><div ' +
                'class="container"><div>') +
            ('<span class="kicker">Il coordinamento</span><h2>Organizzazione e ' +
                'responsabilità</h2><p>Scopri gli organi del coordinamento, i referenti e la ' +
                'documentazione comunale.</p>') +
            ('</div><a class="text-link" href="organi.html">Conosci la struttura →</a>' +
                '</div></section><section class="editorial-membership" ' +
                'aria-labelledby="membership-title">') +
            ('<div class="container editorial-membership-inner"><div><span ' +
                'class="editorial-membership-kicker">Informazioni sul tesseramento</span>') +
            ('<h2 id="membership-title">Modalità di adesione</h2><p>Consulta la ' +
                'documentazione ufficiale UDC e le istruzioni per concordare la consegna ' +
                'della domanda al coordinamento di Aprilia.</p>') +
            ('</div><a href="tesseramento.html" class="btn editorial-membership-btn">' +
                'Informazioni e modulistica <span aria-hidden="true">→</span>') +
            `</a></div></section>`,
        rete:
            heading(
                'Attività UDC',
                'Iniziative, appuntamenti e documenti: un percorso distinto dalla rassegna stampa.'
            ) +
            '\n    <section class="section section-white elite-editorial">' +
            ('<div class="container"><div class="elite-editorial-intro"><span ' +
                'class="kicker">ATTIVITÀ DOCUMENTATE</span>') +
            ('<h2>Dal territorio alle istituzioni</h2><p>Qui sono raccolti gli ' +
                'appuntamenti e i riferimenti documentali disponibili. Gli articoli ' +
                'giornalistici sono consultabili esclusivamente nella Rassegna stampa, per ' +
                'evitare ripetizioni.</p>') +
            ('</div><div class="elite-editorial-grid"><article ' +
                'class="elite-editorial-card"><span class="kicker">01 · TERRITORIO</span>') +
            ('<h3>Incontri e iniziative</h3><p>Appuntamenti e attività pubblicati, con ' +
                'date e documentazione quando disponibili.</p>') +
            ('<a class="text-link" href="eventi.html">Consulta gli eventi →</a></article>' +
                '<article class="elite-editorial-card">') +
            ('<span class="kicker">02 · DOCUMENTI</span><h3>Comunicazioni ufficiali</h3>' +
                '<p>Comunicati, lettere istituzionali e relativi documenti consultabili alla ' +
                'fonte.</p>') +
            ('<a class="text-link" href="archivio-comunicati.html">Archivio comunicati ' +
                '→</a><a class="text-link" href="archivio-lettere.html">' +
                'Lettere istituzionali →</a>') +
            ('</article><article class="elite-editorial-card"><span class="kicker">03 · ' +
                'ORGANIZZAZIONE</span>') +
            ('<h3>Struttura e collegamenti</h3><p>Organi del coordinamento e riferimenti ' +
                'alle strutture territoriali.</p>') +
            ('<a class="text-link" href="organi.html">Direzione e direttivo →</a><a ' +
                'class="text-link" href="collegamenti.html">Rete territoriale →</a>') +
            ('</article></div><div class="elite-editorial-related"><div><span ' +
                'class="kicker">PER APPROFONDIRE</span>') +
            ('<h3>Notizie e fonti giornalistiche</h3><p>La rassegna stampa conserva gli ' +
                "articoli e offre la ricerca nell'archivio storico, senza duplicarli in " +
                'questa pagina.</p>') +
            ('</div><a class="btn btn-elite-primary" ' +
                'href="comunicati.html#archivio-stampa">Vai alla Rassegna stampa →</a>') +
            `</div></div></section>`,
        notizie:
            heading(
                'Osservatorio notizie',
                'Articoli da fonti identificate, consultabili per territorio e tema.'
            ) +
            '<section class="section section-white editorial-news page-news-archive">' +
            ('<div class="container"><div class="archive-intro"><span class="kicker">' +
                'Aprilia · Lazio · Italia · Europa · UDC</span>') +
            ('<h2>Notizie e fonti, <em>con chiarezza.</em></h2><p>Seleziona una categoria ' +
                "per leggere soltanto gli articoli disponibili di quell'area. I portali " +
                'istituzionali sono indicati separatamente: non vengono presentati come ' +
                'articoli. I collegamenti esterni si aprono in una nuova scheda.</p>') +
            ('</div><div id="udc-news-widget" class="udc-news-widget" aria-live="off"><p ' +
                'class="note">Caricamento delle notizie…</p>') +
            ('</div><div class="udc-news-bottom"><a class="text-link" href="index.html">← ' +
                'Torna alla home</a>') +
            ('<a class="text-link" href="comunicati.html">Rassegna stampa UDC Aprilia ' +
                '→</a><a class="text-link" href="eventi.html">Eventi e iniziative →</a>') +
            `</div></div></section>`,
        cultura:
            heading(
                'Cultura e libri',
                'Libri, storia e riflessioni per conoscere Aprilia e la società che cambia.'
            ) +
            '\n<section class="radici-section" aria-labelledby="radici-title">' +
            ('<div class="container"><div class="radici-heading"><div ' +
                'class="radici-eyebrow"><span class="radici-rule" aria-hidden="true">') +
            ('</span> APRILIA · MEMORIA E FUTURO</div><h2 id="radici-title">Identità <em>' +
                'e radici</em></h2>') +
            ('<p class="radici-lead">I luoghi della nostra città raccontano la memoria ' +
                'condivisa e la cultura che costruisce il domani.</p>') +
            ('</div><div class="radici-images"><figure class="radici-place radici-chiesa">' +
                '<img src="assets/chiesa-san-michele-aprilia.webp" alt="Chiesa di San ' +
                'Michele Arcangelo ad Aprilia, con il campanile e la piazza" loading="lazy" ' +
                'decoding="async" width="916" height="1024">') +
            ('<figcaption><span class="radici-place-number">01 / MEMORIA</span><strong>' +
                'San Michele Arcangelo</strong>') +
            ('<span>La piazza, la storia, il senso di comunità</span></figcaption>' +
                '</figure><figure class="radici-place radici-biblioteca">') +
            ('<img src="assets/biblioteca-manzu-aprilia.webp" alt="Biblioteca comunale ' +
                'Giacomo Manzù ad Aprilia, vista esterna dell\'edificio" loading="lazy" ' +
                'decoding="async" width="436" height="296">') +
            ('<figcaption><span class="radici-place-number">02 / CULTURA</span><strong>' +
                'Biblioteca Giacomo Manzù</strong>') +
            ('<span>Conoscenza, incontro e nuove generazioni</span></figcaption></figure>' +
                '</div><div class="radici-quote-wrap">') +
            ('<div class="radici-quote-kicker">DAL LIBRO <cite>PENSARE APRILIA</cite>' +
                '</div><blockquote class="radici-quote">«L’appartenenza passa da qui: dal ' +
                'riconoscere, nei luoghi della vita quotidiana, una città che sentiamo ' +
                'nostra.»</blockquote>') +
            ('<div class="radici-attribution"><strong>Pietro Fazio</strong><span>Da <cite>' +
                'Pensare Aprilia</cite>, capitolo 11 “Abitare Aprilia”, p. 37</span>') +
            ('</div><a class="radici-link" href="cultura.html">Scopri i libri e gli ' +
                'autori <span aria-hidden="true">→</span>') +
            ('</a></div></div></section><section class="section section-white ' +
                'cultura-section"><div class="container">') +
            ('\n<div class="cultura-intro"><span class="kicker">Biblioteca delle ' +
                'idee</span><h2>Libri, memoria e futuro</h2>') +
            ('<p class="section-lead">Una selezione di pubblicazioni per riflettere sulla ' +
                'storia della città, sulla costruzione di una comunità e sulle sfide delle ' +
                'nuove generazioni. Le schede hanno finalità culturale e informativa: le ' +
                'opere non rappresentano documenti o posizioni ufficiali dell’UDC ' +
                'Aprilia.</p>') +
            `</div>
<div class="libri-grid">${bookCards(books)}
</div><div class="cultura-bottom"><h2>Una biblioteca di comunità</h2>` +
            ('<p>La cultura dà strumenti per conoscere la storia locale e discutere il ' +
                'futuro. Questa selezione può arricchirsi con altri autori, studi e ' +
                'iniziative culturali della città.</p>') +
            ('<a class="text-link" href="cultura.html#radici-title">Torna a identità e ' +
                'radici ↑</a></div>') +
            `</div></section>`,
        missione:
            heading(
                'Chi siamo',
                'Identità e organizzazione del coordinamento comunale UDC Aprilia.'
            ) +
            `<section class="section section-white elite-editorial">` +
            ('<div class="container"><div class="elite-editorial-intro"><span ' +
                'class="kicker">IDENTITÀ ISTITUZIONALE</span>') +
            ('<h2>Il coordinamento UDC Aprilia</h2><p>Il coordinamento comunale è il ' +
                "riferimento territoriale dell'Unione di Centro ad Aprilia. Questa pagina " +
                'presenta identità, principi generali e struttura organizzativa, senza ' +
                'riproporre notizie o articoli di stampa.</p>') +
            ("<p>L'Unione di Centro si richiama alla tradizione democratico-cristiana e " +
                'popolare e ai principi di partecipazione, responsabilità, solidarietà e ' +
                'sussidiarietà.</p>') +
            ('</div><div class="elite-editorial-grid"><article ' +
                'class="elite-editorial-card"><span class="kicker">IDENTITÀ</span>') +
            ('<h3>Principi e riferimenti</h3><p>Centralità della persona, partecipazione ' +
                'civica e attenzione alle autonomie locali.</p>') +
            ('<a class="text-link" href="https://www.udc-italia.it/manifesto/" ' +
                'target="_blank" rel="noopener noreferrer">Manifesto nazionale ↗</a>') +
            ('</article><article class="elite-editorial-card"><span class="kicker">' +
                'ORGANIZZAZIONE</span>') +
            ('<h3>Direzione e organi</h3><p>Ruoli e struttura del coordinamento comunale, ' +
                'nelle rispettive pagine dedicate.</p>') +
            ('<a class="text-link" href="organi.html">Direzione e direttivo →</a><a ' +
                'class="text-link" href="consiglio-generale.html">Consiglio generale →</a>') +
            ('</article><article class="elite-editorial-card"><span class="kicker">' +
                'CONTATTI</span><h3>Informazioni e partecipazione</h3>') +
            ('<p>Recapiti, informazioni sul coordinamento e modalità di adesione.</p><a ' +
                'class="text-link" href="contatti.html">Contatta il coordinamento →</a>') +
            ('<a class="text-link" href="tesseramento.html">Tesseramento →</a></article>' +
                '</div><div class="elite-editorial-related">') +
            ('<div><span class="kicker">LE ALTRE SEZIONI</span><h3>Attività e ' +
                'documentazione</h3><p>Per iniziative e appuntamenti consulta Attività UDC; ' +
                'per gli articoli delle testate consulta la Rassegna stampa.</p>') +
            ('</div><div class="elite-editorial-related-links"><a class="text-link" ' +
                'href="rete-udc.html">Attività UDC →</a>') +
            ('<a class="text-link" href="comunicati.html">Rassegna stampa →</a></div>' +
                '</div></div></section>'),
        programma: program
            ? programPublished()
            : heading(
                  'Programma amministrativo 2027–2032',
                  'Elezioni amministrative 2027 · informazioni sul percorso di elaborazione e approvazione.'
              ) +
              '<section class="prog2027-hero" aria-labelledby="prog2027-title">' +
              ('<div class="container prog2027-grid"><div><span class="prog2027-kicker">UDC ' +
                  'APRILIA · AMMINISTRATIVE 2027</span>') +
              ('<h2 id="prog2027-title">Un documento in fase di esame.</h2><p ' +
                  'class="prog2027-intro">Il coordinamento UDC Aprilia sta esaminando la ' +
                  'proposta di programma amministrativo per il quinquennio 2027–2032, ' +
                  'nell’ambito del proprio percorso di confronto interno.</p>') +
              ('<div class="prog2027-status" role="status"><span ' +
                  'class="prog2027-status-dot" aria-hidden="true">') +
              ('</span><div><strong>Programma non ancora approvato</strong><span>La ' +
                  'versione ufficiale non è attualmente disponibile per la ' +
                  'pubblicazione.</span>') +
              ('</div></div><p class="prog2027-highlight"><strong>Il programma sarà ' +
                  'pubblicato su questa pagina dopo l’approvazione del Consiglio Generale UDC ' +
                  'Aprilia,</strong> secondo le procedure e le competenze degli organi del ' +
                  'coordinamento.</p>') +
              ('<div class="prog2027-actions"><a href="consiglio-generale.html" ' +
                  'class="prog2027-primary">Il Consiglio Generale <span aria-hidden="true">' +
                  '→</span>') +
              ('</a><a href="eventi.html" class="prog2027-secondary">Notizie e appuntamenti ' +
                  '<span aria-hidden="true">↗</span>') +
              ('</a></div></div><aside class="prog2027-side" aria-label="Informazioni sul ' +
                  'documento"><img src="assets/logo.png" alt="Emblema UDC Aprilia" ' +
                  'class="prog2027-logo">') +
              ('<span class="prog2027-side-caption">DOCUMENTI PROGRAMMATICI</span><strong ' +
                  'class="prog2027-bigyear">2027<span>—</span>2032</strong>') +
              ('<div class="prog2027-side-rule"></div><p>Presentazione pubblica del testo ' +
                  'definitivo soltanto a conclusione del percorso di approvazione.</p>') +
              ('<span class="prog2027-side-foot">COORDINAMENTO COMUNALE · APRILIA</span>' +
                  '</aside></div></section>') +
              ('<section class="section section-white prog2027-process"><div ' +
                  'class="container"><span class="kicker">IL PERCORSO ISTITUZIONALE</span>') +
              ('<h2>Dall\'elaborazione alla pubblicazione</h2><p class="section-lead">Le ' +
                  'fasi indicate descrivono il percorso previsto. L’esito e le date saranno ' +
                  'comunicati a seguito delle decisioni degli organi competenti.</p>') +
              ('<ol class="prog2027-steps"><li><span class="prog2027-number">01</span><div>' +
                  '<h3>Esame del Direttivo</h3>') +
              ('<p>Discussione della proposta e raccolta delle osservazioni e delle ' +
                  'eventuali modifiche.</p>') +
              ('</div></li><li><span class="prog2027-number">02</span><div><h3>Consiglio ' +
                  'Generale</h3><p>Presentazione del documento e determinazioni secondo le ' +
                  'procedure interne applicabili.</p>') +
              ('</div></li><li><span class="prog2027-number">03</span><div><h3>' +
                  'Pubblicazione del documento approvato</h3>') +
              ('<p>Disponibilità della versione finale sul sito, con data di approvazione e ' +
                  'possibilità di consultare il PDF.</p>') +
              ('</div></li></ol><div class="prog2027-disclaimer"><strong>Nota di ' +
                  'trasparenza.</strong> La documentazione tecnica in esame non costituisce, ' +
                  'fino all’approvazione, il programma ufficiale del coordinamento. ' +
                  'L’eventuale programma elettorale depositato seguirà le procedure previste ' +
                  'dalla normativa applicabile.</div>') +
              `</div></section>`,
        organi:
            heading(
                'Organi e consiglio direttivo',
                'Composizione del coordinamento comunale e incarichi.'
            ) +
            `<section class="section section-white">` +
            ('<div class="container"><span class="kicker">Responsabili</span><h2>Il ' +
                'coordinamento</h2>' +
                `${people(leadership)}` +
                '<p class="section-lead">') +
            ('<a class="text-link" href="contatti.html">Contatti del coordinamento →</a>' +
                '</p><div style="margin-top:60px">') +
            ('<span class="kicker">Composizione</span><h2>Consiglio direttivo</h2>' +
                `${people(directors)}` +
                '</div>' +
                `${formerProfiles.length ? `<div style="margin-top:60px"><h2>Storico degli incarichi</h2>${people(formerProfiles)}</div>` : ''}` +
                '</div>') +
            `</section>`,
        consiglio:
            heading(
                'Consiglio generale',
                'I componenti e le rispettive responsabilità, con fotografia individuale in cornice rotonda.'
            ) +
            '<section class="section section-white">' +
            ('<div class="container"><span class="kicker">Organizzazione del ' +
                'coordinamento</span><h2>Coordinatore e vicecoordinatrici</h2>') +
            ('<div class="consiglio-annuncio" role="status"><span class="kicker">Prossima ' +
                'iniziativa</span>') +
            ('<h2>Presentazione del Consiglio generale di Aprilia</h2><p>Stiamo ' +
                'organizzando un evento dedicato alla presentazione del Consiglio generale ' +
                'UDC di Aprilia. Sarà un’occasione per conoscere i componenti, condividere ' +
                'obiettivi e rafforzare il dialogo con la comunità. La data, il luogo e il ' +
                'programma saranno comunicati attraverso questo sito non appena definiti.</p>') +
            ('<a class="text-link" href="eventi.html">Consulta gli eventi e gli ' +
                'aggiornamenti →</a></div>') +
            ('<p class="section-lead">Le figure di coordinamento indicate per UDC ' +
                'Aprilia.</p>' +
                `${people(leadership)}` +
                '<p class="section-lead">') +
            ('<a class="text-link" href="contatti.html">Contatti del coordinamento →</a>' +
                '</p><div style="margin-top:65px">') +
            ('<span class="kicker">Composizione</span><h2>Componenti del Consiglio ' +
                'generale</h2><p class="section-lead">Composizione del Consiglio generale ' +
                'del coordinamento comunale.</p>' +
                `${people(council, 'La composizione del Consiglio generale sarà resa nota in occasione della presentazione ufficiale.')}` +
                '</div>') +
            `</div></section>`,
        eventi:
            heading(
                'Eventi e appuntamenti',
                'Incontri, manifestazioni e iniziative del coordinamento e del partito.'
            ) +
            `<section class="section section-white">` +
            ('<div class="container">' +
                `${archiveControls(d.eventi)}` +
                '</div></section>' +
                `${selectedEvents.length ? eventFeature(selectedEvents[0]) : '<p class="note">Non ci sono attività pubblicate.</p>'}` +
                `${
                    selectedEvents.length > 1
                        ? '<section class="section section-white"><div class="container"><span ' +
                          'class="kicker">Archivio e attività</span><h2>Altri eventi</h2>' +
                          `${eventCards(selectedEvents.slice(1))}` +
                          '</div></section>'
                        : ''
                }` +
                ' '),
        comunicati:
            heading(
                'Rassegna stampa',
                'Fonti giornalistiche, archivio documentale e ricerca estesa.'
            ) +
            `<section class="section section-white">` +
            ('<div class="container"><div class="note">Le notizie appartengono alle ' +
                'rispettive testate: sono indicati titolo, data, fonte e collegamento ' +
                'originale. Le segnalazioni automatiche richiedono verifica presso ' +
                'l’editore. <a href="archivio-comunicati.html">Comunicati ufficiali →</a>') +
            ('</div>' +
                `${archiveControls(d.comunicati)}` +
                `${pressTicker(selectedPress.filter(pressRelevant))}` +
                '<section class="press-search-premium" aria-labelledby="press-search-title">') +
            ('<span class="kicker">CENTRO DOCUMENTAZIONE</span><h2 ' +
                'id="press-search-title">Ricerca nella stampa e nell’archivio</h2>') +
            ('<p>Consulta tutte le schede conservate dal sito oppure avvia una ricerca ' +
                'aggiornata nella stampa online. Le segnalazioni della stampa online ' +
                'raccolte automaticamente sono consultabili qui, con 10 risultati per ' +
                'pagina. Per ulteriori risultati puoi aprire Google News.</p>') +
            ('<form id="press-search-form" class="press-search-form" role="search"><div ' +
                'class="press-field press-field-wide">') +
            ('<label for="press-query">Parole chiave, persona o argomento</label><input ' +
                'id="press-query" type="search" placeholder="Es. Pietro Fazio, UDC Aprilia, ' +
                'sanità, urbanistica" autocomplete="off">') +
            ('</div><div class="press-field"><label for="press-field">Campo</label>' +
                '<select id="press-field">') +
            ('<option value="all">Tutti i campi</option><option value="title">' +
                'Titolo</option><option value="author">Autore</option>') +
            ('<option value="source">Testata / fonte</option><option value="topic">' +
                'Argomento</option></select>') +
            ('</div><div class="press-field"><label for="press-from">Dal</label><input ' +
                'id="press-from" type="date">') +
            ('</div><div class="press-field"><label for="press-to">Al</label><input ' +
                'id="press-to" type="date">') +
            ('</div><div class="press-search-actions"><button type="submit" ' +
                'class="press-search-submit">Cerca nell’archivio</button>') +
            ('<button type="button" id="press-search-reset" class="press-search-reset">' +
                'Azzera filtri</button>') +
            ('</div></form><div class="press-external"><div><h3>Amplia la ricerca alla ' +
                'stampa online</h3>') +
            ('<p>Qui sotto trovi le segnalazioni online raccolte automaticamente dai feed ' +
                'RSS, filtrabili e suddivise in pagine da 10. Il pulsante apre anche Google ' +
                'News per cercare ulteriori articoli: i suoi risultati non possono essere ' +
                'paginati direttamente da questo sito statico.</p>') +
            ('</div><a id="press-external-link" href="https://news.google.com/search?hl=it' +
                '&gl=IT&ceid=IT%3Ait&q=UDC%20Aprilia" target="_blank" rel="noopener ' +
                'noreferrer">Cerca nella stampa online ↗</a>') +
            ('</div><section class="press-online-results" id="risultati-stampa-online" ' +
                'aria-label="Risultati stampa online raccolti">') +
            ('<h3>Articoli della stampa online indicizzati</h3><p class="note">Articoli ' +
                'con link a testate esterne, inclusi quelli raccolti periodicamente dai feed ' +
                'RSS. Non è una ricerca in tempo reale su tutto il web.</p>') +
            ('<p class="press-online-count" role="status" aria-live="polite">Caricamento ' +
                'risultati…</p><div class="press-online-list">') +
            ('</div><nav class="press-pagination press-online-pagination" ' +
                'aria-label="Pagine risultati stampa online" hidden>') +
            ('</nav><p class="press-online-empty" hidden>Nessuna segnalazione online ' +
                'indicizzata corrisponde alla ricerca. Usa «Cerca nella stampa online» per ' +
                'ampliare la ricerca su Google News.</p>') +
            ('</section><details class="press-archive" id="archivio-stampa"><summary ' +
                'class="press-archive-summary">') +
            ('<span><span class="kicker">ARCHIVIO CONSERVATO</span><strong>Consulta gli ' +
                'articoli del periodo selezionato</strong>') +
            ('<small>Ricerca per data, titolo, autore, fonte e argomento</small></span>' +
                '<span class="press-archive-chevron" aria-hidden="true">⌄</span>') +
            ('</summary><div class="press-archive-body"><p class="press-archive-count" ' +
                'role="status" aria-live="polite">') +
            ('</p><div class="press-archive-results">' +
                `${pressCards([...selectedPress].sort((a, b) => String(b.data || '').localeCompare(String(a.data || ''))))}` +
                '</div>') +
            ('<nav class="press-pagination" aria-label="Pagine dei risultati della ' +
                'rassegna stampa" hidden>') +
            ('</nav><p class="press-archive-empty" hidden>Nessun articolo registrato ' +
                'corrisponde ai filtri. Puoi estendere la ricerca alla stampa online.</p>') +
            `</div></details></section></div></section>`,
        lettere:
            heading(
                'Lettere e comunicazioni istituzionali',
                'Lettere inviate, consegne PEC, protocolli, risposte ed esiti documentati, distinti per anno.'
            ) +
            '<section class="section section-white">' +
            ('<div class="container"><div class="note">Archivio pubblico delle iniziative ' +
                'del Coordinamento comunale UDC Aprilia: lettere inviate, stato PEC, ' +
                'eventuale protocollo, sintesi dei riscontri ed esiti documentati. I ' +
                'documenti sono distinti dai <a href="archivio-comunicati.html">comunicati ' +
                'stampa</a> e dalla <a href="comunicati.html">rassegna stampa</a>. La ' +
                'consegna PEC e la protocollazione non dimostrano l’accoglimento di una ' +
                'richiesta. Gli stati indicati sono informazioni documentate e non giudizi ' +
                'sull’operato degli enti. I documenti riservati, le ricevute PEC complete e ' +
                'le risposte non pubblicabili rimangono fuori dal sito e dal repository ' +
                'GitHub. Le risposte integrali appaiono soltanto dopo una verifica specifica ' +
                'della pubblicabilità.</div>' +
                `${documentCards(d.lettere || [], 'lettera')}` +
                `${archiveLinks}` +
                '</div>') +
            `</section>`,
        documenti:
            `${heading(
                'Archivio comunicati ufficiali',
                'Comunicati stampa ufficiali inviati alle redazioni, disponibili in PDF o ' +
                    'Word e organizzati per anno.'
            )}` +
            '<section class="section section-white">' +
            ('<div class="container"><div class="note">Archivio dei comunicati stampa del ' +
                'Coordinamento comunale UDC Aprilia, pubblicati in PDF o Word e suddivisi ' +
                'per anno. Sono inseriti esclusivamente documenti destinati alla diffusione ' +
                'pubblica. </div>' +
                `${documentCards(d.documenti || [])}` +
                `${archiveLinks}` +
                '</div>') +
            `</section>`,
        galleria:
            heading(
                'Galleria fotografica',
                'Immagini degli appuntamenti e delle attività del partito.'
            ) +
            `<section class="section section-white">` +
            ('<div class="container"><span class="kicker">Archivio fotografico</span><h2>' +
                'Momenti e incontri</h2>') +
            ('<p class="section-lead">Consulta tutte le fotografie oppure filtra per anno e mese. Le immagini ' +
                'prive di data documentata sono nella sezione Senza data.</p>' +
                `${archiveControls(fotoArchivio, true)}` +
                `${
                    selectedPhotos.length
                        ? '<div class="gallery">' +
                          `${selectedPhotos
                              .map(
                                  (f) =>
                                      `<figure tabindex="0" role="button" data-photo="${asset(f.file)}" aria-label="Ingrandisci ${escape(f.titolo || 'Fotografia UDC Aprilia')}">` +
                                      `<img src="${asset(f.file)}" alt="${escape(f.titolo || 'Fotografia UDC Aprilia')}" loading="lazy">` +
                                      `<figcaption>${escape(f.titolo || 'Fotografia UDC Aprilia')}</figcaption></figure>`
                              )
                              .join('')}` +
                          '</div>'
                        : '<div class="empty">Nessuna fotografia nel periodo selezionato. Seleziona ' +
                          'anche Senza data per consultare le immagini non datate.</div>'
                }` +
                '</div>') +
            ('</section><dialog id="lightbox" aria-label="Foto ingrandita"><button ' +
                'type="button" aria-label="Chiudi">×</button>') +
            `<img src="" alt=""></dialog>`,
        collegamenti:
            heading(
                'Collegamenti UDC',
                'Una rete organizzata per il livello nazionale, regionale, provinciale e comunale.'
            ) +
            '<section class="section section-white">' +
            ('<div class="container"><span class="kicker">Rete del partito</span><h2>I ' +
                'riferimenti territoriali</h2>') +
            ('<p class="section-lead">Per evitare collegamenti errati, i siti ' +
                'territoriali non ancora verificati sono indicati come in aggiornamento. I ' +
                "link si attivano inserendo l'indirizzo ufficiale nel file dei contenuti.</p>" +
                `${territorial()}` +
                '</div>') +
            `</section>`,
        contatti:
            heading('Contatti', 'Recapiti e uffici del coordinamento comunale UDC Aprilia.') +
            `<section class="section section-white">` +
            ('<div class="container"><div class="contact-intro"><span class="kicker">' +
                'Contatti istituzionali</span>') +
            ('<h2>Come contattare UDC Aprilia</h2><p>Per facilitare la comunicazione, ' +
                'scegli l’indirizzo email più adatto alla tua richiesta. Se non sai a quale ' +
                'ufficio rivolgerti, usa la casella generale.</p>') +
            `<a class="contact-feature" href="mailto:${escape(d.contatti.email)}"><span>RECAPITO GENERALE</span>` +
            ('<strong>' +
                `${escape(d.contatti.email)}` +
                '</strong><span>Scrivi una email ↗</span></a></div><div class="contact-grid">' +
                `${(d.contatti.uffici || [])
                    .filter((c) => c.email !== d.contatti.email)
                    .map(
                        (c) =>
                            '<article class="contact-card"><span class="contact-card-kicker">UDC ' +
                            'APRILIA</span><h3>' +
                            `${escape(c.nome)}` +
                            '</h3><p>' +
                            `${escape(c.descrizione)}` +
                            '</p><a href="mailto:' +
                            `${escape(c.email)}` +
                            '">' +
                            `${escape(c.email)}` +
                            ' ↗</a></article>'
                    )
                    .join('')}` +
                '</div>') +
            ('<div class="contact-note"><p>Per i contatti nazionali consulta il <a ' +
                'href="https://www.udc-italia.it/contatti/" target="_blank" rel="noopener ' +
                'noreferrer">sito UDC Italia ↗</a>.</p>') +
            `</div></div></section>`,
        tesseramento:
            heading(
                'Tesseramento',
                'Informazioni per conoscere le modalità di adesione all’UDC Aprilia.'
            ) +
            `<section class="section section-white">` +
            ('<div class="container membership-wrap"><div class="membership-intro"><span ' +
                'class="kicker">Partecipazione e responsabilità</span>') +
            ('<h2>La partecipazione comincia da una scelta consapevole.</h2><p ' +
                'class="membership-lead">Aderire a un partito significa scegliere di ' +
                'partecipare alla vita democratica, conoscere idee e proposte e contribuire ' +
                'al confronto sul futuro della propria comunità.</p>') +
            ('<p>Il coordinamento UDC Aprilia è un punto di riferimento per chi desidera ' +
                'informarsi sulle iniziative del partito, approfondire i suoi principi e ' +
                'comprendere in che modo partecipare alle attività sul territorio.</p>') +
            ('</div><div class="membership-values"><article><span>01</span><h3>Conoscere ' +
                'e confrontarsi</h3>') +
            ('<p>Approfondire orientamenti, documenti e proposte, esprimendo opinioni nel ' +
                'rispetto delle differenze.</p>') +
            ('</article><article><span>02</span><h3>Partecipare alla vita locale</h3><p>' +
                'Seguire incontri e iniziative e contribuire, secondo le modalità previste, ' +
                'alle attività del coordinamento.</p>') +
            ('</article><article><span>03</span><h3>Assumersi una responsabilità</h3><p>' +
                'Vivere l’impegno civico con serietà, ascolto e attenzione alle esigenze ' +
                'della città.</p>') +
            ('</article></div><div class="membership-action"><div><span class="kicker">' +
                'Informazioni e modulistica</span>') +
            ('<h2>Come richiedere l’adesione</h2><ol><li><strong>Scarica il modulo ' +
                'ufficiale UDC 2026</strong> dal sito del partito nazionale e consulta il ' +
                'regolamento di tesseramento.</li>') +
            ('<li><strong>Compila la domanda in ogni sua parte</strong>, dopo aver letto ' +
                'l’informativa privacy ufficiale e verificato con la segreteria requisiti, ' +
                'eventuale quota e procedure attualmente valide.</li>') +
            ('<li><strong>Consegna il modulo compilato a mano al coordinatore comunale di ' +
                'Aprilia, Pietro Fazio, oppure contatta la segreteria UDC Aprilia per ' +
                'concordarne la consegna. Le domande ricevute localmente vengono trasmesse ' +
                'alla Segreteria regionale UDC Lazio per gli adempimenti di ' +
                'competenza.</strong>') +
            ('</li></ol><p class="membership-warning">Il modulo collegato proviene dal ' +
                'sito nazionale UDC. Il coordinamento di Aprilia riceve la documentazione e ' +
                'la inoltra alla Segreteria regionale UDC Lazio. <strong>La consegna locale ' +
                'non equivale automaticamente alla convalida dell’iscrizione</strong>, che ' +
                'segue le disposizioni nazionali del partito. Il regolamento PDF pubblicato ' +
                'nel marzo 2026 menziona la campagna straordinaria fino al 31 luglio 2026: ' +
                'prima di aderire verifica con la segreteria le disposizioni e le scadenze ' +
                'attualmente applicabili. Per tutelare la riservatezza, non inviare via ' +
                'email ordinaria il modulo compilato o copie dei documenti d’identità.</p>') +
            ('</div><div class="membership-panel"><img src="assets/logo.png" alt="UDC ' +
                'Aprilia" width="92" height="92">') +
            ('<h3>Ufficio tesseramento</h3><a class="membership-email" ' +
                'href="mailto:tesseramento@udc-aprilia.it?subject=Richiesta%20informazioni%20' +
                'tesseramento%20UDC%20Aprilia">tesseramento@udc-aprilia.it</a>') +
            ('<a class="btn btn-elite-primary" href="https://www.udc-italia.it/wp-content/' +
                'uploads/2026/03/Adesione-Modulo-per-Tesseramento-UDC-2026.pdf" ' +
                'target="_blank" rel="noopener noreferrer">Scarica modulo ufficiale UDC 2026 ' +
                '↗</a>') +
            ('<a class="membership-privacy-link" href="https://www.udc-italia.it/wp-conten' +
                't/uploads/2026/03/Regolamento-Tesseramento-A4.pdf" target="_blank" ' +
                'rel="noopener noreferrer">Consulta il regolamento ufficiale ↗</a>') +
            ('<a class="membership-privacy-link" href="https://tesseramento.udc-italia.it/' +
                'Tesseramento/Passo1" target="_blank" rel="noopener noreferrer">Tesseramento ' +
                'sul sito nazionale ↗</a>') +
            ('<a class="membership-privacy-link" href="privacy.html">Privacy del sito UDC ' +
                'Aprilia →</a><small>I documenti si aprono direttamente sul sito nazionale e ' +
                'possono essere salvati o stampati dal browser. Prima della consegna è ' +
                'necessaria l’informativa privacy effettivamente applicabile al ' +
                'tesseramento.</small>') +
            ('</div></div><div class="membership-bottom"><h2>Hai bisogno di ' +
                'informazioni?</h2><p>Per organizzare la consegna a mano del modulo ' +
                'ufficiale al coordinatore comunale Pietro Fazio, o per concordare una ' +
                'modalità di consegna con la segreteria, scrivi ai recapiti del ' +
                'coordinamento.</p>') +
            ('<a class="text-link" href="mailto:segreteria@udc-aprilia.it?subject=Consegna' +
                '%20modulo%20tesseramento%20UDC%20Aprilia">Contatta la segreteria per la ' +
                'consegna →</a>') +
            `</div></div></section>`,
        privacy:
            heading(
                'Privacy e protezione dei dati',
                'Informativa sul sito e sulle comunicazioni istituzionali.'
            ) +
            `<section class="section section-white">` +
            ('<div class="container prose privacy-prose"><p class="section-lead"><strong>' +
                'Informativa ai sensi degli articoli 12 e 13 del Regolamento (UE) ' +
                '2016/679.</strong> Aggiornamento: 23 novembre 2026.</p>') +
            ('<h2>1. Ambito e natura del sito</h2><p>Il sito udc-aprilia.it è ' +
                'un’iniziativa personale di Pietro Fazio, realizzata e gestita nell’ambito ' +
                'del suo incarico di coordinatore comunale UDC Aprilia. È un sito ' +
                'informativo statico pubblicato tramite GitHub Pages. Non sono previsti ' +
                'account, moduli web di contatto o iscrizione, né sistemi di profilazione ' +
                'dichiarati dal gestore. Questa informativa riguarda la navigazione e la ' +
                'corrispondenza locale, non i trattamenti autonomi delle strutture regionali ' +
                'o nazionali UDC.</p>') +
            ('<h2>2. Titolare del trattamento e recapiti</h2><p>Per le attività relative ' +
                'al sito e alle caselle di corrispondenza locale, Pietro Fazio determina ' +
                'direttamente le finalità e i mezzi operativi del trattamento nell’ambito ' +
                'della propria iniziativa. Ai fini di questa informativa è indicato come ' +
                'titolare per tali attività, ferma la necessità di verificare eventuali ' +
                'attribuzioni o istruzioni formali dell’organizzazione UDC che possano ' +
                'modificare la qualificazione dei ruoli. Contatto privacy: <a ' +
                'href="mailto:info@udc-aprilia.it">info@udc-aprilia.it</a>. Altri recapiti, ' +
                'tutti gestiti direttamente da Pietro Fazio: <a ' +
                'href="mailto:segreteria@udc-aprilia.it">segreteria@udc-aprilia.it</a> ' +
                '(segreteria), <a href="mailto:tesseramento@udc-aprilia.it">' +
                'tesseramento@udc-aprilia.it</a> (informazioni sul tesseramento), <a ' +
                'href="mailto:coordinatore@udc-aprilia.it">coordinatore@udc-aprilia.it</a> ' +
                '(coordinatore). Le attività autonome delle strutture UDC competenti sono ' +
                'soggette alle rispettive informative.</p>') +
            ('<h2>3. Categorie di dati</h2><p>Durante la navigazione i fornitori tecnici ' +
                'possono trattare indirizzi IP, orari, dati di connessione e caratteristiche ' +
                'del dispositivo. Scrivendo volontariamente alle caselle indicate, ' +
                'l’interessato può comunicare indirizzo email, nome, contenuto del messaggio ' +
                'e allegati. In un contesto politico le comunicazioni possono rivelare ' +
                'opinioni politiche o altre categorie particolari di dati ai sensi dell’art. ' +
                '9 GDPR. Non inviare via email ordinaria documenti d’identità, moduli di ' +
                'adesione compilati, deleghe o informazioni riservate senza aver concordato ' +
                'un canale adeguato.</p>') +
            ('<h2>4. Finalità e basi giuridiche</h2><p>I dati tecnici sono trattati dai ' +
                'soggetti competenti per erogazione e sicurezza del sito, secondo le basi ' +
                'giuridiche applicabili, incluso il legittimo interesse ove pertinente (art. ' +
                '6, par. 1, lett. f GDPR). I dati della corrispondenza ordinaria sono ' +
                'utilizzati per leggere, gestire e rispondere alle richieste volontarie, ' +
                'sulla base del legittimo interesse, ove applicabile, o di altra base ' +
                'adeguata alla singola situazione. Per obblighi legali si applica l’art. 6, ' +
                'par. 1, lett. c, ove pertinente. Il trattamento di dati particolari ' +
                'richiede inoltre una specifica condizione dell’art. 9, par. 2 GDPR, da ' +
                'individuare caso per caso: la semplice ricezione di un’email non autorizza ' +
                'ulteriori utilizzi politici. Non sono create automaticamente liste di ' +
                'propaganda, né svolta profilazione politica.</p>') +
            ('<h2>5. Hosting e fornitori</h2><p>Le pagine sono ospitate su GitHub Pages. ' +
                'Il servizio email e la registrazione del dominio sono servizi distinti. I ' +
                'rispettivi fornitori possono trattare dati secondo il proprio ruolo e le ' +
                'proprie informative; l’identità del fornitore email, gli accordi ' +
                'applicabili e gli eventuali subfornitori devono essere verificati nella ' +
                'documentazione contrattuale. Informativa GitHub: <a ' +
                'href="https://docs.github.com/en/site-policy/privacy-policies/github-general' +
                '-privacy-statement" target="_blank" rel="noopener noreferrer">' +
                'https://docs.github.com/en/site-policy/privacy-policies/github-general-priva' +
                'cy-statement</a>.</p>') +
            ('<h2>6. Cookie, strumenti esterni e collegamenti</h2><p>Secondo la ' +
                'configurazione dichiarata, il sito non integra Google Analytics, pixel ' +
                'pubblicitari o cookie di profilazione installati dal gestore. L’assenza di ' +
                'tali strumenti deve essere confermata con un controllo tecnico periodico ' +
                'delle richieste di rete e dei cookie effettivi. I collegamenti esterni ' +
                'aprono siti soggetti alle informative dei rispettivi gestori. Prima di ' +
                'introdurre servizi di analisi, video incorporati o strumenti non tecnici ' +
                'saranno valutati gli obblighi informativi e di consenso.</p>') +
            ('<h2>7. Conservazione, accessi e comunicazioni</h2><p>Pietro Fazio gestisce ' +
                'direttamente le quattro caselle. Le comunicazioni ordinarie sono conservate ' +
                'per il tempo necessario a rispondere e, secondo la procedura dichiarata, ' +
                'non oltre 12 mesi dalla conclusione della gestione, salvo specifici ' +
                'obblighi di legge o documentate necessità di tutela dei diritti. È prevista ' +
                'una verifica almeno trimestrale per eliminare i messaggi non più necessari. ' +
                'I fornitori possono conservare copie tecniche secondo i rispettivi accordi. ' +
                'I dati possono essere comunicati alle strutture UDC competenti soltanto ' +
                'quando necessario, con adeguata base giuridica e informazione; i documenti ' +
                'di tesseramento seguono procedure separate. Eventuali trasferimenti fuori ' +
                'dallo SEE richiedono un idoneo presupposto del capo V GDPR.</p>') +
            ('<h2>8. Tesseramento e dati politici</h2><p>Il sito non acquisisce online ' +
                'domande di iscrizione o deleghe. La casella <a ' +
                'href="mailto:tesseramento@udc-aprilia.it">tesseramento@udc-aprilia.it</a> è ' +
                'destinata a informazioni e all’organizzazione delle procedure, non ' +
                'all’invio ordinario di moduli compilati o documenti di identità. Le ' +
                'eventuali attività di raccolta cartacea, custodia temporanea e trasmissione ' +
                'alle strutture competenti richiedono l’informativa specifica del ' +
                'tesseramento e la corretta individuazione del titolare di tali operazioni. ' +
                'Questa informativa non sostituisce quella ufficiale del partito.</p>') +
            ('<h2>9. Conferimento e diritti degli interessati</h2><p>La consultazione ' +
                'delle pagine non richiede di comunicare volontariamente dati identificativi ' +
                'al gestore, salvi i dati tecnici necessari alla connessione. Scrivere alle ' +
                'caselle è facoltativo; senza i dati necessari potrebbe non essere possibile ' +
                'rispondere. Nei casi previsti dagli artt. 15–22 GDPR si possono esercitare ' +
                'i diritti di accesso, rettifica, cancellazione, limitazione, opposizione e, ' +
                'ove applicabili, portabilità e revoca del consenso, scrivendo a <a ' +
                'href="mailto:info@udc-aprilia.it">info@udc-aprilia.it</a>. Le richieste ' +
                'sono gestite di regola entro un mese, salvo proroghe legittime. È possibile ' +
                'proporre reclamo al Garante: <a href="https://www.garanteprivacy.it" ' +
                'target="_blank" rel="noopener noreferrer">https://www.garanteprivacy.it</a>' +
                '.</p>') +
            ('<h2>10. Aggiornamenti e limiti dell’informativa</h2><p>Non vengono adottate ' +
                'tramite il sito decisioni basate esclusivamente su trattamenti ' +
                'automatizzati che producano effetti giuridici o analogamente significativi. ' +
                'Questa informativa sarà aggiornata al variare delle funzioni, dei fornitori ' +
                'o delle responsabilità. La pubblicazione non sostituisce la verifica delle ' +
                'effettive modalità di trattamento, delle misure di sicurezza, dei ruoli ' +
                'organizzativi e degli accordi con i fornitori.</p>') +
            `</div></section>`
    };
};
