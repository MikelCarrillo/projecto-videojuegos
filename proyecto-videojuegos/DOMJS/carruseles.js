/* =====================================================================
   carruseles.js
   Ajustes de los carruseles Bootstrap (principal y de Ajustes).
   - Respeta "reducir movimiento": si el usuario lo pide, no se
     reproducen solos.
   - Se pausan cuando la pestaña no está visible.
   Requiere bootstrap.bundle.min.js cargado antes.
   ===================================================================== */
(() => {
    'use strict';

    if (typeof bootstrap === 'undefined') return;

    const carruseles = document.querySelectorAll('.carousel');
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

    carruseles.forEach((elemento) => {
        const opciones = reducirMovimiento.matches
            ? { ride: false, interval: false }
            : { pause: 'hover', touch: true, wrap: true };

        bootstrap.Carousel.getOrCreateInstance(elemento, opciones);
    });

    document.addEventListener('visibilitychange', () => {
        carruseles.forEach((elemento) => {
            const carrusel = bootstrap.Carousel.getInstance(elemento);
            if (!carrusel) return;

            if (document.hidden) carrusel.pause();
            else if (!reducirMovimiento.matches) carrusel.cycle();
        });
    });
})();
