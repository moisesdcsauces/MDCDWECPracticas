// Ejercicio 9 · Una selección para portada
// Vacía #portada. Por cada article.favorita de #galeria, crea una copia completa con cloneNode y añádela a #portada en el orden original.
// Quita la clase .favorita solo de la copia y añade la clase .destacada. Conserva todos los elementos article originales.
function copiarFavoritas() {
    const portada = document.querySelector('#portada');
    portada.replaceChildren();
    const favoritas = document.querySelectorAll('#galeria article.favorita');
    for (const favorita of favoritas) {
        const copia = favorita.cloneNode(true);
        copia.classList.remove('favorita');
        copia.classList.add('destacada');
        portada.append(copia);
    }
}

// Código proporcionado. No lo modifiques.
copiarFavoritas();
