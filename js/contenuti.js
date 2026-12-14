/* MODIFICA QUI i contenuti: ogni elemento tra { } e' una scheda. */
window.UDC = {
    nome: 'UDC Aprilia',
    territorio: 'Coordinamento comunale di Aprilia',
    nazionale: 'https://www.udc-italia.it/',
    // Aggiungi soltanto indirizzi ufficiali e verificati. Lascia '' se non disponibili.
    linkTerritoriali: [
        { nome: 'UDC nazionale', ambito: 'Nazionale', url: 'https://www.udc-italia.it/' },
        { nome: 'UDC Lazio', ambito: 'Regionale', url: '' },
        { nome: 'UDC Provincia di Latina', ambito: 'Provinciale', url: '' },
        { nome: 'UDC Aprilia', ambito: 'Comunale', url: 'index.html' }
    ],
    // I profili sono gestiti nelle cartelle pubblicazioni/profili.
    // Materiali d'archivio: non inventare date o dichiarazioni ufficiali.
    eventi: [
        {
            titolo: 'La politica dell’UDC: i territori al centro',
            data: '18 novembre 2026 · ore 18:00',
            luogo: 'Hotel Selene, Pomezia',
            descrizione:
                'Incontro UDC sui territori e le nuove generazioni. Informazioni e partecipanti nella locandina.',
            foto: 'evento-udc-pomezia-18-novembre-2026.jpg',
            link: ''
        },
        {
            titolo: 'Festa nazionale UDC 2026',
            data: '12–13 settembre 2026',
            luogo: 'Roma',
            descrizione:
                'Momenti di incontro, confronto e partecipazione alla Festa nazionale UDC.',
            foto: 'festa.jpg',
            link: 'https://www.udc-italia.it/festa-nazionale-udc-2026-12-13-settembre-roma/'
        },
        {
            titolo: 'Incontri e attività sul territorio',
            data: 'Archivio fotografico',
            luogo: 'Aprilia e territorio',
            descrizione: 'Fotografie delle attività e dei momenti istituzionali del coordinamento.',
            foto: 'nomina.jpg',
            link: ''
        }
    ],
    comunicati: [
        {
            data: '3 ottobre 2026',
            titolo: 'Ilaria Cavallin nominata vicecoordinatrice provinciale',
            testo: 'Rassegna stampa: conferimento dell’incarico provinciale con delega al tesseramento.',
            fonte: 'LatinaTu',
            link: 'https://latinatu.it/udc-torniamo-in-consiglio-regionale-e-ci-rafforziamo-in-provincia-di-latina/'
        },
        {
            data: '23 marzo 2026',
            titolo: 'Aprilia, confronto sul futuro amministrativo',
            testo:
                'Rassegna stampa: intervento del coordinatore cittadino Pietro Fazio sul ' +
                'confronto politico e sulle prospettive amministrative della città.',
            fonte: 'Latina News',
            link: 'https://www.latinanews.eu/aprilia-ludc-a-dialogo-con-il-centrodestra/'
        }
    ],
    // FOTO DI RISERVA: il sito usa data/foto.json. Non modificare questo elenco per pubblicare foto.
    // Usa gestione-foto.html oppure modifica manualmente data/foto.json.
    foto: [
        { file: 'gruppo.jpg', titolo: 'Festa nazionale · foto di gruppo' },
        { file: 'convegno.jpg', titolo: 'Festa nazionale · sala convegno' },
        { file: 'festa.jpg', titolo: 'Festa nazionale · momento conclusivo' },
        { file: 'nomina.jpg', titolo: 'Incontro e attività istituzionale' }
    ],
    // Unica casella pubblica del coordinamento: tutte le richieste arrivano qui.
    contatti: {
        email: 'info@udc-aprilia.it',
        telefono: '',
        indirizzo: '',
        uffici: []
    }
};

