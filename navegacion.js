(() => {
    const cabecera = document.querySelector('header');
    const boton = document.querySelector('#boton-menu');
    const barra = document.querySelector('.progreso');
    const movil = matchMedia('(max-width: 48rem)');
    const enlaces = [...cabecera.querySelectorAll('a[href^="#"]')];
    const secciones = enlaces.map(enlace => document.querySelector(enlace.hash));

    function abrirMenu(abierto) {
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    }

    boton.addEventListener('click', () => abrirMenu(boton.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', evento => {
        if (!boton.contains(evento.target)) abrirMenu(false);
    });
    document.addEventListener('focusin', evento => {
        if (!cabecera.contains(evento.target)) abrirMenu(false);
    });
    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
            abrirMenu(false);
            boton.focus();
        }
    });
    movil.addEventListener('change', () => abrirMenu(false));
    cabecera.classList.add('interactiva');

    let actual;
    // Cada título entra una sola vez, al alcanzar la ventana.
    if ('IntersectionObserver' in window) {
        const titulos = new IntersectionObserver(entradas => {
            for (const entrada of entradas) {
                if (!entrada.isIntersecting) continue;
                entrada.target.classList.add('titulo-visible');
                titulos.unobserve(entrada.target);
            }
        }, { threshold: 0.15 });
        document.querySelectorAll('section h2, .saludo, .invitacion > p:first-child')
            .forEach(titulo => titulos.observe(titulo));
    }

    function actualizar() {
        document.documentElement.style.setProperty('--giro-scroll', scrollY * 0.09 + 'deg');
        const alto = cabecera.offsetHeight;
        const recorrido = document.documentElement.scrollHeight - innerHeight;
        const avance = recorrido > 0 ? Math.min(1, Math.max(0, scrollY / recorrido)) : 0;
        barra.style.transform = 'scaleX(' + avance + ')';

        // La última sección puede ser más corta que la pantalla.
        const limite = alto + (innerHeight - alto) * 0.25;
        let indice = 0;
        secciones.forEach((seccion, i) => {
            if (seccion.getBoundingClientRect().top <= limite) indice = i;
        });
        if (recorrido > 0 && scrollY >= recorrido - 1) indice = enlaces.length - 1;
        if (actual !== enlaces[indice]) {
            actual?.removeAttribute('aria-current');
            actual = enlaces[indice];
            actual.setAttribute('aria-current', 'location');
        }
    }

    function medir() {
        document.documentElement.style.setProperty('--alto-cabecera', cabecera.offsetHeight + 'px');
        actualizar();
    }
    const observador = new ResizeObserver(medir);
    observador.observe(cabecera);
    observador.observe(document.body);
    window.addEventListener('resize', medir);
    window.addEventListener('scroll', actualizar, { passive: true });
    medir();
})();
