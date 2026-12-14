/* Slideshow e lightbox: controlli, tastiera e movimento ridotto. */
window.UDCInitPhotos = function (fotoHome) {
    'use strict';
    // Dissolvenza automatica. Un solo punto di gestione per tutte le fotografie.
    const slider = document.querySelector('.elite-slideshow');
    if (slider) {
        const slides = Array.from(slider.querySelectorAll('.elite-slide'));
        const dots = Array.from(slider.querySelectorAll('.elite-dots button'));
        const pause = slider.querySelector('.elite-playpause');
        const caption = slider.querySelector('#slide-caption');
        const captions = fotoHome.map((f) => f.titolo || 'Fotografia UDC Aprilia');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let current = 0;
        let stopped = reduceMotion.matches;
        let timer = null;
        // Carica soltanto la foto corrente e quella successiva: l'archivio completo
        // resta nello slideshow senza scaricare tutte le immagini all'apertura.
        function loadSlide(index) {
            if (!slides.length) return;
            const img =
                slides[(index + slides.length) % slides.length].querySelector('img[data-src]');
            if (img) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
        }
        loadSlide(1);
        function showSlide(index) {
            if (!slides.length) return;
            current = (index + slides.length) % slides.length;
            loadSlide(current);
            loadSlide(current + 1);
            slides.forEach((slide, i) => {
                const active = i === current;
                slide.classList.toggle('active', active);
                slide.setAttribute('aria-hidden', String(!active));
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('is-current', i === current);
                if (i === current) dot.setAttribute('aria-current', 'true');
                else dot.removeAttribute('aria-current');
            });
            caption.textContent = captions[current] || 'Il coordinamento sul territorio';
        }
        function start() {
            clearInterval(timer);
            if (!stopped && !document.hidden)
                timer = setInterval(() => showSlide(current + 1), 6500);
        }
        function updatePause() {
            pause.textContent = stopped ? '▶' : 'Ⅱ';
            pause.setAttribute(
                'aria-label',
                stopped ? 'Riprendi la dissolvenza' : 'Metti in pausa la dissolvenza'
            );
            pause.title = pause.getAttribute('aria-label');
        }
        dots.forEach((dot, i) =>
            dot.addEventListener('click', () => {
                showSlide(i);
                start();
            })
        );
        pause.addEventListener('click', () => {
            stopped = !stopped;
            updatePause();
            start();
        });
        slider.addEventListener('mouseenter', () => clearInterval(timer));
        slider.addEventListener('mouseleave', start);
        slider.addEventListener('focusin', () => clearInterval(timer));
        slider.addEventListener('focusout', (e) => {
            if (!slider.contains(e.relatedTarget)) start();
        });
        document.addEventListener('visibilitychange', start);
        reduceMotion.addEventListener('change', (e) => {
            stopped = e.matches;
            updatePause();
            start();
        });
        if (slides.length < 2) {
            pause.hidden = true;
        }
        updatePause();
        start();
    }
    const dialog = document.getElementById('lightbox');
    if (dialog) {
        const show = (figure) => {
            const img = dialog.querySelector('img');
            img.src = figure.dataset.photo;
            img.alt = figure.querySelector('img').alt;
            dialog.showModal();
        };
        document.querySelectorAll('[data-photo]').forEach((f) => {
            f.addEventListener('click', () => show(f));
            f.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    show(f);
                }
            });
        });
        dialog.querySelector('button').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) dialog.close();
        });
    }
};
