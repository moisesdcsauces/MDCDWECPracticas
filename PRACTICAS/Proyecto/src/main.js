const boton = document.querySelector("#sumar");
const cantidad = document.querySelector("#cantidad");

// Pide el inventario al servidor (GET) o añade una piedra (POST)
// y muestra en el DOM el total que devuelve Node
async function actualizarCantidad(metodo) {
  const respuesta = await fetch("/inventario", {
    method: metodo
  });
  if (!respuesta.ok) throw new Error("Error de inventario");
  const inventario = await respuesta.json();
  cantidad.textContent = inventario.piedras;
}

// Al abrir la página consultamos el total guardado
actualizarCantidad("GET");

// Cada clic añade una piedra y la guarda en inventario.json
boton.addEventListener("click", () => {
  actualizarCantidad("POST");
});
