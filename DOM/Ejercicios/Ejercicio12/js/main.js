// Ejercicio 12 · El buscador del estudio
// Lee el valor de #buscar sin espacios en los extremos y sin distinguir mayúsculas de minúsculas.
// Oculta con hidden los article de #material cuyo h3 no contenga el texto buscado. Vuelve a mostrar los que coincidan. Una búsqueda vacía debe mostrarlos todos.
function filtrarMaterial() {
    const busqueda = document.querySelector('#buscar').value.trim().toLowerCase();
    const articulos = document.querySelectorAll('#material article');
    for (const articulo of articulos) {
        const titulo = articulo.querySelector('h3').textContent.toLowerCase();
        articulo.hidden = busqueda !== '' && !titulo.includes(busqueda);
    }
}

// Código proporcionado. No lo modifiques.
document.querySelector('#buscar').addEventListener('input', filtrarMaterial);
