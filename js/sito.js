(async () => {
    'use strict';
    const d = window.UDC;
    const page = document.body.dataset.page || 'home';
    const asset = (f) =>
        f.startsWith('pubblicazioni/foto/')
            ? 'pubblicazioni/foto/' + encodeURIComponent(f.slice('pubblicazioni/foto/'.length))
            : `assets/${encodeURIComponent(f)}`;
    const escape = window.UDCUtils.escapeHtml;
    const { civicSources, civicPage, groups } = window.UDCConfig;
    const nav = groups
        .map((group) => {
            const active = group.pages.includes(page);
            const link = `<a href="${group.href}"${active ? ' class="active" aria-current="location"' : ''}>${group.label}</a>`;
            return group.children
                ? `<details class="nav-group"${active ? ' data-active="true"' : ''}><summary>${group.label}<span aria-hidden="true">⌄</span>` +
                      ('</summary><div class="nav-submenu">' +
                          `${group.children.map(([label, href]) => `<a href="${href}"${location.pathname.endsWith('/' + href) ? ' aria-current="page"' : ''}>${label}</a>`).join('')}` +
                          '</div>') +
                      `</details>`
                : link;
        })
        .join('');
    const header =
        '<style>\n.header .global-search-toggle{display:inline-flex;align-items:center' +
        ';justify-content:center;gap:6px;flex:none;min-height:44px;padding:0 ' +
        '10px;background:#fff;color:#102b50;border:1px solid ' +
        '#b6c4d7;border-radius:6px;cursor:pointer;font:inherit;font-size:.8rem}\n' +
        '.header .global-search-toggle svg{flex:none;display:block}\n.header ' +
        '.global-search-toggle:focus-visible,.header ' +
        '.toggle:focus-visible{outline:3px solid #2484cf;outline-offset:-3px}\n' +
        '@media(min-width:1161px){.header .header-inner{gap:clamp(8px,1vw,16px)}.head' +
        'er .menu .global-search-toggle{margin:0;min-width:44px}}\n' +
        '@media(min-width:1161px) and (max-width:1399px){.header ' +
        '.global-search-label{display:none}.header ' +
        '.global-search-toggle{width:44px;padding:0}}\n@media(max-width:1160px){\n' +
        '.header .header-inner{display:grid;grid-template-columns:minmax(0,1fr) 44px ' +
        '44px;align-items:center;gap:8px;min-height:0;padding:10px 0}\n.header ' +
        '.brand{min-width:0;margin:0;gap:8px}\n.header .brand ' +
        'img{width:clamp(36px,10vw,54px);height:clamp(36px,10vw,54px);flex:none}\n' +
        '.header .brand span{min-width:0}\n.header .brand ' +
        'strong{font-size:clamp(1rem,4.5vw,1.45rem);line-height:1.1}\n.header .brand ' +
        'small{font-size:clamp(.55rem,2vw,.7rem);letter-spacing:.025em;line-height:1.' +
        '25;margin-top:4px}\n.header .global-search-toggle,.header ' +
        '.toggle{box-sizing:border-box;width:44px;height:44px;min-width:44px;max-widt' +
        'h:44px;min-height:44px;padding:0;border-radius:6px;display:flex;align-items:' +
        'center;justify-content:center}\n.header .global-search-label{display:none}\n' +
        '.header .menu{grid-column:1/-1;min-width:0}\n}\n</style>' +
        ('<a class="skip" href="#contenuto">Vai al contenuto</a><div class="topline">' +
            '</div><div class="utility">') +
        ('<div class="container">Unione dei Democratici Cristiani e di Centro · ' +
            'Aprilia</div></div><header class="header">') +
        ('<div class="container header-inner"><a class="brand" href="index.html"><img ' +
            'src="assets/logo.png" alt="Logo UDC Aprilia">') +
        ('<span><strong>UDC Aprilia</strong><small>Coordinamento comunale</small>' +
            '</span></a><button type="button" data-global-search aria-label="Cerca nel ' +
            'sito" title="Cerca nel sito" class="global-search-toggle">') +
        ('<svg width="20" height="20" viewBox="0 0 24 24" fill="none" ' +
            'stroke="currentColor" stroke-width="2" aria-hidden="true">') +
        ('<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><span ' +
            'class="global-search-label">Cerca</span>') +
        ('</button><button type="button" class="toggle" aria-label="Apri il menu" ' +
            'aria-expanded="false" aria-controls="menu">☰</button>') +
        ('<nav id="menu" class="menu" aria-label="Navigazione principale">' +
            `${nav}` +
            '<a class="national" href="' +
            `${d.nazionale}` +
            '" target="_blank" rel="noopener noreferrer">UDC nazionale ↗</a>') +
        `</nav></div></header>`;
    // Un solo collegamento a Cultura nel footer. Eliminati i link ripetuti.
    const footer =
        '<footer class="footer"><div class="container"><div class="foot-grid"><div>' +
        '<div class="logo-foot">' +
        ('<span class="logo-foot-disc"><img src="assets/logo.png" alt="Logo UDC ' +
            'Aprilia"></span><div>') +
        ('<h3>UDC Aprilia</h3><p>Unione dei Democratici Cristiani e di Centro<br>' +
            'Coordinamento comunale di Aprilia</p>') +
        ('</div></div></div><div><h3>Il coordinamento</h3><div class="foot-list"><a ' +
            'href="missione.html">Missione</a>') +
        ('<a href="programma.html">Programma 2027–2032</a><a href="cultura.html">' +
            'Cultura e libri</a>') +
        ('<a href="organi.html">Direzione e direttivo</a><a href="rete-udc.html">' +
            'Attività UDC</a><a href="consiglio-generale.html">Consiglio generale</a>') +
        ('<a href="tesseramento.html">Tesseramento</a><a href="contatti.html">' +
            'Contatti</a></div></div>') +
        ('<div><h3>Informazione e documenti</h3><div class="foot-list"><a ' +
            'href="notizie.html">Osservatorio notizie</a>') +
        ('<a href="eventi.html">Eventi</a><a href="comunicati.html">Rassegna ' +
            'stampa</a><a href="archivio-comunicati.html">Comunicati ufficiali</a>') +
        ('<a href="archivio-lettere.html">Lettere ed esiti istituzionali</a><a ' +
            'href="foto.html">Archivio fotografico</a>') +
        `<a href="collegamenti.html">Rete territoriale</a><a href="${civicPage}">Fonti istituzionali e trasparenza</a>` +
        `<a href="${d.nazionale}" target="_blank" rel="noopener noreferrer">UDC nazionale ↗</a></div>` +
        ('</div></div><div class="footer-bottom">© <span id="anno"></span> UDC ' +
            'Aprilia · Sito informativo del coordinamento territoriale. <a ' +
            'href="privacy.html">Privacy</a>') +
        `</div></div></footer>`;
    const heading = (title, description) =>
        '<div class="page-head"><div class="container"><div class="breadcrumb"><a ' +
        'href="index.html">Home</a> / ' +
        `${escape(title)}` +
        '</div><h1>' +
        `${escape(title)}` +
        '</h1><p>' +
        `${escape(description)}` +
        '</p></div></div>';
    // Un solo catalogo e un solo componente grafico per tutti gli organi.
    const profiles = window.UDCPubblicazioni?.profili || [];
    const profilePath = (person, file, version) =>
        `pubblicazioni/profili/${encodeURIComponent(person.id)}/${encodeURIComponent(file)}${version ? `?v=${encodeURIComponent(version)}` : ''}`;
    const profileContent = (person) => {
        const blocks = (person.testo || '').split(/\r?\n\s*\r?\n/).filter(Boolean);
        const introduction = blocks[0]?.startsWith('## ') ? '' : blocks.shift() || '';
        const details = blocks
            .map((block) => {
                if (block.startsWith('## ')) {
                    const [heading, ...lines] = block.split(/\r?\n/);
                    return `<h4>${escape(heading.slice(3))}</h4>${lines.length ? `<p>${escape(lines.join(' '))}</p>` : ''}`;
                }
                return `<p>${escape(block)}</p>`;
            })
            .join('');
        const attachments = person.allegati
            .map((row) => {
                const title =
                    row.file === 'curriculum.pdf'
                        ? 'Curriculum completo (PDF)'
                        : `${row.titolo} (${row.immagine ? 'immagine' : 'PDF'})`;
                return `<li><a href="${escape(profilePath(person, row.file, row.versione))}" target="_blank" rel="noopener noreferrer">${escape(title)}</a></li>`;
            })
            .join('');
        const contact = person.contatto
            ? `<p class="coordinator-contact"><a href="mailto:${escape(person.contatto)}">${escape(person.contatto)}</a></p>`
            : '';
        if (!introduction && !details && !attachments && !contact) return '';
        return (
            '<section class="coordinator-bio" aria-label="Profilo di ' +
            `${escape(person.nome)}` +
            '">\n            ' +
            `${introduction ? `<p>${escape(introduction)}</p>` : ''}` +
            '\n            ' +
            `${details || attachments ? `<details><summary>Curriculum e approfondimenti</summary>${details}${attachments ? `<ul>${attachments}</ul>` : ''}</details>` : ''}` +
            '\n            ' +
            `${contact}` +
            '\n        </section>'
        );
    };
    const people = (
        arr,
        empty = 'La composizione sarà comunicata attraverso i canali ufficiali del coordinamento.'
    ) => {
        if (!arr.length) return `<div class="empty">${escape(empty)}</div>`;
        const cards = arr
            .map((person) => {
                const portrait = person.foto
                    ? '<img src="' +
                      `${escape(profilePath(person, person.foto, person.foto_versione))}` +
                      '" alt="Ritratto di ' +
                      `${escape(person.nome)}` +
                      '" loading="lazy" decoding="async">'
                    : '<div class="portrait-placeholder" aria-hidden="true">Foto</div>';
                return (
                    `<article class="card profile">
                <div class="portrait-ring">${portrait}</div>` +
                    `
                <div class="card-content">
                    <h3>${escape(person.nome)}</h3>` +
                    ('\n                    <p>' +
                        `${escape(person.incarico)}` +
                        '</p>' +
                        `${person.data_nomina ? `<p class="meta">Nomina: ${escape(person.data_nomina)}</p>` : ''}` +
                        `${person.data_fine ? `<p class="meta">Fine incarico: ${escape(person.data_fine)}</p>` : ''}` +
                        '\n                    ' +
                        `${
                            person.coordinamento && (person.direttivo || person.consiglio)
                                ? '<p class="profile-memberships">' +
                                  `${[person.direttivo ? 'Direttivo' : '', person.consiglio ? 'Consiglio generale' : ''].filter(Boolean).join(' · ')}` +
                                  '</p>'
                                : ''
                        }` +
                        '\n                    ' +
                        `${profileContent(person)}` +
                        '\n                </div>') +
                    `
            </article>`
                );
            })
            .join('');
        return `<div class="grid profile-grid">${cards}</div>`;
    };
    const today = new Date().toISOString().slice(0, 10);
    const activeProfiles = profiles.filter((p) => !p.data_fine || p.data_fine >= today);
    const formerProfiles = profiles.filter((p) => p.data_fine && p.data_fine < today);
    const leadership = activeProfiles.filter((person) => person.coordinamento);
    // Una persona con più incarichi non compare due volte nella stessa pagina.
    const directors = activeProfiles.filter((person) => person.direttivo && !person.coordinamento);
    const council = activeProfiles.filter((person) => person.consiglio && !person.coordinamento);
    const safeUrl = (value) =>
        window.UDCUtils.validateUrl(value, { base: location.href, protocols: ['https:', 'http:'] });
    // Le due sezioni condividono il catalogo generato dalle cartelle approvate.
    const program = window.UDCPubblicazioni?.programma || null;
    const programUrl = program
        ? `pubblicazioni/programma/${encodeURIComponent(program.file)}?v=${encodeURIComponent(program.versione)}`
        : '';
    const books = window.UDCPubblicazioni?.cultura || [];
    const bookCards = (items) =>
        items.length
            ? items
                  .map((book) => {
                      const cover = book.copertina
                          ? '<figure class="libro-immagine">\n                <img ' +
                            'src="pubblicazioni/cultura/' +
                            `${encodeURIComponent(book.id)}` +
                            '/' +
                            `${encodeURIComponent(book.copertina)}` +
                            '?v=' +
                            `${encodeURIComponent(book.versione)}` +
                            '" alt="Copertina di ' +
                            `${escape(book.titolo)}` +
                            '" loading="lazy" decoding="async">' +
                            ('\n                <figcaption>Copertina del libro</figcaption>\n              ' +
                                ' </figure>')
                          : '<div class="libro-cover" aria-hidden="true"><span>Biblioteca delle ' +
                            'idee</span><strong>' +
                            `${escape(book.titolo)}` +
                            '</strong><small>' +
                            `${escape(book.autori)}` +
                            '</small></div>';
                      const info = [
                          book.editore,
                          book.anno,
                          book.isbn ? `ISBN ${book.isbn}` : ''
                      ].filter(Boolean);
                      // Solo collegamenti HTTPS assoluti, anche se il catalogo venisse modificato a mano.
                      const bookLink = (url, label) =>
                          typeof url === 'string' && url.startsWith('https://') && safeUrl(url)
                              ? `<a class="text-link" href="${escape(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
                              : '';
                      return (
                          '<article class="libro-card">\n            ' +
                          `${cover}` +
                          '\n            <div class="libro-info">\n                ' +
                          `${book.tema ? `<span class="kicker">${escape(book.tema)}</span>` : ''}` +
                          '\n                <h3>' +
                          `${escape(book.titolo)}` +
                          '</h3>\n                ' +
                          `${book.sottotitolo ? `<p class="libro-subtitle">${escape(book.sottotitolo)}</p>` : ''}` +
                          '\n                <p class="libro-autori">' +
                          `${escape(book.autori)}` +
                          '</p>\n                ' +
                          `${book.descrizione ? `<p>${escape(book.descrizione)}</p>` : ''}` +
                          '\n                ' +
                          `${info.length ? `<p class="libro-dati">${escape(info.join(' · '))}</p>` : ''}` +
                          '\n                ' +
                          `${book.nota ? `<p class="libro-nota">${escape(book.nota)}</p>` : ''}` +
                          '\n                <div class="libro-links">\n                    ' +
                          `${bookLink(book.link_editore, 'Consulta la scheda dell’editore')}` +
                          '\n                    ' +
                          `${book.link_pubblicazione !== book.link_editore ? bookLink(book.link_pubblicazione, 'Consulta la pubblicazione o la ricerca') : ''}` +
                          '\n                </div>\n                ' +
                          `${book.nota_link ? `<p class="libro-link-note">${escape(book.nota_link)}</p>` : ''}` +
                          '\n            </div>' +
                          `
        </article>`
                      );
                  })
                  .join('')
            : '<p class="note">Il catalogo non contiene ancora pubblicazioni.</p>';
    const programPublished = () =>
        '\n        ' +
        `${heading('Programma amministrativo 2027–2032', 'Consulta il documento programmatico disponibile per la pubblicazione.')}` +
        '\n        <section class="prog2027-hero" aria-labelledby="prog2027-title">' +
        ('\n            <div class="container prog2027-grid">\n                <div>\n   ' +
            '                 <span class="prog2027-kicker">UDC APRILIA · AMMINISTRATIVE ' +
            '2027</span>') +
        ('\n                    <h2 id="prog2027-title">Il programma 2027–2032</h2>\n   ' +
            '                 <p class="prog2027-intro">Consulta il testo integrale ' +
            'nella versione PDF pubblicata. Il documento costituisce la fonte di ' +
            'riferimento per i contenuti di questa pagina.</p>') +
        ('\n                    <div class="prog2027-status" role="status">\n           ' +
            '             <span class="prog2027-status-dot" aria-hidden="true">') +
        ('</span>\n                        <div><strong>Documento disponibile</strong>' +
            '<span>Versione corrente in formato PDF.</span>') +
        ('</div>\n                    </div>\n                    <div ' +
            'class="prog2027-actions">\n                        <a href="' +
            `${escape(programUrl)}` +
            '" class="prog2027-primary" target="_blank" rel="noopener noreferrer">Leggi ' +
            'il programma (PDF) ↗</a>') +
        `
                        <a href="${escape(programUrl)}" class="prog2027-secondary" download>Scarica il PDF</a>` +
        ('\n                    </div>\n                </div>\n                <aside ' +
            'class="prog2027-side" aria-label="Informazioni sul documento">') +
        ('\n                    <img src="assets/logo.png" alt="Emblema UDC Aprilia" ' +
            'class="prog2027-logo">') +
        ('\n                    <span class="prog2027-side-caption">DOCUMENTI ' +
            'PROGRAMMATICI</span>\n                    <strong class="prog2027-bigyear">' +
            '2027<span>—</span>2032</strong>') +
        ('\n                    <div class="prog2027-side-rule"></div>\n                ' +
            '    <p>Il PDF contiene il testo di riferimento. Eventuali aggiornamenti ' +
            'sostituiscono la versione precedente.</p>') +
        ('\n                    <span class="prog2027-side-foot">COORDINAMENTO ' +
            'COMUNALE · APRILIA</span>') +
        ('\n                </aside>\n            </div>\n        </section>\n        ' +
            '<section class="section section-white prog2027-process">') +
        ('\n            <div class="container">\n                <h2>Consultazione del ' +
            'documento</h2>\n                <p class="section-lead">Per la data e gli ' +
            'estremi di approvazione fare riferimento al PDF. L’eventuale programma ' +
            'elettorale depositato seguirà le procedure previste dalla normativa ' +
            'applicabile.</p>') +
        `
            </div>
        </section>`;
    const prettyDate = (value) => window.UDCUtils.formatDate(value, 'long');
    const eventId = (e) =>
        e.id === 'evento-2026-11-18-pomezia' ? 'incontro-pomezia-2026' : String(e.id || '');
    const eventPhoto = (e) => (e.foto && /^[a-zA-Z0-9_.-]+$/.test(e.foto) ? asset(e.foto) : '');
    const eventFeature = (e) => {
        const photo = eventPhoto(e),
            source = safeUrl(e.link);
        return (
            `<section class="incontro-event-page" id="${escape(eventId(e))}" aria-labelledby="incontro-event-title">` +
            `<div class="container"><div class="incontro-event-grid"${photo ? '' : ' style="grid-template-columns:1fr"'}>` +
            ('<div class="incontro-event-copy"><span class="incontro-event-tag">IN PRIMO ' +
                'PIANO · ' +
                `${escape(prettyDate(e.data))}` +
                '</span>') +
            `<h2 id="incontro-event-title">${escape(e.titolo)}</h2><div class="incontro-event-facts"><div>` +
            `<span>Data</span><strong>${escape(prettyDate(e.data))}</strong></div><div><span>Luogo</span>` +
            ('<strong>' +
                `${escape(e.luogo || 'Aprilia')}` +
                '</strong></div></div><p style="white-space:pre-line">' +
                `${escape(e.descrizione || '')}` +
                '</p>' +
                `${source ? `<a class="incontro-button" href="${escape(source)}" target="_blank" rel="noopener noreferrer">Leggi la fonte ↗</a>` : ''}` +
                '</div>' +
                `${
                    photo
                        ? '<a class="incontro-event-art" href="' +
                          `${escape(photo)}` +
                          '" target="_blank" rel="noopener noreferrer" aria-label="Apri immagine ' +
                          'originale"><img src="' +
                          `${escape(photo)}` +
                          '" alt="' +
                          `${escape(e.titolo)}` +
                          '" loading="eager"></a>'
                        : ''
                }` +
                '</div>') +
            `</div></section>`
        );
    };
    const eventCards = (arr) =>
        arr.length
            ? '<div class="grid two">' +
              `${arr
                  .map(
                      (e) =>
                          '<article class="card" id="' +
                          `${escape(eventId(e))}` +
                          '">' +
                          `${e.foto && /^[a-zA-Z0-9_.-]+$/.test(e.foto) ? `<img class="card-img" src="${asset(e.foto)}" alt="${escape(e.titolo)}" loading="lazy">` : ''}` +
                          '<div class="card-content">' +
                          ('<div class="meta">' +
                              `${escape(prettyDate(e.data))}` +
                              ' · ' +
                              `${escape(e.luogo || 'Aprilia')}` +
                              ' · ' +
                              `${e.tipo === 'organizzato' ? 'Organizzato da UDC Aprilia' : 'Partecipazione / iniziativa seguita'}` +
                              '</div>') +
                          ('<h3>' +
                              `${escape(e.titolo)}` +
                              '</h3><p style="white-space:pre-line">' +
                              `${escape(e.descrizione)}` +
                              '</p>' +
                              `${
                                  safeUrl(e.link)
                                      ? `<a class="text-link" href="${escape(safeUrl(e.link))}" target="_blank" rel="noopener noreferrer">Leggi la fonte ↗</a>`
                                      : eventPhoto(e)
                                        ? '<a class="text-link" href="' +
                                          `${escape(eventPhoto(e))}` +
                                          '" target="_blank" rel="noopener noreferrer">' +
                                          `${e.id === 'evento-2026-11-18-pomezia' ? 'Leggi la locandina' : 'Apri immagine originale'}` +
                                          ' ↗</a>'
                                        : ''
                              }` +
                              '</div>') +
                          `</article>`
                  )
                  .join('')}` +
              '</div>'
            : '<p class="note">Non ci sono attività pubblicate.</p>';
    // La pagina Rassegna stampa mostra solo gli articoli pertinenti a Fazio / UDC Aprilia.
    const pressRelevant = (item) => {
        const title = String(item.titolo || '');
        return /\bpietro\s+fazio\b|\budc\b.{0,65}\baprilia\b|\baprilia\b.{0,65}\budc\b|\bfazio\b.{0,90}\baprilia\b|\baprilia\b.{0,90}\bfazio\b/i.test(
            title
        );
    };
    const pressCards = (arr) =>
        arr.length
            ? '<div class="grid two">' +
              `${arr
                  .map(
                      (c) =>
                          '<article class="card" data-date="' +
                          `${escape(c.data || '')}` +
                          '" data-title="' +
                          `${escape(c.titolo || '')}` +
                          '" data-author="' +
                          `${escape(c.autore || '')}` +
                          '" data-source="' +
                          `${escape(c.fonte || '')}` +
                          '" data-topic="' +
                          `${escape(c.argomento || c.testo || '')}` +
                          '">' +
                          ('<div class="card-content"><div class="meta">' +
                              `${escape(prettyDate(c.data))}` +
                              ' · ' +
                              `${escape(c.fonte || 'Testata')}` +
                              `${c.tipo_link === 'aggregatore' ? ' · collegamento Google News' : ''}` +
                              '</div>') +
                          ('<h3>' +
                              `${escape(c.titolo)}` +
                              '</h3>' +
                              `${c.autore ? `<p class="press-author">Di ${escape(c.autore)}</p>` : ''}` +
                              '<p>' +
                              `${escape(c.testo || '')}` +
                              '</p>' +
                              `${
                                  safeUrl(c.link)
                                      ? '<a class="text-link" href="' +
                                        `${escape(safeUrl(c.link))}` +
                                        '" target="_blank" rel="noopener noreferrer">Leggi l\'articolo sulla testata ' +
                                        '↗</a>'
                                      : ''
                              }` +
                              '</div>') +
                          `</article>`
                  )
                  .join('')}` +
              '</div>'
            : '<p class="note">Nessun articolo inserito nella rassegna stampa.</p>';
    // Scorrimento editoriale: tutti gli articoli restano accessibili nell'archivio statico sottostante.
    const pressTicker = (arr) => {
        const ordered = [...arr].sort((a, b) =>
            String(b.data || '').localeCompare(String(a.data || ''))
        );
        if (!ordered.length) return '';
        const cards = ordered
            .slice(0, 18)
            .map((c) => {
                const url = safeUrl(c.link);
                return (
                    '<article class="press-flow-item"><span class="press-flow-meta">' +
                    `${escape(prettyDate(c.data))}` +
                    ' · ' +
                    `${escape(c.fonte || 'Fonte esterna')}` +
                    `${c.tipo_link === 'aggregatore' ? ' · Google News' : ''}` +
                    '</span>' +
                    `<h3>${url ? `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(c.titolo)}</a>` : escape(c.titolo)}</h3>` +
                    `<span class="press-flow-label">${c.origine === 'ricerca_rss' ? 'Segnalazione automatica · verificare sulla testata' : 'Rassegna stampa'}</span>` +
                    `</article>`
                );
            })
            .join('');
        return (
            '<section class="press-flow" aria-label="Articoli recenti in scorrimento">' +
            '<div class="press-flow-heading">' +
            ('<div><span class="kicker">IN EVIDENZA · FONTI ESTERNE</span><h2>La stampa, ' +
                'in movimento.</h2>') +
            ('<p>Articoli su Pietro Fazio e UDC Aprilia. Lo scorrimento si ferma al ' +
                'passaggio del mouse o quando si seleziona un articolo.</p>') +
            ('</div><button class="press-flow-toggle" type="button" aria-pressed="false" ' +
                'aria-label="Metti in pausa lo scorrimento">Ⅱ Pausa</button>') +
            ('</div><div class="press-flow-window" tabindex="0" aria-label="Scorri gli ' +
                'articoli con il mouse, il dito o la tastiera">') +
            ('<div class="press-flow-track">' +
                `${cards}` +
                '</div></div><p class="press-flow-hint">Una selezione di articoli recenti. ' +
                'Per consultare e cercare tutte le pubblicazioni, apri l’archivio ' +
                'storico.</p>') +
            `</section>`
        );
    };
    // Pubblicazione deliberata: i dati privati NON devono essere inseriti nel JSON pubblico.
    // Ricezione, protocollazione, riscontro e accoglimento sono eventi distinti.
    const statoInvioLabel = {
        inviata: 'Inviata',
        consegnata: 'PEC consegnata',
        protocollata: 'Protocollata',
        'risposta-ricevuta': 'Riscontro ricevuto'
    };
    const esitoLabel = {
        'non-noto': 'Esito non comunicato',
        'in-valutazione': 'In valutazione',
        accolta: 'Richiesta accolta',
        'parzialmente-accolta': 'Parzialmente accolta',
        'non-accolta': 'Non accolta',
        'nessun-riscontro': 'Nessun riscontro documentato'
    };
    const safeDocumentName = (name) =>
        typeof name === 'string' && /^[a-zA-Z0-9_.-]+\.(pdf|docx)$/i.test(name) ? name : '';
    const safePdfName = (name) =>
        typeof name === 'string' && /^[a-zA-Z0-9_.-]+\.pdf$/i.test(name) ? name : '';
    const letterDetail = (x) => {
        const year = String(x.anno);
        const parts = [];
        for (const [label, value] of [
            ['Materia', x.materia],
            ['Fascicolo', x.fascicolo],
            ['Data trasmissione', x.data_trasmissione],
            ['Esito', x.esito_testo]
        ])
            if (value) parts.push('<p><strong>' + label + ':</strong> ' + escape(value) + '</p>');
        if (x.collegata_a) {
            const related = (d.lettere || []).find(
                (y) =>
                    (y.id || 'lettera-' + y.anno + '-' + y.file) === x.collegata_a &&
                    y.pubblica === true &&
                    y.verifica_privacy === true &&
                    /^20\d{2}$/.test(String(y.anno)) &&
                    safeDocumentName(y.file)
            );
            if (related)
                parts.push(
                    '<p><a class="text-link" href="' +
                        escape('lettere/' + related.anno + '/' + encodeURIComponent(related.file)) +
                        '">Documento collegato: ' +
                        escape(related.titolo) +
                        '</a></p>'
                );
        }
        if (x.iniziativa)
            parts.push(
                `<p><strong>Iniziativa del coordinamento:</strong> ${escape(x.iniziativa)}</p>`
            );
        if (x.modalita_invio)
            parts.push(
                `<p><strong>Modalità di trasmissione:</strong> ${escape(x.modalita_invio)}</p>`
            );
        if (
            statoInvioLabel[x.stato_invio] ||
            ['ricevuta', 'attesa', 'conclusa'].includes(x.stato_invio)
        )
            parts.push(
                '<p><strong>Stato documentale:</strong> ' +
                    `${escape(statoInvioLabel[x.stato_invio] || { ricevuta: 'Ricevuta', attesa: 'In attesa di risposta', conclusa: 'Conclusa' }[x.stato_invio])}` +
                    '</p>'
            );
        if (x.data_consegna && x.stato_invio !== 'inviata')
            parts.push(
                `<p><strong>Consegna PEC:</strong> ${escape(prettyDate(x.data_consegna))} (se documentata)</p>`
            );
        if (x.protocollo)
            parts.push(
                "<p><strong>Protocollo comunicato dall'ente:</strong> " +
                    `${escape(x.protocollo)}` +
                    `${x.data_protocollo ? ' del ' + escape(prettyDate(x.data_protocollo)) : ''}` +
                    '</p>'
            );
        if (x.data_risposta && x.stato_invio === 'risposta-ricevuta')
            parts.push(
                `<p><strong>Riscontro ricevuto:</strong> ${escape(prettyDate(x.data_risposta))}</p>`
            );
        if (x.sintesi_risposta && x.stato_invio === 'risposta-ricevuta')
            parts.push(
                `<p><strong>Sintesi del riscontro:</strong> ${escape(x.sintesi_risposta)}</p>`
            );
        if (esitoLabel[x.esito])
            parts.push(`<p><strong>Esito documentato:</strong> ${escape(esitoLabel[x.esito])}</p>`);
        if (x.nota_esito)
            parts.push(`<p><strong>Precisazioni:</strong> ${escape(x.nota_esito)}</p>`);
        const risposta = safePdfName(x.file_risposta);
        if (
            risposta &&
            x.stato_invio === 'risposta-ricevuta' &&
            x.risposta_pubblicabile === true &&
            x.verifica_privacy_risposta === true
        ) {
            parts.push(
                '<p><a class="text-link" href="' +
                    `${escape('lettere/' + year + '/' + encodeURIComponent(risposta))}` +
                    '" target="_blank" rel="noopener noreferrer">Consulta risposta pubblicabile ' +
                    '(PDF) ↗</a></p>'
            );
        } else if (x.data_risposta) {
            parts.push(
                '<p class="archive-small-note">Il riscontro integrale non è pubblicato; ' +
                    'viene riportata solo la sintesi verificata.</p>'
            );
        }
        return `<div class="letter-details">${parts.join('')}</div>`;
    };
    // Il catalogo è pubblico: pubblicare solo voci espressamente approvate e documenti verificati.
    const documentCards = (items, tipo = 'comunicato') => {
        const lettere = tipo === 'lettera';
        const label = lettere ? 'Lettere istituzionali' : 'Comunicati e documenti ufficiali';
        const categories = {
            comunicato: 'Comunicato stampa',
            nomina: 'Atto di nomina',
            delibera: 'Delibera',
            documento: 'Documento ufficiale'
        };
        const entries = (Array.isArray(items) ? items : []).filter(
            (x) =>
                x &&
                x.pubblica === true &&
                x.verifica_privacy === true &&
                /^20\d{2}$/.test(String(x.anno || '')) &&
                safeDocumentName(x.file) &&
                (!lettere ||
                    (x.direzione === 'entrata'
                        ? typeof x.mittente === 'string' && x.mittente.trim()
                        : typeof x.destinatario === 'string' && x.destinatario.trim())) &&
                typeof x.titolo === 'string' &&
                x.titolo.trim() &&
                /^\d{4}-\d{2}-\d{2}$/.test(String(x.data || '')) &&
                String(x.data).slice(0, 4) === String(x.anno)
        );
        const currentYear = new Intl.DateTimeFormat('it-IT', {
            timeZone: 'Europe/Rome',
            year: 'numeric'
        }).format(new Date());
        const years = [...new Set([currentYear, ...entries.map((x) => String(x.anno))])].sort(
            (a, b) => b.localeCompare(a)
        );
        const requested = new URLSearchParams(location.search).get('anno');
        const selectedYear = years.includes(requested) ? requested : currentYear;
        const yearFilter =
            '<div class="archive-filter"><label>Anno di consultazione <select id="archive-year">' +
            years
                .map(
                    (y) =>
                        '<option value="' +
                        y +
                        '"' +
                        (y === selectedYear ? ' selected' : '') +
                        '>' +
                        y +
                        (y === currentYear ? ' · Anno in corso' : ' · Archivio storico') +
                        '</option>'
                )
                .join('') +
            '</select></label><label>Mese <select id="archive-month"><option value="">Tutti i mesi</option>' +
            Array.from(
                { length: 12 },
                (_, i) =>
                    '<option value="' +
                    String(i + 1).padStart(2, '0') +
                    '">' +
                    new Intl.DateTimeFormat('it-IT', { month: 'long', timeZone: 'UTC' }).format(
                        new Date(Date.UTC(2000, i, 1))
                    ) +
                    '</option>'
            ).join('') +
            '</select></label></div>';
        const folder = lettere ? 'lettere' : 'documenti';
        return (
            yearFilter +
            (lettere
                ? '<div class="archive-filter"><label>Direzione <select id="letter-filter">' +
                  '<option value="">Tutte</option><option value="uscita">Inviate</option>' +
                  '<option value="entrata">Ricevute</option><option value="legacy">Da ' +
                  'classificare</option></select></label> <label>Cerca <input ' +
                  'id="letter-search" type="search" placeholder="Oggetto, ente, materia, ' +
                  'fascicolo"></label></div>'
                : '<div class="archive-filter"><label>Cerca <input id="letter-search" ' +
                  'type="search" placeholder="Titolo, descrizione, categoria"></label></div>') +
            ('<div class="archive-years">' +
                `${years
                    .map((year) => {
                        const ofYear = entries
                            .filter((x) => String(x.anno) === year)
                            .sort(
                                (a, b) =>
                                    String(b.data).localeCompare(String(a.data)) ||
                                    String(a.titolo).localeCompare(String(b.titolo), 'it')
                            );
                        const mesi = [
                            'gennaio',
                            'febbraio',
                            'marzo',
                            'aprile',
                            'maggio',
                            'giugno',
                            'luglio',
                            'agosto',
                            'settembre',
                            'ottobre',
                            'novembre',
                            'dicembre'
                        ];
                        return (
                            '<section class="archive-year" data-year="' +
                            `${year}` +
                            '"' +
                            `${year !== selectedYear ? ' hidden style="display:none"' : ''}` +
                            ' aria-label="' +
                            `${label}` +
                            ' ' +
                            `${escape(year)}` +
                            '">' +
                            ('<h2>' +
                                `${label}` +
                                ' ' +
                                `${escape(year)}` +
                                '</h2>' +
                                `${
                                    ofYear.length
                                        ? '<div class="archive-list">' +
                                          `${ofYear
                                              .map(
                                                  (x, i) =>
                                                      `${i === 0 || x.data.slice(0, 7) !== ofYear[i - 1].data.slice(0, 7) ? `<h3 class="archive-month">${mesi[Number(x.data.slice(5, 7)) - 1]} ${year}</h3>` : ''}` +
                                                      '<article class="archive-doc' +
                                                      `${lettere ? ' archive-letter' : ''}` +
                                                      '" data-month="' +
                                                      `${x.data.slice(5, 7)}` +
                                                      '" data-direction="' +
                                                      `${lettere ? escape(x.direzione || 'legacy') : ''}` +
                                                      '">' +
                                                      ('<div><div class="meta">' +
                                                          `${escape(prettyDate(x.data))}` +
                                                          ' · ' +
                                                          `${lettere ? (x.direzione === 'entrata' ? 'Lettera ricevuta' : x.direzione === 'uscita' ? 'Lettera inviata' : 'Corrispondenza istituzionale') : escape(categories[x.categoria] || categories.comunicato)}` +
                                                          `${lettere ? (x.direzione === 'entrata' ? ' · Mittente: ' + escape(x.mittente) : ' · Destinatario: ' + escape(x.destinatario)) : ''}` +
                                                          '</div>') +
                                                      ('<h3>' +
                                                          `${escape(x.titolo)}` +
                                                          '</h3>' +
                                                          `${x.descrizione ? `<p>${escape(x.descrizione)}</p>` : ''}` +
                                                          `${lettere ? letterDetail(x) : ''}` +
                                                          '</div>' +
                                                          `${
                                                              '<div class="archive-pdf-actions">' +
                                                              `${[
                                                                  ...new Set(
                                                                      [
                                                                          x.file,
                                                                          x.file_alternativo
                                                                      ].filter(safeDocumentName)
                                                                  )
                                                              ]
                                                                  .map(
                                                                      (name) =>
                                                                          '<a class="text-link" href="' +
                                                                          `${escape(folder + '/' + year + '/' + encodeURIComponent(name))}` +
                                                                          '" download="' +
                                                                          `${escape(name)}` +
                                                                          '">Scarica ' +
                                                                          `${/\.pdf$/i.test(name) ? 'PDF' : 'Word (DOCX)'}` +
                                                                          ' ↓</a>'
                                                                  )
                                                                  .join('')}` +
                                                              '</div>'
                                                          }` +
                                                          '</article>')
                                              )
                                              .join('')}` +
                                          '</div>'
                                        : `<p class="note">Nessun${lettere ? 'a lettera istituzionale' : ' comunicato'} ${lettere ? 'pubblicata' : 'pubblicato'} per questo anno.</p>`
                                }` +
                                '</section>')
                        );
                    })
                    .join('')}` +
                '</div>')
        );
    };
    const territorial = () =>
        '<div class="links-grid">' +
        `${d.linkTerritoriali
            .map(
                (x) =>
                    `<div class="territory"><div><span>${escape(x.ambito)}</span><strong>${escape(x.nome)}</strong>` +
                    ('</div>' +
                        `${x.url ? `<a class="text-link" href="${escape(x.url)}" ${x.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>Visita ↗</a>` : '<span class="muted">Link in aggiornamento</span>'}` +
                        '</div>')
            )
            .join('')}` +
        '</div>';
    // Manifesto pubblico unico: aggiornato dalla pagina di gestione tramite GitHub API.
    // Il fallback conserva le fotografie preesistenti in caso di problemi di rete.
    try {
        const catalogo = await window.UDCUtils.loadJson('foto.json', 'foto');
        if (!Array.isArray(catalogo)) throw new Error('Catalogo non valido');
        d.foto = catalogo;
    } catch (errore) {
        console.warn('Galleria: utilizzo archivio di riserva.', errore);
    }
    // Cataloghi editoriali: le fonti esterne sono inserite e approvate dal redattore.
    // L'acquisizione automatica non può verificare affidabilità, pertinenza o diritti.
    for (const [file, key, localKey] of [
        ['stampa.json', 'comunicati', 'stampa'],
        ['attivita.json', 'eventi', 'attivita'],
        ['documenti.json', 'documenti', 'documenti'],
        ['lettere.json', 'lettere', 'lettere']
    ]) {
        try {
            const catalogo = await window.UDCUtils.loadJson(file, localKey);
            if (!Array.isArray(catalogo)) throw new Error('Catalogo non valido');
            d[key] = catalogo;
        } catch (error) {
            console.warn('Catalogo ' + file + ' non disponibile:', error);
            if (key === 'documenti' || key === 'lettere') d[key] = [];
        }
    }
    const uploads = window.UDCPubblicazioni || {};
    d.foto = [
        ...(d.foto || []),
        ...(uploads.foto || [])
            .filter((x) => x.immagine)
            .map((x) => ({ ...x, file: 'pubblicazioni/foto/' + x.file }))
    ];
    const uploadSection = (key, label, pdfOnly = false) => {
        const items = (uploads[key] || []).filter((x) => !pdfOnly || !x.immagine);
        if (!items.length) return '';
        return (
            '<section class="section section-white"><div class="container"><h2>' +
            `${escape(label)}` +
            '</h2><div class="grid two">' +
            `${items
                .map((x) => {
                    const url = 'pubblicazioni/' + key + '/' + encodeURIComponent(x.file);
                    return (
                        '<article class="card">' +
                        `${x.immagine ? `<a href="${escape(url)}" target="_blank" rel="noopener"><img class="card-img" src="${escape(url)}" alt="${escape(x.titolo)}" loading="lazy"></a>` : ''}` +
                        '<div class="card-content">' +
                        ('<h3>' +
                            `${escape(x.titolo)}` +
                            '</h3>' +
                            `${x.data ? `<p>${escape(x.data)}</p>` : ''}` +
                            '<a class="text-link" href="' +
                            `${escape(url)}` +
                            '" target="_blank" rel="noopener noreferrer">' +
                            `${x.immagine ? 'Apri immagine' : 'Apri PDF'}` +
                            ' ↗</a>') +
                        `</div></article>`
                    );
                })
                .join('')}` +
            '</div>' +
            `</div></section>`
        );
    };
    const extraUploads = {
        eventi: uploadSection('eventi', 'Documentazione degli eventi'),
        galleria: uploadSection('foto', 'Documenti fotografici PDF', true),
        lettere:
            uploadSection('lettere-inviate', 'Lettere inviate') +
            uploadSection('lettere-ricevute', 'Lettere ricevute'),
        documenti: uploadSection('comunicati', 'Comunicati – nuove pubblicazioni')
    };
    d.eventi.sort((a, b) => String(b.data).localeCompare(String(a.data)));
    d.comunicati.sort((a, b) => String(b.data).localeCompare(String(a.data)));
    // Una sola sorgente per la galleria e la Home: data/foto.json.
    const fotoArchivio = Array.isArray(d.foto)
        ? d.foto.filter((f) => f && typeof f.file === 'string' && f.file.trim())
        : [];
    const fotoCasuali = [...fotoArchivio];
    // Fisher-Yates: ordine nuovo ad ogni caricamento della pagina.
    for (let i = fotoCasuali.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fotoCasuali[i], fotoCasuali[j]] = [fotoCasuali[j], fotoCasuali[i]];
    }
    const fotoHome = fotoCasuali;
    const homeSlides = fotoHome
        .map(
            (f, i) =>
                '<div class="elite-slide' +
                `${i === 0 ? ' active' : ''}` +
                '" aria-hidden="' +
                `${i !== 0}` +
                '"><img ' +
                `${i === 0 ? `src="${asset(f.file)}" fetchpriority="high"` : `data-src="${asset(f.file)}"`}` +
                ' alt="' +
                `${escape(f.titolo || 'Fotografia UDC Aprilia')}` +
                '" decoding="async">' +
                `</div>`
        )
        .join('');
    const homeDots = fotoHome
        .map(
            (f, i) =>
                '<button type="button"' +
                `${i === 0 ? ' class="is-current" aria-current="true"' : ''}` +
                ' aria-label="Mostra foto ' +
                `${i + 1}` +
                ': ' +
                `${escape(f.titolo || 'Fotografia UDC Aprilia')}` +
                '"></button>'
        )
        .join('');
    // La fascia dell'evento è visibile solo fino al giorno dell'appuntamento, in Italia.
    const todayItaly = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Rome',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date());
    const displayPomeziaFeature = todayItaly <= '2026-11-18';
    const archiveCurrentYear = new Intl.DateTimeFormat('it-IT', {
        timeZone: 'Europe/Rome',
        year: 'numeric'
    }).format(new Date());
    const archiveParams = new URLSearchParams(location.search);
    const archiveDate = (x) => (/^\d{4}-\d{2}-\d{2}$/.test(String(x.data || '')) ? x.data : '');
    const archiveYears = (items) =>
        [
            ...new Set([
                archiveCurrentYear,
                ...items.map((x) => archiveDate(x).slice(0, 4)).filter(Boolean)
            ])
        ]
            .sort()
            .reverse();
    const archiveSelection = (items) => {
        const years = archiveYears(items);
        if (archiveParams.get('anno') === 'senza-data' && items.some((x) => !archiveDate(x)))
            return 'senza-data';
        return years.includes(archiveParams.get('anno'))
            ? archiveParams.get('anno')
            : archiveCurrentYear;
    };
    const archiveMonth = /^(0[1-9]|1[0-2])$/.test(archiveParams.get('mese') || '')
        ? archiveParams.get('mese')
        : '';
    const archiveItems = (items) => {
        const y = archiveSelection(items);
        return items
            .filter((x) =>
                y === 'senza-data'
                    ? !archiveDate(x)
                    : archiveDate(x).startsWith(y + (archiveMonth ? '-' + archiveMonth : ''))
            )
            .sort((a, b) => archiveDate(b).localeCompare(archiveDate(a)));
    };
    const archiveLinks =
        '<nav class="archive-filter" aria-label="Archivi del sito"><a ' +
        'class="text-link" href="archivio-comunicati.html">Documenti</a> · <a ' +
        'class="text-link" href="archivio-lettere.html">Lettere</a> · <a ' +
        'class="text-link" href="eventi.html">Eventi</a> · <a class="text-link" ' +
        'href="comunicati.html">Stampa</a> · <a class="text-link" href="foto.html">' +
        'Fotografie</a></nav>';
    const archiveControls = (items) => {
        const selected = archiveSelection(items);
        const years = archiveYears(items);
        if (items.some((x) => !archiveDate(x))) years.push('senza-data');
        return (
            '<form class="archive-filter" method="get"><label>Anno <select name="anno">' +
            years
                .map(
                    (y) =>
                        '<option value="' +
                        y +
                        '"' +
                        (y === selected ? ' selected' : '') +
                        '>' +
                        (y === 'senza-data'
                            ? 'Senza data'
                            : y +
                              (y === archiveCurrentYear
                                  ? ' · Anno in corso'
                                  : ' · Archivio storico')) +
                        '</option>'
                )
                .join('') +
            '</select></label><label>Mese <select name="mese"><option value="">Tutti i mesi</option>' +
            Array.from({ length: 12 }, (_, i) => {
                const m = String(i + 1).padStart(2, '0');
                return (
                    '<option value="' +
                    m +
                    '"' +
                    (m === archiveMonth ? ' selected' : '') +
                    '>' +
                    new Intl.DateTimeFormat('it-IT', { month: 'long', timeZone: 'UTC' }).format(
                        new Date(Date.UTC(2000, i, 1))
                    ) +
                    '</option>'
                );
            }).join('') +
            '</select></label><button type="submit" class="btn">Consulta archivio</button></form>' +
            archiveLinks
        );
    };
    const selectedEvents = archiveItems(d.eventi);
    const selectedPhotos = archiveItems(fotoArchivio);
    const selectedPress = archiveItems(d.comunicati);
    const civicSection =
        '<section class="section section-white elite-editorial"><div ' +
        'class="container"><div class="elite-editorial-intro">' +
        ('<span class="kicker">FONTI ESTERNE UFFICIALI</span><h2>Consulta gli atti e ' +
            'i servizi del Comune</h2>') +
        ('<p>Accesso diretto alle fonti amministrative. UDC Aprilia è un sito ' +
            'politico autonomo, distinto dal Comune. Gli atti rimangono sui portali ' +
            'originali; disponibilità e aggiornamento dipendono dagli enti ' +
            'responsabili.</p>') +
        ('</div><div class="elite-editorial-grid">' +
            `${civicSources
                .map(
                    ([id, title, desc, url]) =>
                        `<article id="fonte-${id}" class="elite-editorial-card"><span class="kicker">COMUNE DI APRILIA</span>` +
                        ('<h3>' +
                            `${escape(title)}` +
                            '</h3><p>' +
                            `${escape(desc)}` +
                            '</p><a class="text-link" href="' +
                            `${escape(url)}` +
                            '" target="_blank" rel="noopener noreferrer">Apri la fonte ufficiale ↗ <span ' +
                            'class="sr-only">(nuova scheda)</span>') +
                        `</a></article>`
                )
                .join('')}` +
            '</div>') +
        ('<p>Se un collegamento non funziona, consulta il portale comunale e i suoi ' +
            'collegamenti istituzionali.</p>') +
        `</div></section>`;
    const content = window.UDCBuildPages({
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
    });
    const returnNavigation =
        page === 'home'
            ? ''
            : '<nav class="return-navigation container" aria-label="Ritorno alla ' +
              'navigazione"><a href="index.html">← Torna alla home</a>' +
              `${['comunicati', 'eventi'].includes(page) ? '<a href="notizie.html">Osservatorio notizie →</a>' : ''}` +
              '</nav>';
    const homeShortcut = ['notizie', 'rete'].includes(page)
        ? '<a class="floating-home" href="index.html" aria-label="Torna alla home di ' +
          'UDC Aprilia"><span aria-hidden="true">⌂</span><span ' +
          'class="floating-home-label">Home UDC Aprilia</span></a>'
        : '';
    document.getElementById('app').innerHTML =
        header +
        ('<main id="contenuto">' +
            `${returnNavigation}` +
            `${content[page] || content.home}` +
            `${extraUploads[page] || ''}` +
            `${
                page === 'home'
                    ? '<section class="section section-white"><div class="container"><span ' +
                      'class="kicker">DOCUMENTAZIONE CIVICA</span>' +
                      ('<h2>Fonti istituzionali e trasparenza</h2><p>Albo Pretorio, Amministrazione ' +
                          'trasparente e servizi del Comune di Aprilia.</p>') +
                      `<a class="text-link" href="${civicPage}">Consulta le fonti ufficiali →</a></div></section>`
                    : ''
            }` +
            '</main>') +
        footer +
        homeShortcut;
    window.UDCInitSearch({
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
    });
    if (page === 'comunicati') {
        const flow = document.querySelector('.press-flow');
        if (flow) {
            const windowEl = flow.querySelector('.press-flow-window');
            const button = flow.querySelector('.press-flow-toggle');
            const reduced = matchMedia('(prefers-reduced-motion: reduce)');
            let paused = reduced.matches,
                hover = false,
                focused = false,
                previous = 0,
                raf = 0;
            const sync = () => {
                button.setAttribute('aria-pressed', String(paused));
                button.textContent = paused ? '▶ Riprendi' : 'Ⅱ Pausa';
                button.setAttribute(
                    'aria-label',
                    paused ? 'Riprendi lo scorrimento' : 'Metti in pausa lo scorrimento'
                );
            };
            sync();
            button.addEventListener('click', () => {
                paused = !paused;
                sync();
            });
            windowEl.addEventListener('mouseenter', () => (hover = true));
            windowEl.addEventListener('mouseleave', () => (hover = false));
            windowEl.addEventListener('focusin', () => (focused = true));
            windowEl.addEventListener('focusout', () => (focused = false));
            reduced.addEventListener?.('change', (e) => {
                if (e.matches) {
                    paused = true;
                    sync();
                }
            });
            const tick = (time) => {
                const delta = previous ? Math.min(time - previous, 80) : 0;
                previous = time;
                if (
                    !paused &&
                    !hover &&
                    !focused &&
                    !document.hidden &&
                    windowEl.scrollWidth > windowEl.clientWidth
                ) {
                    const end = windowEl.scrollWidth - windowEl.clientWidth;
                    if (windowEl.scrollLeft >= end - 1) windowEl.scrollLeft = 0;
                    else windowEl.scrollLeft += delta * 0.028;
                }
                raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
            window.addEventListener('pagehide', () => cancelAnimationFrame(raf), { once: true });
        }
    }
    if (page === 'comunicati') {
        const archive = document.querySelector('.press-archive');
        const form = document.querySelector('#press-search-form');
        if (archive && form) {
            const query = document.querySelector('#press-query');
            const field = document.querySelector('#press-field');
            const from = document.querySelector('#press-from');
            const to = document.querySelector('#press-to');
            const cards = [...archive.querySelectorAll('.press-archive-results .card')];
            const counter = archive.querySelector('.press-archive-count');
            const empty = archive.querySelector('.press-archive-empty');
            const pagination = archive.querySelector('.press-pagination');
            const pageSize = 10;
            let currentPage = 1;
            let matchedCards = [];
            const external = document.querySelector('#press-external-link');
            const normalize = (value) =>
                String(value || '')
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .toLocaleLowerCase('it-IT');
            // Interpreta eventuali operatori data digitati nel campo parole chiave.
            // Le date del form prevalgono; gli operatori non devono diventare parole da cercare.
            const searchInput = () => {
                const raw = query.value.trim();
                const embeddedFrom = raw.match(/\bafter:(\d{4}-\d{2}-\d{2})\b/i);
                const embeddedTo = raw.match(/\bbefore:(\d{4}-\d{2}-\d{2})\b/i);
                const cleaned = raw
                    .replace(/\b(?:after|before):\d{4}-\d{2}-\d{2}\b/gi, ' ')
                    .replace(/^\s*tutto\s+(?:su|riguardo\s+a)\s+/i, '')
                    .replace(/\s+/g, ' ')
                    .trim();
                return {
                    cleaned,
                    start: from.value || embeddedFrom?.[1] || '',
                    end: to.value || embeddedTo?.[1] || ''
                };
            };
            const queryMatches = (content, words) => {
                if (!words.length) return true;
                const haystack = normalize(content);
                // La ricerca UDC Aprilia + Fazio non deve escludere gli articoli
                // che citano soltanto una delle due espressioni identificative.
                const generic = new Set(['udc', 'aprilia', 'pietro', 'fazio', 'coordinatore']);
                const specifics = words.filter((w) => !generic.has(w));
                if (specifics.length) return specifics.every((w) => haystack.includes(w));
                return (
                    words.some((w) => haystack.includes(w)) &&
                    (haystack.includes('udc') || haystack.includes('fazio'))
                );
            };
            const showPage = (requestedPage, scroll = false) => {
                const totalPages = Math.ceil(matchedCards.length / pageSize);
                currentPage = Math.max(1, Math.min(requestedPage, totalPages || 1));
                cards.forEach((card) => {
                    card.hidden = true;
                });
                matchedCards
                    .slice((currentPage - 1) * pageSize, currentPage * pageSize)
                    .forEach((card) => {
                        card.hidden = false;
                    });
                pagination.replaceChildren();
                pagination.hidden = totalPages <= 1;
                if (totalPages > 1) {
                    const addButton = (label, pageNumber, disabled = false, active = false) => {
                        const button = document.createElement('button');
                        button.type = 'button';
                        button.textContent = label;
                        button.disabled = disabled;
                        if (active) button.setAttribute('aria-current', 'page');
                        button.addEventListener('click', () => showPage(pageNumber, true));
                        pagination.appendChild(button);
                    };
                    addButton('← Precedente', currentPage - 1, currentPage === 1);
                    const pages = new Set([1, totalPages]);
                    for (
                        let n = Math.max(1, currentPage - 2);
                        n <= Math.min(totalPages, currentPage + 2);
                        n++
                    )
                        pages.add(n);
                    let previous = 0;
                    [...pages]
                        .sort((a, b) => a - b)
                        .forEach((n) => {
                            if (n > previous + 1) {
                                const dots = document.createElement('span');
                                dots.textContent = '…';
                                dots.setAttribute('aria-hidden', 'true');
                                pagination.appendChild(dots);
                            }
                            addButton(String(n), n, false, n === currentPage);
                            previous = n;
                        });
                    addButton('Successiva →', currentPage + 1, currentPage === totalPages);
                }
                const first = matchedCards.length ? (currentPage - 1) * pageSize + 1 : 0;
                const last = Math.min(currentPage * pageSize, matchedCards.length);
                counter.textContent =
                    `${matchedCards.length}` +
                    ' ' +
                    `${matchedCards.length === 1 ? 'articolo trovato' : 'articoli trovati'}` +
                    ' · Visualizzati ' +
                    `${first}` +
                    '–' +
                    `${last}` +
                    `${totalPages > 1 ? ` · Pagina ${currentPage} di ${totalPages}` : ''}` +
                    ' · Ordine: dal più recente al meno recente';
                empty.hidden = matchedCards.length !== 0;
                if (scroll)
                    archive.querySelector('.press-archive-body').scrollIntoView({
                        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                            ? 'instant'
                            : 'smooth',
                        block: 'start'
                    });
            };
            // Risultati esterni: indice RSS raccolto dal workflow GitHub Actions.
            // Non tentiamo di leggere/suddividere la pagina Google News (cross-origin).
            const onlineSection = document.querySelector('.press-online-results');
            const onlineList = onlineSection.querySelector('.press-online-list');
            const onlineCount = onlineSection.querySelector('.press-online-count');
            const onlinePages = onlineSection.querySelector('.press-online-pagination');
            const onlineEmpty = onlineSection.querySelector('.press-online-empty');
            let onlineItems = [];
            let onlineMatches = [];
            let onlinePage = 1;
            const onlineCard = (item) => {
                const article = document.createElement('article');
                article.className = 'press-online-item';
                const meta = document.createElement('p');
                meta.className = 'meta';
                meta.textContent = `${item.data || 'Data non disponibile'} · ${item.fonte || 'Fonte esterna'}`;
                const title = document.createElement('h4');
                const a = document.createElement('a');
                a.textContent = item.titolo || 'Articolo';
                if (/^https:\/\//i.test(item.link || '')) {
                    a.href = item.link;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                }
                title.appendChild(a);
                article.append(meta, title);
                if (Array.isArray(item.pdf_collegati) && item.pdf_collegati.length) {
                    const pdfList = document.createElement('div');
                    pdfList.className = 'press-pdf-links';
                    item.pdf_collegati.forEach((pdf) => {
                        if (!pdf || !/^[\w.-]+\.pdf$/i.test(pdf.file || '')) return;
                        const link = document.createElement('a');
                        link.href =
                            'documenti/' +
                            encodeURIComponent(String(pdf.data || '').slice(0, 4)) +
                            '/' +
                            encodeURIComponent(pdf.file);
                        link.target = '_blank';
                        link.rel = 'noopener noreferrer';
                        link.textContent =
                            'PDF potenzialmente collegato (da verificare): ' +
                            (pdf.titolo || pdf.file);
                        pdfList.appendChild(link);
                    });
                    article.appendChild(pdfList);
                }
                return article;
            };
            const renderOnline = (requested, scroll = false) => {
                const total = Math.ceil(onlineMatches.length / pageSize);
                onlinePage = Math.max(1, Math.min(requested, total || 1));
                onlineList.replaceChildren(
                    ...onlineMatches
                        .slice((onlinePage - 1) * pageSize, onlinePage * pageSize)
                        .map(onlineCard)
                );
                onlinePages.replaceChildren();
                onlinePages.hidden = total <= 1;
                const add = (label, number, disabled = false) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.textContent = label;
                    b.disabled = disabled;
                    if (number === onlinePage && !disabled) b.setAttribute('aria-current', 'page');
                    b.addEventListener('click', () => renderOnline(number, true));
                    onlinePages.appendChild(b);
                };
                if (total > 1) {
                    add('← Precedente', onlinePage - 1, onlinePage === 1);
                    const nums = new Set([1, total]);
                    for (
                        let n = Math.max(1, onlinePage - 2);
                        n <= Math.min(total, onlinePage + 2);
                        n++
                    )
                        nums.add(n);
                    let previous = 0;
                    [...nums]
                        .sort((a, b) => a - b)
                        .forEach((n) => {
                            if (n > previous + 1) {
                                const dots = document.createElement('span');
                                dots.textContent = '…';
                                onlinePages.appendChild(dots);
                            }
                            add(String(n), n);
                            previous = n;
                        });
                    add('Successiva →', onlinePage + 1, onlinePage === total);
                }
                onlineCount.textContent =
                    `${onlineMatches.length}` +
                    ' segnalazioni online indicizzate · ' +
                    `${onlineMatches.length ? `Visualizzati ${(onlinePage - 1) * pageSize + 1}–${Math.min(onlinePage * pageSize, onlineMatches.length)}` : 'Nessun risultato'}` +
                    ' · Pagina ' +
                    `${onlinePage}` +
                    ' di ' +
                    `${total || 1}` +
                    ' · Dal più recente al meno recente';
                onlineEmpty.hidden = onlineMatches.length !== 0;
                if (scroll) onlineSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            const refreshOnline = () => {
                const { cleaned, start, end } = searchInput();
                const words = normalize(cleaned).split(/\s+/).filter(Boolean);
                onlineMatches = onlineItems.filter((item) => {
                    const content =
                        field.value === 'title'
                            ? item.titolo
                            : field.value === 'author'
                              ? item.autore
                              : field.value === 'source'
                                ? item.fonte
                                : field.value === 'topic'
                                  ? item.argomento
                                  : [
                                        item.titolo,
                                        item.testo,
                                        item.fonte,
                                        item.autore,
                                        item.argomento
                                    ].join(' ');
                    return (
                        queryMatches(content, words) &&
                        (!start || item.data >= start) &&
                        (!end || item.data <= end)
                    );
                });
                renderOnline(1);
            };
            const bundledPressIndex = [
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
            fetch('data/stampa.json', { cache: 'no-store' })
                .then((r) => {
                    if (!r.ok) throw Error('HTTP ' + r.status);
                    return r.json();
                })
                .then((items) => {
                    if (!Array.isArray(items)) throw Error('Formato indice non valido');
                    // Articoli con collegamento esterno: redazionali e segnalazioni RSS; deduplicati.
                    const seen = new Set();
                    onlineItems = items
                        .filter(
                            (item) =>
                                item &&
                                item.titolo &&
                                item.data &&
                                /^https:\/\//i.test(item.link || '')
                        )
                        .sort((a, b) => String(b.data).localeCompare(String(a.data)))
                        .filter((item) => {
                            const key = String(item.link).split('?')[0].replace(/\/$/, '');
                            if (seen.has(key)) return false;
                            seen.add(key);
                            return true;
                        });
                    refreshOnline();
                })
                .catch(() => {
                    // Anteprima locale: usa il catalogo incorporato nello ZIP.
                    onlineItems = bundledPressIndex
                        .filter(
                            (item) =>
                                item &&
                                item.titolo &&
                                item.data &&
                                /^https:\/\//i.test(item.link || '')
                        )
                        .sort((a, b) => String(b.data).localeCompare(String(a.data)));
                    refreshOnline();
                });
            const refresh = () => {
                const { cleaned: cleanedQuery, start, end } = searchInput();
                const searchWords = normalize(cleanedQuery).split(/\s+/).filter(Boolean);
                matchedCards = [];
                cards.forEach((card) => {
                    const content =
                        field.value === 'all'
                            ? card.textContent + ' ' + Object.values(card.dataset).join(' ')
                            : field.value === 'title'
                              ? card.dataset.title
                              : field.value === 'author'
                                ? card.dataset.author
                                : field.value === 'source'
                                  ? card.dataset.source
                                  : card.dataset.topic;
                    const date = card.dataset.date || '';
                    const matches =
                        queryMatches(content, searchWords) &&
                        (!start || date >= start) &&
                        (!end || date <= end);
                    if (matches) matchedCards.push(card);
                });
                showPage(1);
                refreshOnline();
                const terms = [];
                if (cleanedQuery) terms.push(cleanedQuery);
                else terms.push('UDC Aprilia');
                if (field.value === 'title' && cleanedQuery) terms[0] = `intitle:${cleanedQuery}`;
                if (field.value === 'author' && cleanedQuery) terms[0] = `"${cleanedQuery}"`;
                if (start) terms.push('after:' + start);
                if (end) terms.push('before:' + end);
                external.href =
                    'https://news.google.com/search?' +
                    new URLSearchParams({ q: terms.join(' '), hl: 'it', gl: 'IT', ceid: 'IT:it' });
            };
            form.addEventListener('submit', (event) => {
                event.preventDefault();
                archive.open = true;
                refresh();
                archive.scrollIntoView({
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                        ? 'instant'
                        : 'smooth',
                    block: 'start'
                });
            });
            [query, field, from, to].forEach((control) =>
                control.addEventListener('input', refresh)
            );
            document.querySelector('#press-search-reset').addEventListener('click', () => {
                form.reset();
                refresh();
            });
            refresh();
        }
    }
    if (page === 'notizie' && typeof window.UDC_initHomeNews === 'function')
        window.UDC_initHomeNews({ stampa: d.comunicati, eventi: d.eventi });
    if (page === 'home' && typeof window.UDC_initHomeTeasers === 'function')
        window.UDC_initHomeTeasers({ stampa: d.comunicati });
    // Attività UDC usa solo contenuti istituzionali; nessuna duplicazione della stampa.
    document.getElementById('anno').textContent = new Date().getFullYear();
    const toggle = document.querySelector('.toggle');
    const searchToggle = document.querySelector('.header .global-search-toggle');
    const desktopHeader = matchMedia('(min-width:1161px)');
    const positionSearch = () => {
        const anchor = desktopHeader.matches ? document.querySelector('.menu .national') : toggle;
        if (searchToggle.nextElementSibling !== anchor) anchor.before(searchToggle);
    };
    positionSearch();
    desktopHeader.addEventListener('change', positionSearch);
    toggle.addEventListener('click', () => {
        const n = document.getElementById('menu');
        const open = n.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    });
    document.querySelectorAll('.nav-group').forEach((detail) => {
        detail.addEventListener('toggle', () => {
            if (detail.open)
                document.querySelectorAll('.nav-group').forEach((other) => {
                    if (other !== detail) other.open = false;
                });
        });
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            document
                .querySelectorAll('.nav-group[open]')
                .forEach((detail) => (detail.open = false));
            document.getElementById('menu').classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Apri il menu');
        }
    });
    window.UDCInitPhotos(fotoHome);
})();
