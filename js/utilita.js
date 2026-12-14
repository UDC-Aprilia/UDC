/** Funzioni condivise dal sito pubblico. Nessuna dipendenza esterna. */
window.UDCUtils = Object.freeze({
    async loadJson(filename, localKey) {
        const offlineCopy = window.UDCLocalData?.[localKey];
        // La build pubblicata contiene uno snapshot generato dagli stessi JSON.
        // Clonarlo mantiene indipendenti i consumatori, come una risposta fetch.
        if (window.UDCBuildSnapshot === true && offlineCopy !== undefined) {
            return structuredClone(offlineCopy);
        }
        if (window.location.protocol === 'file:') {
            if (offlineCopy !== undefined) return offlineCopy;
            throw new Error('Catalogo locale non presente: ' + filename);
        }
        try {
            const response = await fetch('data/' + filename, { cache: 'no-store' });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return await response.json();
        } catch (error) {
            if (offlineCopy !== undefined) {
                console.warn('Uso la copia locale per ' + filename, error);
                return offlineCopy;
            }
            throw error;
        }
    },
    escapeHtml(value) {
        const chars = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
        return String(value ?? '').replace(/[&<>"']/g, (char) => chars[char]);
    },
    // Policy esplicita: nessun URL relativo nel CMS; HTTP ammesso solo dove previsto.
    validateUrl(value, { base, protocols = ['https:'] } = {}) {
        try {
            const raw = String(value ?? '').trim();
            if (!raw) return '';
            const url = base === undefined ? new URL(raw) : new URL(raw, base);
            return protocols.includes(url.protocol) ? url.href : '';
        } catch {
            return '';
        }
    },
    safeUrl(value, allowRelative = false) {
        const raw = String(value || '').trim();
        const protocols = ['https:'];
        if (allowRelative) {
            protocols.push('http:');
            // Mantiene il supporto ai collegamenti locali senza accettare //host in file://.
            if (raw && !raw.startsWith('//')) {
                protocols.push('file:');
            }
        }
        return window.UDCUtils.validateUrl(raw, {
            base: window.location.href,
            protocols
        });
    },
    // Codifica a blocchi: evita di superare il limite degli argomenti di fromCharCode.
    encodeBase64(bytes) {
        let output = '';
        for (let offset = 0; offset < bytes.length; offset += 8192) {
            output += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
        }
        return btoa(output);
    },
    jsonBase64(value) {
        const bytes = new TextEncoder().encode(JSON.stringify(value, null, 2) + '\n');
        return window.UDCUtils.encodeBase64(bytes);
    },
    formatDate(value, month = 'short') {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return String(value || '');
        return new Date(`${value}T12:00:00`).toLocaleDateString('it-IT', {
            day: 'numeric',
            month,
            year: 'numeric'
        });
    },
    uniqueNews(items) {
        const seenTitles = new Set();
        const seenUrls = new Set();
        return items.filter((item) => {
            const title = String(item.title || '')
                .toLocaleLowerCase('it')
                .replace(/[^a-z0-9à-ÿ]+/g, ' ')
                .trim();
            const url = window.UDCUtils.safeUrl(item.href);
            if (!title || !url) return false;
            const key = url.split('?')[0].replace(/\/$/, '');
            if (seenTitles.has(title) || seenUrls.has(key)) return false;
            seenTitles.add(title);
            seenUrls.add(key);
            return true;
        });
    }
});
