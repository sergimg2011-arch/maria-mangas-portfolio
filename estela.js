const titulo = document.querySelector('#nombre');
const capa = document.querySelector('.estela');
const reducir = matchMedia('(prefers-reduced-motion: reduce)');
let fotos = ['imagenes/editorial.svg', 'imagenes/branding.svg'];
let indice = 0;
let anterior;

function mostrarFoto(evento) {
    if (reducir.matches) return;
    const { clientX: x, clientY: y, timeStamp: tiempo } = evento;
    // Espaciar las fotos y limitar la cantidad visible.
    if (anterior && tiempo - anterior.tiempo < 600 &&
        (tiempo - anterior.tiempo < 80 || Math.hypot(x - anterior.x, y - anterior.y) < 70)) return;
    anterior = { x, y, tiempo };

    const caja = capa.getBoundingClientRect();
    const foto = new Image();
    foto.alt = '';
    foto.src = fotos[indice % fotos.length];
    foto.style.left = (x - caja.left) + 'px';
    foto.style.top = (y - caja.top) + 'px';
    foto.style.rotate = (indice++ % 2 ? 8 : -7) + 'deg';
    foto.onanimationend = foto.onanimationcancel = () => foto.remove();
    if (capa.childElementCount >= 5) capa.firstElementChild.remove();
    capa.append(foto);
}

titulo.querySelectorAll('span').forEach(palabra => {
    palabra.addEventListener('pointermove', mostrarFoto);
    palabra.addEventListener('pointerdown', mostrarFoto);
    palabra.addEventListener('pointerleave', () => anterior = null);
});

// Vista previa local hasta recargar la página.
titulo.addEventListener('dragover', evento => evento.preventDefault());
titulo.addEventListener('drop', evento => {
    evento.preventDefault();
    const archivos = Array.from(evento.dataTransfer.files)
        .filter(archivo => archivo.type.startsWith('image/'));
    if (!archivos.length) return;
    fotos.filter(url => url.startsWith('blob:')).forEach(url => URL.revokeObjectURL(url));
    fotos = archivos.map(archivo => URL.createObjectURL(archivo));
    indice = 0;
    anterior = null;
    mostrarFoto(evento);
});
