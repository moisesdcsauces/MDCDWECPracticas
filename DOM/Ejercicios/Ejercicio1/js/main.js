// Ejercicio 1 · El estado de los talleres
// Recorre los elementos article.sesion de #programa. Si un article tiene la clase .cancelada, escribe «Cancelada» en su span.estado y no le añadas otra clase.
// Para el resto, lee el número de b.plazas. Con cero, añade al article la clase .completa y escribe «Completa» en span.estado. Con más de cero, añade la clase .disponible y escribe «Disponible». Conserva las demás clases y el contenido de cada article.
function clasificarTalleres() {
    const sesiones = document.querySelectorAll('#programa article.sesion');

    sesiones.forEach(sesion => {
        const estadoSpan = sesion.querySelector('span.estado');
        const plazas = parseInt(sesion.querySelector('b.plazas').textContent, 10);

        if (sesion.classList.contains('cancelada')) {
            estadoSpan.textContent = 'Cancelada';
        } else if (plazas === 0) {
            sesion.classList.add('completa');
            estadoSpan.textContent = 'Completa';
        } else {
            sesion.classList.add('disponible');
            estadoSpan.textContent = 'Disponible';
        }
    });
}

// Llamada inicial proporcionada.
clasificarTalleres();
