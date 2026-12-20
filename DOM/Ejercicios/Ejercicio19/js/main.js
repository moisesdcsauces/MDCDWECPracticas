// Ejercicio 19 · Orden de proyección
// Ordena los article de #cortos de menor a mayor duración según data-minutos. Compara los minutos como números.
// Mueve los nodos originales dentro del mismo contenedor. En caso de empate, conserva el orden de aparición.
function ordenarCortos() {
    const cortosContainer = document.querySelector('#cortos');
    const cortos = Array.from(cortosContainer.querySelectorAll('article'));
    cortos.sort((a, b) => {
        const minutosA = parseInt(a.dataset.minutos, 10);
        const minutosB = parseInt(b.dataset.minutos, 10);
        return minutosA - minutosB;
    });
    cortos.forEach(corto => cortosContainer.appendChild(corto));
}

// Código proporcionado. No lo modifiques.
ordenarCortos();
