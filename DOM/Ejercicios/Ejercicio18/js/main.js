// Ejercicio 18 · Disponibilidad por sección
// En cada section cuenta los elementos article.equipo y cuántos tienen la clase .libre. Escribe en su p.resumen un texto como «1 de 3 disponibles».
// Añade la clase .cerrada a los elementos section sin equipos libres y quítala de los demás, aunque ya estuviera en el HTML.
function resumirSecciones() {
    const secciones = document.querySelectorAll('section');

    secciones.forEach(seccion => {
        const articulos = seccion.querySelectorAll('article.equipo');
        const libres = seccion.querySelectorAll('article.equipo.libre').length;
        const resumen = seccion.querySelector('p.resumen');
        resumen.textContent = libres + ' de ' + articulos.length + ' disponibles';
        if (libres === 0) {
            seccion.classList.add('cerrada');
        } else {
            seccion.classList.remove('cerrada');
        }
    });
}

// Código proporcionado. No lo modifiques.
resumirSecciones();