// Catalogo di riserva già presente: dati separati dalla logica di ricerca.
window.UDC.rassegnaFallback = [
    {
        id: 'rassegna-latinanews-2026-11-20-fazio-sanita',
        data: '2026-11-20',
        titolo: 'Sanità, Fazio: “Ad Aprilia attenzione concreta della Regione Lazio”',
        testo:
            'Articolo di Carmen Porcelli sulle dichiarazioni di Pietro Fazio, ' +
            'coordinatore cittadino UDC Aprilia, riguardo ai potenziamenti sanitari ' +
            'programmati dalla Regione Lazio.',
        fonte: 'Latina News',
        autore: 'Carmen Porcelli',
        link: 'https://www.latinanews.eu/sanita-fazio-ad-aprilia-attenzione-concreta-della-regione-lazio/',
        tipo_link: 'diretto',
        origine: 'inserimento_verificato'
    },
    {
        id: 'rassegna-verificata-2026-10-07-5',
        data: '2026-10-07',
        titolo: 'Avviso Generazione Sport, l’UDC di Aprilia: un’opportunità da cogliere',
        testo: 'Approfondimento pubblicato dalla testata indicata.',
        fonte: 'Radio Studio 93',
        link: 'https://www.studio93.it/avviso-generazione-sport-ludc-di-aprilia-e-unopportunita-da-cogliere'
    },
    {
        id: 'rassegna-verificata-2026-09-24-6',
        data: '2026-09-24',
        titolo: 'Aprilia, strisce blu: l’UDC chiede un tavolo dopo la sentenza del TAR',
        testo: 'Approfondimento pubblicato dalla testata indicata.',
        fonte: 'Radio Studio 93',
        link: 'https://www.studio93.it/aprilia-strisce-blu-dopo-la-sentenza-del-tar-ludc-chiede-un-tavolo-per-analizzare-dati-e-migliorare-la-sosta'
    },
    {
        id: 'rassegna-verificata-2026-08-06-8',
        data: '2026-08-06',
        titolo: 'Spari in via degli Oleandri, l’UDC Aprilia: più sicurezza',
        testo: 'Approfondimento pubblicato dalla testata indicata.',
        fonte: 'Sfera Magazine',
        link: 'https://www.sferamagazine.it/aprilia/spari-in-via-degli-oleandri-ludc-aprilia-piu-sicurezza/'
    },
    {
        id: 'rassegna-verificata-2026-06-24-7',
        data: '2026-06-24',
        titolo: 'UDC Aprilia: tutelare i lavoratori della Koch-Glitsch',
        testo: 'Approfondimento pubblicato dalla testata indicata.',
        fonte: 'ApriliaNews',
        link: 'https://www.aprilianews.it/politica/udc-aprilia-tutelare-i-lavoratori-della-koch-glitsch-e-salvare-il-patrimonio-produttivo-della-citta/'
    },
    {
        id: 'rassegna-2026-05-06',
        data: '2026-05-06',
        titolo: 'UDC Aprilia: non basta tornare al voto, serve nuova classe dirigente',
        testo: 'Riflessione pubblicata sul futuro amministrativo di Aprilia e sulla qualità della classe dirigente.',
        fonte: 'Sfera Magazine',
        link: 'https://www.sferamagazine.it/aprilia/udc-aprilia-non-basta-tornare-al-voto-serve-nuova-classe-dirigente/'
    },
    {
        id: 'rassegna-2026-04-07',
        data: '2026-04-07',
        titolo: 'Aprilia: Casa di Comunità, serve chiarezza',
        testo:
            'Articolo sulle richieste di chiarimento dell’UDC Aprilia in materia di ' +
            'servizi sanitari territoriali.',
        fonte: 'Radio Studio 93',
        link: 'https://www.studio93.it/aprilia-casa-di-comunita-serve-chiarezza'
    },
    {
        id: 'rassegna-2026-02-24',
        data: '2026-02-24',
        titolo: 'UDC Aprilia: la politica della responsabilità oltre le polemiche',
        testo: 'Intervento riportato dalla testata sul confronto politico e sulla responsabilità amministrativa.',
        fonte: 'Sfera Magazine',
        link: 'https://www.sferamagazine.it/aprilia/udc-aprilia-la-politica-della-responsabilita-oltre-le-polemiche/'
    },
    {
        id: 'rassegna-2026-01-26',
        data: '2026-01-26',
        titolo: 'Aprilia, l’UDC: serve impegno per rilanciare l’identità della comunità',
        testo: 'Rassegna stampa: riflessione sul senso di comunità e sulle istituzioni cittadine.',
        fonte: 'Radio Studio 93',
        link: 'https://www.studio93.it/aprilia-ludc-serve-impegno-per-rilanciare-identita-della-nostra-comunita'
    },
    {
        id: 'rassegna-2025-11-13',
        data: '2025-11-13',
        titolo: 'Tutela dell’ambiente: proposta di un Comitato di monitoraggio',
        testo:
            'La testata riferisce la proposta UDC di istituire un comitato permanente ' +
            'per il monitoraggio ambientale.',
        fonte: 'Radio Studio 93',
        link: 'https://www.studio93.it/tutela-dellambiente-ludc-di-aprilia-torna-a-proporre-il-comitato-di-monitoraggio'
    }
];
