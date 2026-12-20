// Ejercicio 6 · Las pistas de audio
// Recorre los enlaces de #pistas. Cada uno tiene un atributo data-archivo con el nombre de un fichero.
// Asigna a href la ruta relativa formada por audio/ y el nombre del archivo. Asigna a download el nombre del archivo sin la carpeta. Conserva el texto de cada enlace.
function enlazarPistas() {
    const enlaces = document.querySelectorAll('#pistas a');

    for (const enlace of enlaces) {
        const archivo = enlace.dataset.archivo;
        enlace.href = 'audio/' + archivo;
        enlace.download = archivo.split('/').pop();
    }
}

// Código proporcionado. No lo modifiques.
enlazarPistas();
