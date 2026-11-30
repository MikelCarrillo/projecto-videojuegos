/* =====================================================================
   barra-navegacion.js
   - Marca el enlace activo de la navbar según la página actual.
   - Abre/cierra la barra lateral izquierda (offcanvas de Bootstrap).
   - La barra lateral copia la navegación de la navbar y reenvía los
     cambios de los <select> a los originales, así DOM.js sigue
     funcionando sin tocarlo.
   Requiere bootstrap.bundle.min.js cargado antes.
   ===================================================================== */
(() => {
    'use strict';

    const listaPrincipal = document.getElementById('listaNavegacionPrincipal');
    const botonMenu = document.getElementById('botonBarraLateral');
    const panel = document.getElementById('barraLateral');
    const listaLateral = document.getElementById('listaBarraLateral');

    if (!listaPrincipal) return;

    /* ---------- 1. Enlace activo ---------- */
    const limpiar = (texto) => decodeURIComponent(texto)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/\.html?$/, '');

    const paginaActual = limpiar(window.rutaLocalAngel?.pagina || location.pathname.split('/').pop() || 'index');

    const marcarActivos = (raiz) => {
        raiz.querySelectorAll('a[href]').forEach((enlace) => {
            const destino = limpiar(enlace.getAttribute('href').split('#')[0]);
            const activo = destino === paginaActual;
            enlace.classList.toggle('active', activo);
            if (activo) enlace.setAttribute('aria-current', 'page');
        });

        raiz.querySelectorAll('[data-pagina]').forEach((item) => {
            item.classList.toggle('navbar-c4__item--activo', item.dataset.pagina === paginaActual);
        });
    };

    marcarActivos(listaPrincipal);

    /* ---------- 2. Barra lateral ---------- */
    if (!botonMenu || !panel || !listaLateral || typeof bootstrap === 'undefined') return;

    const barra = bootstrap.Offcanvas.getOrCreateInstance(panel);
    let construida = false;

    const crearEnlace = (enlaceOrigen) => {
        const item = document.createElement('li');
        const enlace = document.createElement('a');

        enlace.className = 'sidebar-c4__enlace';
        enlace.href = enlaceOrigen.getAttribute('href');
        enlace.textContent = enlaceOrigen.textContent.trim();
        enlace.addEventListener('click', () => barra.hide());
        item.appendChild(enlace);

        // Conserva el estado de visibilidad del enlace original.
        const sincronizar = () => { item.hidden = enlaceOrigen.hidden; };
        sincronizar();
        new MutationObserver(sincronizar)
            .observe(enlaceOrigen, { attributes: true, attributeFilter: ['hidden'] });

        return item;
    };

    const crearSelector = (etiquetaOrigen, selectOrigen) => {
        const item = document.createElement('li');
        const etiqueta = document.createElement('label');
        const select = selectOrigen.cloneNode(true);

        select.id = `${selectOrigen.id}Lateral`;
        select.className = 'form-select sidebar-c4__select';
        etiqueta.className = 'sidebar-c4__etiqueta';
        etiqueta.htmlFor = select.id;
        etiqueta.textContent = etiquetaOrigen.textContent.trim();

        select.addEventListener('change', () => {
            selectOrigen.value = select.value;
            ['input', 'change'].forEach((tipo) => {
                selectOrigen.dispatchEvent(new Event(tipo, { bubbles: true }));
            });
            barra.hide();
        });

        // Mantiene el valor igual al del select original cada vez que se abre
        panel.addEventListener('show.bs.offcanvas', () => { select.value = selectOrigen.value; });

        item.append(etiqueta, select);
        return item;
    };

    const construir = () => {
        if (construida) return;
        construida = true;

        listaPrincipal.querySelectorAll(':scope > .navbar-c4__item').forEach((item) => {
            const enlace = item.querySelector('a');
            const select = item.querySelector('select');
            const etiqueta = item.querySelector('label');

            if (enlace) listaLateral.appendChild(crearEnlace(enlace));
            else if (select && etiqueta) listaLateral.appendChild(crearSelector(etiqueta, select));
        });

        marcarActivos(listaLateral);
    };

    // Se construye al abrir por primera vez, cuando DOM.js ya terminó de cargar
    panel.addEventListener('show.bs.offcanvas', construir);

    botonMenu.addEventListener('click', () => barra.toggle());
    panel.addEventListener('shown.bs.offcanvas', () => botonMenu.setAttribute('aria-expanded', 'true'));
    panel.addEventListener('hidden.bs.offcanvas', () => {
        botonMenu.setAttribute('aria-expanded', 'false');
        botonMenu.focus();
    });
})();
