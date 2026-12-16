// Para retirar un proyecto, elimina su objeto completo, incluida la coma final.
const proyectos = [
    { nombre: "Margen", categoria: "Editorial", anio: 2026, imagen: "imagenes/margen.svg", descripcion: "Revista de arquitectura. Una retícula de arcos se repite en cubierta y marca el ritmo de las aperturas de capítulo." },
    { nombre: "Brasa", categoria: "Branding", anio: 2025, imagen: "imagenes/brasa.svg", descripcion: "Identidad para un restaurante. El sello de la llama y la tipografía en minúsculas se combinan en la carta y las tarjetas." },
    { nombre: "Entre mareas", categoria: "Editorial", anio: 2025, imagen: "imagenes/mareas.svg", descripcion: "Libro de poesía en dos tintas. Las líneas de agua atraviesan el pliegue central y conectan los dos poemas." },
    { nombre: "Brote", categoria: "Branding", anio: 2026, imagen: "imagenes/brote.svg", descripcion: "Sistema de etiquetas para un vivero. Cuatro hojas forman un símbolo que también funciona como patrón para envolver las plantas." },
    { nombre: "Forma", categoria: "Editorial", anio: 2024, imagen: "imagenes/forma.svg", descripcion: "Catálogo de escultura contemporánea. La cubierta superpone formas geométricas para explorar el equilibrio entre masa y vacío." },
    { nombre: "Órbita", categoria: "Branding", anio: 2025, imagen: "imagenes/orbita.svg", descripcion: "Identidad visual para un ciclo de música electrónica. Las elipses se cruzan en torno a un punto que cambia de posición en cada cartel." }
];

const galeria = document.querySelector('.galeria');
const filtros = document.querySelector('.filtros');
const ficha = document.querySelector('#ficha');
const plantilla = document.querySelector('#tarjeta');

function abrirFicha(proyecto) {
    ficha.querySelector('img').src = proyecto.imagen;
    ficha.querySelector('h3').textContent = proyecto.nombre;
    ficha.querySelector('small').textContent = proyecto.categoria + ' — ' + proyecto.anio + ' · Ejemplo ficticio';
    ficha.querySelector('p').textContent = proyecto.descripcion;
    ficha.showModal();
}

const aparicion = 'IntersectionObserver' in window ? new IntersectionObserver(entradas => {
    for (const entrada of entradas) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            aparicion.unobserve(entrada.target);
        }
    }
}) : null;

function mostrarProyectos(categoria) {
    const cambio = galeria.childElementCount > 0;
    aparicion?.disconnect();
    galeria.replaceChildren();
    for (const boton of filtros.children) {
        boton.setAttribute('aria-pressed', boton.textContent === categoria);
    }
    const seleccion = proyectos.filter(p => categoria === 'Todos' || p.categoria === categoria);
    for (const proyecto of seleccion) {
        const tarjeta = plantilla.content.firstElementChild.cloneNode(true);
        tarjeta.querySelector('img').src = proyecto.imagen;
        tarjeta.querySelector('strong').textContent = proyecto.nombre;
        tarjeta.querySelector('small').textContent = proyecto.categoria + ' — ' + proyecto.anio;
        tarjeta.addEventListener('click', () => abrirFicha(proyecto));
        galeria.append(tarjeta);
        if (cambio) {
            tarjeta.classList.add('filtrada');
            tarjeta.style.setProperty('--retraso', Math.min(galeria.childElementCount - 1, 4) * 55 + 'ms');
        } else {
            aparicion?.observe(tarjeta);
        }
    }
    document.querySelector('#cantidad').textContent = seleccion.length === 1 ? '1 proyecto' : seleccion.length + ' proyectos';
}

for (const categoria of ['Todos', ...new Set(proyectos.map(p => p.categoria))]) {
    const boton = document.createElement('button');
    boton.textContent = categoria;
    boton.addEventListener('click', () => {
        if (boton.getAttribute('aria-pressed') !== 'true') mostrarProyectos(categoria);
    });
    filtros.append(boton);
}
mostrarProyectos('Todos');
