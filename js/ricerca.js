'use strict';
window.UDCInitSearch = function ({
    d,
    safeUrl,
    archiveDate,
    eventId,
    safeDocumentName,
    books,
    profiles,
    fotoArchivio,
    asset,
    program,
    programUrl,
    groups,
    civicSources,
    civicPage,
    content
}) {
    // Ricerca globale: usa esclusivamente i cataloghi pubblici già caricati.
    const globalSearch = (event) => {
        let opener = event.currentTarget;
        const panel = document.createElement('dialog');
        panel.id = 'global-search';
        panel.style.cssText =
            'box-sizing:border-box;width:min(760px,94vw);max-height:85dvh;overscroll-beha' +
            'vior:contain;overflow:auto;border:1px solid ' +
            '#b6c4d7;border-radius:14px;padding:24px;color:#102b50;background:white';
        const shadow = panel
            .appendChild(document.createElement('div'))
            .attachShadow({ mode: 'open' });
        shadow.innerHTML =
            '<style>\n        :host{font:16px/1.5 system-ui,sans-serif;color:#102b50}\n    ' +
            '    *{box-sizing:border-box} h2{font-size:1.4rem;margin:0} ' +
            'h3{font-size:1.05rem;line-height:1.4} p{margin:8px 0} ' +
            'a{color:#15457a;overflow-wrap:anywhere}\n        ' +
            '.head{display:flex;align-items:center;justify-content:space-between;gap:12px' +
            ';margin-bottom:16px}\n        button{appearance:none;position:static;display:' +
            'inline-flex;align-items:center;justify-content:center;min-height:44px;paddin' +
            'g:10px 16px;border:1px solid #102b50;border-radius:7px;background:#102b50;co' +
            'lor:white;font:inherit;font-weight:600;cursor:pointer}\n        ' +
            '.close{background:white;color:#102b50;padding:8px 12px;flex:none}\n        ' +
            'input,select{display:block;width:100%;min-height:44px;border:1px solid ' +
            '#aab8c9;border-radius:7px;background:white;color:#102b50;padding:8px;font:in' +
            'herit}\n        label{display:block;font-size:.9rem} ' +
            '.filters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px' +
            ';margin:12px 0}\n        .submit,#global-results>' +
            'button{width:100%;margin:8px 0} #global-count{font-weight:600} ' +
            ':focus-visible{outline:2px solid #2484cf;outline-offset:2px}\n        ' +
            '@media(max-width:600px){.filters{grid-template-columns:1fr 1fr}.filters ' +
            'label:last-child{grid-column:1/-1}}\n        </style>' +
            ('<div class="head"><h2 id="global-search-title">Cerca nel sito</h2><button ' +
                'type="button" class="close" id="global-close">Chiudi ×</button>') +
            ('</div><form id="global-search-form" role="search"><label for="global-query">' +
                'Parole chiave</label>') +
            ('<input id="global-query" type="search" placeholder="Articoli, documenti, ' +
                'eventi…" autocomplete="off" enterkeyhint="search">') +
            ('<div class="filters"><label>Categoria<select id="global-category"><option ' +
                'value="">Tutte</option>') +
            ('</select></label><label>Anno<select id="global-year"><option value="">' +
                'Tutti</option></select>') +
            ('</label><label>Ordine<select id="global-order"><option value="score">' +
                'Rilevanza</option><option value="date">Data</option>') +
            ('</select></label></div><button class="submit" type="submit">Cerca</button>' +
                '</form><p id="global-count" role="status" aria-live="polite">') +
            ('</p><div id="global-results"></div><hr><p>Ricerca esterna: <a ' +
                'id="global-national" target="_blank" rel="noopener noreferrer">UDC Italia ' +
                '↗</a> · <a id="global-news" target="_blank" rel="noopener noreferrer">' +
                'Stampa online ↗</a>') +
            `</p><p>Fonti comunali (consultazione separata): <a href="${civicPage}">Albo Pretorio e trasparenza</a>` +
            `</p>`;
        shadow.getElementById('global-close').addEventListener('click', () => panel.close());
        panel.setAttribute('aria-label', 'Cerca nel sito');
        document.body.append(panel);
        const get = (id) => shadow.getElementById(id),
            rows = [];
        const norm = (v) =>
            String(v ?? '')
                .normalize('NFKD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLocaleLowerCase('it');
        const add = (category, title, description, date, url, extra = '') => {
            if (title && safeUrl(url))
                rows.push({
                    category,
                    title: String(title),
                    description: String(description || ''),
                    date: String(date || ''),
                    url: safeUrl(url),
                    extra: String(extra || '')
                });
        };
        for (const x of d.comunicati || [])
            add(
                'Stampa',
                x.titolo,
                x.testo,
                x.data,
                safeUrl(x.link) || 'comunicati.html',
                [x.fonte, x.autore, x.argomento].join(' ')
            );
        for (const x of d.eventi || [])
            add(
                'Eventi',
                x.titolo,
                x.descrizione,
                x.data,
                'eventi.html?anno=' +
                    encodeURIComponent(archiveDate(x).slice(0, 4)) +
                    '#' +
                    encodeURIComponent(eventId(x)),
                x.luogo
            );
        for (const [items, folder, category] of [
            [d.documenti, 'documenti', 'Documenti'],
            [d.lettere, 'lettere', 'Lettere']
        ])
            for (const x of items || []) {
                if (
                    x.pubblica !== true ||
                    x.verifica_privacy !== true ||
                    !/^20\d{2}$/.test(String(x.anno)) ||
                    !safeDocumentName(x.file)
                )
                    continue;
                add(
                    category,
                    x.titolo,
                    x.descrizione,
                    x.data,
                    folder + '/' + x.anno + '/' + encodeURIComponent(x.file),
                    [
                        x.mittente,
                        x.destinatario,
                        x.materia,
                        x.fascicolo,
                        x.protocollo,
                        x.esito_testo,
                        x.categoria,
                        x.data_trasmissione,
                        x.stato_invio,
                        x.modalita_invio
                    ].join(' ')
                );
            }
        for (const x of books)
            add(
                'Cultura',
                x.titolo,
                x.descrizione,
                x.anno,
                'cultura.html',
                [x.autori, x.editore, x.isbn, x.tema, x.sottotitolo].join(' ')
            );
        for (const x of profiles)
            add(
                'Organi',
                x.nome,
                x.incarico,
                x.data_nomina,
                x.consiglio && !x.coordinamento && !x.direttivo
                    ? 'consiglio-generale.html'
                    : 'organi.html',
                x.testo
            );
        for (const x of fotoArchivio)
            add('Fotografie', x.titolo, x.descrizione, x.data, asset(x.file));
        if (program && programUrl)
            add(
                'Programma',
                program.titolo || 'Programma 2027–2032',
                program.descrizione,
                program.data,
                programUrl
            );
        for (const group of groups)
            for (const [label, url] of group.children || [[group.label, group.href]])
                add('Pagine', label, 'Pagina istituzionale UDC Aprilia', '', url);
        for (const [id, title, desc] of civicSources)
            add(
                'Fonti istituzionali',
                title,
                desc + ' Fonte esterna ufficiale del Comune di Aprilia.',
                '',
                civicPage + '#fonte-' + id,
                'atti amministrativi comune Aprilia'
            );
        add('Pagine', 'UDC Italia', 'Sito nazionale ufficiale', '', d.nazionale);
        for (const [key, url, label] of [
            ['missione', 'missione.html', 'Missione'],
            ['programma', 'programma.html', 'Programma 2027–2032'],
            ['rete', 'rete-udc.html', 'Attività UDC'],
            ['tesseramento', 'tesseramento.html', 'Tesseramento'],
            ['collegamenti', 'collegamenti.html', 'Rete territoriale']
        ]) {
            const doc = new DOMParser().parseFromString(content[key] || '', 'text/html');
            const existing = rows.find((x) => x.category === 'Pagine' && x.url === safeUrl(url));
            if (existing) existing.extra = doc.body.textContent || '';
            else add('Pagine', label, 'Pagina istituzionale', '', url, doc.body.textContent);
        }
        const unique = new Map();
        for (const x of rows) {
            const key = x.category + '|' + norm(x.title) + '|' + x.date;
            if (
                !unique.has(key) ||
                (!x.url.includes('news.google.com') &&
                    unique.get(key).url.includes('news.google.com'))
            )
                unique.set(key, x);
        }
        const index = [...unique.values()];
        for (const c of [...new Set(index.map((x) => x.category))].sort())
            get('global-category').add(new Option(c, c));
        for (const y of [
            ...new Set(index.map((x) => x.date.match(/^20\d{2}/)?.[0]).filter(Boolean))
        ]
            .sort()
            .reverse())
            get('global-year').add(new Option(y, y));
        let limit = 20;
        function renderSearch() {
            const q = get('global-query').value.trim(),
                words = norm(q).split(/\s+/).filter(Boolean),
                cat = get('global-category').value,
                year = get('global-year').value;
            const matches = index
                .filter(
                    (x) =>
                        (!cat || x.category === cat) &&
                        (!year || x.date.startsWith(year)) &&
                        words.every((w) =>
                            norm(
                                [x.title, x.description, x.extra, x.date, x.category].join(' ')
                            ).includes(w)
                        )
                )
                .map((x) => ({
                    ...x,
                    score: words.reduce((n, w) => n + (norm(x.title).includes(w) ? 5 : 1), 0)
                }))
                .sort(
                    (a, b) =>
                        (get('global-order').value === 'score' ? b.score - a.score : 0) ||
                        b.date.localeCompare(a.date) ||
                        a.title.localeCompare(b.title, 'it')
                );
            get('global-count').textContent = matches.length + ' risultati';
            const out = get('global-results');
            out.replaceChildren();
            for (const x of matches.slice(0, limit)) {
                const article = document.createElement('article');
                article.style.cssText = 'border-top:1px solid #dce3eb;padding:14px 0';
                const meta = document.createElement('small');
                meta.textContent = x.category + (x.date ? ' · ' + x.date : '');
                const h = document.createElement('h3');
                h.style.margin = '6px 0';
                const a = document.createElement('a');
                a.href = x.url;
                a.textContent = x.title;
                if (new URL(x.url).origin !== location.origin) {
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                }
                h.append(a);
                const p = document.createElement('p');
                p.textContent = x.description.slice(0, 350);
                article.append(meta, h, p);
                out.append(article);
            }
            if (matches.length > limit) {
                const more = document.createElement('button');
                more.type = 'button';
                more.textContent = 'Mostra altri risultati';
                more.onclick = () => {
                    limit += 20;
                    renderSearch();
                };
                out.append(more);
            }
            get('global-national').href =
                'https://www.google.com/search?q=' + encodeURIComponent('site:udc-italia.it ' + q);
            get('global-news').href =
                'https://news.google.com/search?q=' +
                encodeURIComponent('UDC Aprilia ' + q) +
                '&hl=it&gl=IT&ceid=IT:it';
        }
        get('global-search-form').addEventListener('submit', (e) => {
            e.preventDefault();
            e.stopPropagation();
            get('global-query').blur();
            limit = 20;
            renderSearch();
        });
        get('global-search-form').addEventListener('change', (e) => {
            if (e.target.tagName === 'SELECT') {
                limit = 20;
                renderSearch();
            }
        });
        panel.addEventListener('close', () => {
            if (opener?.isConnected) opener.focus({ preventScroll: true });
        });
        const openSearch = (trigger) => {
            if (trigger?.currentTarget) opener = trigger.currentTarget;
            if (!panel.open) panel.showModal();
            shadow.getElementById('global-close').focus({ preventScroll: true });
            panel.scrollTop = 0;
            limit = 20;
            renderSearch();
        };
        document
            .querySelectorAll('[data-global-search]')
            .forEach((b) => b.addEventListener('click', openSearch));
        openSearch();
    };
    document
        .querySelectorAll('[data-global-search]')
        .forEach((button) => button.addEventListener('click', globalSearch, { once: true }));
};
