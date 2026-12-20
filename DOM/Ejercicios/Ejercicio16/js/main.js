// Ejercicio 16 · Un article por equipo
// Recibes un objeto equipo con codigo, nombre y marca. Crea un article con la clase .equipo y usa el código como id. El primer article debe poder seleccionarse con #cam1.
// Añade en orden un h3 con el nombre y un span de clase .marca con la marca. Devuelve el article. El código proporcionado se encarga de insertarlo.
function crearArticle(equipo) {
    const articulo = document.createElement('article');
    articulo.classList.add('equipo');
    articulo.id = equipo.codigo;
    const h3 = document.createElement('h3');
    h3.textContent = equipo.nombre;
    const span = document.createElement('span');
    span.classList.add('marca');
    span.textContent = equipo.marca;
    articulo.append(h3, span);
    return articulo;
}

// Código proporcionado. No lo modifiques.
const equipos = [
    { codigo: 'cam1', nombre: 'Cámara', marca: 'Lumen' },
    { codigo: 'tri2', nombre: 'Trípode', marca: 'Atlas' },
    { codigo: 'mic3', nombre: 'Micrófono', marca: 'SonidoMax' },
    { codigo: 'led4', nombre: 'Luz LED', marca: 'Brillo' },
    { codigo: 'mon5', nombre: 'Monitor', marca: 'PantallaPro' }
];
for (const equipo of equipos) {
    const articulo = crearArticle(equipo);
    if (articulo) document.querySelector('#altas').append(articulo);
}
