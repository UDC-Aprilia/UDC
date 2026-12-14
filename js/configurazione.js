/* Navigazione pubblica e collegamenti istituzionali. */
window.UDCConfig = (() => {
    'use strict';
    // Voci principali, con sottomenu HTML semantici e navigabili da tastiera.
    const civicSources = [
        [
            'albo',
            'Albo Pretorio online',
            'Atti in pubblicazione, ordinanze, determine e archivio amministrativo.',
            'https://dgegovpa.it/aprilia/albo/albo'
        ],
        [
            'trasparenza',
            'Amministrazione trasparente',
            'Bilanci, contratti, incarichi, opere pubbliche e provvedimenti.',
            'https://dgegovpa.it/Aprilia/amministrazionetrasparente/amministrazionetrasparente'
        ],
        [
            'comune',
            'Comune di Aprilia',
            'Portale istituzionale, notizie e servizi comunali.',
            'https://www.comune.aprilia.lt.it/'
        ],
        [
            'documenti',
            'Documenti e dati',
            'Regolamenti e documentazione amministrativa.',
            'https://www.comune.aprilia.lt.it/amministrazione/documenti-e-dati'
        ],
        [
            'accesso',
            'Accesso civico',
            'Informazioni per richiedere dati e documenti pubblici.',
            'https://www.comune.aprilia.lt.it/node/429'
        ],
        [
            'pnrr',
            'Attuazione misure PNRR',
            'Progetti e investimenti finanziati dal PNRR.',
            'https://www.comune.aprilia.lt.it/attuazione-misure-pnrr'
        ]
    ];
    const civicPage = 'fonti-istituzionali.html';
    const groups = [
        { label: 'Home', href: 'index.html', pages: ['home'] },
        {
            label: 'Chi siamo',
            href: 'missione.html',
            pages: ['missione', 'organi', 'consiglio', 'tesseramento'],
            children: [
                ['Missione', 'missione.html'],
                ['Direzione e direttivo', 'organi.html'],
                ['Consiglio generale', 'consiglio-generale.html'],
                ['Tesseramento', 'tesseramento.html']
            ]
        },
        { label: 'Attività UDC', href: 'rete-udc.html', pages: ['rete'] },
        { label: 'Programma 2027', href: 'programma.html', pages: ['programma'] },
        {
            label: 'Notizie ed eventi',
            href: 'notizie.html',
            pages: ['notizie', 'eventi', 'comunicati', 'galleria'],
            children: [
                ['Osservatorio notizie', 'notizie.html'],
                ['Eventi e attività', 'eventi.html'],
                ['Rassegna stampa', 'comunicati.html'],
                ['Galleria fotografica', 'foto.html']
            ]
        },
        { label: 'Cultura', href: 'cultura.html', pages: ['cultura'] },
        {
            label: 'Documenti',
            href: 'archivio-comunicati.html',
            pages: ['documenti', 'lettere', 'collegamenti', 'fonti'],
            children: [
                ['Comunicati ufficiali', 'archivio-comunicati.html'],
                ['Lettere ed esiti istituzionali', 'archivio-lettere.html'],
                ['Rete territoriale', 'collegamenti.html'],
                ['Fonti istituzionali e trasparenza', civicPage]
            ]
        },
        { label: 'Contatti', href: 'contatti.html', pages: ['contatti'] }
    ];
    return Object.freeze({ civicSources, civicPage, groups });
})();
