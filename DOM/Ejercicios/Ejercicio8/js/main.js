// Ejercicio 8 · Limpieza de la cola
// Elimina de #cola los li con clase .caducada. Mantén el orden de los demás y conserva el historial.
// Escribe en #pendientes cuántos li quedan en la cola.
function limpiarCola() {
    const cola = document.querySelector('#cola');
    const caducadas = cola.querySelectorAll('li.caducada');
    caducadas.forEach(li => li.remove());
    const pendientes = cola.querySelectorAll('li').length;
    document.querySelector('#pendientes').textContent = pendientes;
}

// Código proporcionado. No lo modifiques.
limpiarCola();
