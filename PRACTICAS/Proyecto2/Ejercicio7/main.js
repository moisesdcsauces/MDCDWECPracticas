const DOM_INPUT_NAME = document.getElementById("nombre");
const DOM_INPUT_PRICE = document.getElementById("precio");
const DOM_INPUT_QUANTITY = document.getElementById("cantidad");
const DOM_RESUME = document.getElementById("resumen");

// value siempre devuelve una cadena
const nombre = DOM_INPUT_NAME.value.trim();
const precioTexto = DOM_INPUT_PRICE.value.trim();
const cantidadTexto = DOM_INPUT_QUANTITY.value.trim();

// Primero comprobamos los vacíos (Number("") daría 0) y después convertimos y validamos
const precio = Number(precioTexto);
const cantidad = Number(cantidadTexto);

if (nombre === "" || precioTexto === "" || cantidadTexto === "") {
    DOM_RESUME.textContent = "Error: no puede haber campos vacíos.";
} else if (Number.isNaN(precio) || precio < 0) {
    DOM_RESUME.textContent = "Error: el precio debe ser un número no negativo.";
} else if (!Number.isInteger(cantidad) || cantidad <= 0) {
    DOM_RESUME.textContent = "Error: la cantidad debe ser un entero positivo.";
} else {
    const total = precio * cantidad;
    DOM_RESUME.textContent = "Pedido: " + cantidad + " x " + nombre +
        " (" + precio.toFixed(2) + " €). Total: " + total.toFixed(2) + " €"; // 25.00 €
}
