const producto = {
    nombre: "Mochila",
    descripcion: "Mochila de clase",
    precio: 24.5,
    caracteristicas: ["Ligero", "Resistente", "Reciclable"]
};

function actualizarFicha() {
    const ficha = document.querySelector("#producto");

    ficha.querySelector(".nombre").textContent = producto.nombre;
    ficha.querySelector(".descripcion").textContent = producto.descripcion;
    ficha.querySelector(".precio").textContent = producto.precio.toFixed(2) + " €";

    // Usamos los textos del array, no los del HTML:
    // así al repetir la función no se acumula la numeración.
    const items = ficha.querySelectorAll(".caracteristicas li");
    let numero = 1;
    items.forEach((li) => {
        li.textContent = numero + ". " + producto.caracteristicas[numero - 1];
        numero++;
    });
}

actualizarFicha();
actualizarFicha(); // Sigue mostrando 24.50 € y "1. Ligero", "2. Resistente"...
