// Ejercicio 3 · Cambios en el programa
// Localiza los elementos article.sesion con la clase .cancelada dentro de #programa. Desde cada article, busca su antepasado section.sala y lee el texto del h2.
// Crea un span de clase .origen con ese texto y añádelo al final del article. Mueve el article original al final de #cancelaciones. Respeta el orden y evita duplicados si se vuelve a llamar a la función.
function moverCanceladas() {
    const canceladas = document.querySelectorAll('#programa article.sesion.cancelada');

    canceladas.forEach(sesion => {
        const sala = sesion.closest('section.sala');
        const origenTexto = sala.querySelector('h2').textContent;

        // Verificar si ya existe un span.origen con el mismo texto
        let origenSpan = sesion.querySelector('span.origen');
        if (!origenSpan) {
            origenSpan = document.createElement('span');
            origenSpan.classList.add('origen');
            origenSpan.textContent = origenTexto;
            sesion.appendChild(origenSpan);
        }

        // Mover el article al final de #cancelaciones
        const cancelacionesContainer = document.getElementById('cancelaciones');
        cancelacionesContainer.appendChild(sesion);
    });
}

// Llamada inicial proporcionada.
moverCanceladas();
