/* Filtri delegati per gli archivi documentali. */
(() => {
    'use strict';
    // Filtri delegati: funzionano anche dopo il rendering asincrono.
    const filterDocuments = () => {
        const year = document.getElementById('archive-year')?.value;
        if (!year) return;
        const month = document.getElementById('archive-month').value;
        const direction = document.getElementById('letter-filter')?.value || '';
        const normalize = (v) =>
            v
                .normalize('NFKD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLocaleLowerCase('it');
        const query = normalize((document.getElementById('letter-search')?.value || '').trim());
        for (const section of document.querySelectorAll('.archive-year')) {
            section.hidden = section.dataset.year !== year;
            section.style.display = section.hidden ? 'none' : '';
            let visible = 0,
                heading = null;
            for (const el of section.querySelectorAll('.archive-month,.archive-doc')) {
                if (el.matches('.archive-month')) {
                    heading = el;
                    heading.style.display = 'none';
                    continue;
                }
                const match =
                    (!month || el.dataset.month === month) &&
                    (!direction || el.dataset.direction === direction) &&
                    normalize(el.textContent).includes(query);
                el.style.display = match ? '' : 'none';
                if (match) {
                    visible++;
                    if (heading) heading.style.display = '';
                }
            }
            let empty = section.querySelector('.archive-filter-empty');
            if (!empty) {
                empty = document.createElement('p');
                empty.className = 'note archive-filter-empty';
                empty.textContent = 'Nessun documento corrisponde ai filtri.';
                section.append(empty);
            }
            empty.hidden = visible > 0 || !section.querySelector('.archive-doc');
        }
    };
    document.addEventListener('input', (e) => {
        if (
            ['archive-year', 'archive-month', 'letter-filter', 'letter-search'].includes(
                e.target.id
            )
        )
            filterDocuments();
    });
})();
