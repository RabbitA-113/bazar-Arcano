
// los botones #carrusel-anterior y #carrusel-siguiente, y un contenedor vacío #carrusel-puntos.
(function () {
    'use strict';

    const INTERVALO = 5000;      // milisegundos entre diapositivas
    const DISTANCIA_SWIPE = 50;  // píxeles mínimos para contar un deslizamiento

    const carrusel = document.getElementById('carrusel');
    if (!carrusel) return;

    const ventana = carrusel.querySelector('.carrusel-ventana');
    const pista = carrusel.querySelector('.carrusel-pista');
    const slides = Array.from(pista.children);
    const botonAnterior = document.getElementById('carrusel-anterior');
    const botonSiguiente = document.getElementById('carrusel-siguiente');
    const contenedorPuntos = document.getElementById('carrusel-puntos');
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let actual = 0;
    let temporizador = null;

    // Un punto por diapositiva, creados desde el HTML para no repetirlos a mano.
    const puntos = slides.map(function (slide, i) {
        const punto = document.createElement('button');
        punto.type = 'button';
        punto.setAttribute('aria-label', 'Ir a la diapositiva ' + (i + 1));
        punto.addEventListener('click', function () { mostrar(i); });
        contenedorPuntos.appendChild(punto);
        return punto;
    });

    function mostrar(indice) {
        actual = (indice + slides.length) % slides.length;
        pista.style.transform = 'translateX(' + (-100 * actual) + '%)';
        slides.forEach(function (slide, i) { slide.inert = i !== actual; });
        puntos.forEach(function (punto, i) {
            punto.classList.toggle('activo', i === actual);
            punto.setAttribute('aria-current', i === actual ? 'true' : 'false');
        });
    }

    function siguiente() { mostrar(actual + 1); }
    function anterior() { mostrar(actual - 1); }

    function iniciar() {
        if (sinMovimiento || temporizador !== null) return;
        temporizador = setInterval(siguiente, INTERVALO);
    }

    function detener() {
        clearInterval(temporizador);
        temporizador = null;
    }

    botonSiguiente.addEventListener('click', siguiente);
    botonAnterior.addEventListener('click', anterior);

    // Se pausa cuando el puntero o el teclado están sobre el carrusel, o cuando la pestaña no se ve.
    carrusel.addEventListener('mouseenter', detener);
    carrusel.addEventListener('mouseleave', iniciar);
    carrusel.addEventListener('focusin', detener);
    carrusel.addEventListener('focusout', iniciar);
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) { detener(); } else { iniciar(); }
    });

    carrusel.addEventListener('keydown', function (evento) {
        if (evento.key === 'ArrowRight') { siguiente(); }
        if (evento.key === 'ArrowLeft') { anterior(); }
    });

    // Deslizar con el dedo o el mouse (se evita que el navegador arrastre la imagen).
    ventana.addEventListener('dragstart', function (evento) { evento.preventDefault(); });
    let inicioX = null;
    ventana.addEventListener('pointerdown', function (evento) { inicioX = evento.clientX; });
    ventana.addEventListener('pointercancel', function () { inicioX = null; });
    ventana.addEventListener('pointerup', function (evento) {
        if (inicioX === null) return;
        const distancia = evento.clientX - inicioX;
        inicioX = null;
        if (Math.abs(distancia) >= DISTANCIA_SWIPE) {
            if (distancia < 0) { siguiente(); } else { anterior(); }
        }
    });

    mostrar(0);
    iniciar();
})();
