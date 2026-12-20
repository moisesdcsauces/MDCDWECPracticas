// Ejercicio 2 · El inventario del estudio
// Cuenta los elementos article.equipo que hay dentro de #inventario. Cada article representa un equipo y tiene la clase .libre o .prestado.
// Escribe el total en #total, la cantidad de equipos libres en #libres y la de prestados en #prestados. Excluye el material de reparación. Conserva los textos del resumen.
function contarEquipos() {
    const equipos = document.querySelectorAll('#inventario article.equipo');

    let total = 0;
    let libres = 0;
    let prestados = 0;

    equipos.forEach(equipo => {
        if (!equipo.classList.contains('reparacion')) {
            total++;
            if (equipo.classList.contains('libre')) {
                libres++;
            } else if (equipo.classList.contains('prestado')) {
                prestados++;
            }
        }
    });

    document.getElementById('total').textContent = total;
    document.getElementById('libres').textContent = libres;
    document.getElementById('prestados').textContent = prestados;

}

// Llamada inicial proporcionada.
contarEquipos();
