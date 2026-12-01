// Clase para representar un objeto del inventario
class Item {
  constructor(name, description, quantity, maxStack) {
    this.name = name.toLowerCase();
    this.description = description.toLowerCase();
    this._quantity = quantity;
    this.maxStack = maxStack;
  }

  set quantity(value) {
    this._quantity = value;
  }

  get quantity() {
    return this._quantity;
  }
}

// variables y botones del DOM
let inventario = [];
let casillaSeleccionada = null;

const DOM_TABLA_RAPIDA = document.getElementById("tablaRapida");
const DOM_TABLA_PRINCIPAL = document.getElementById("tablaPrincipal");
const DOM_MENSAJE_ESTADO = document.getElementById("mensajeEstado");

const BTN_ABRIR_ANADIR = document.getElementById("btnAbrirAnadir");
const BTN_ABRIR_ELIMINAR = document.getElementById("btnAbrirEliminar");

// Convierte los datos leidos del JSON en objetos de nuestra clase Item
function crearObjetosInventario(datosJSON) {
  let nuevaMatriz = [];
  for (let i = 0; i < datosJSON.length; i++) {
    let fila = [];
    for (let j = 0; j < datosJSON[i].length; j++) {
      let celda = datosJSON[i][j];
      if (celda === null) {
        fila.push(null);
      } else {
        fila.push(new Item(celda.name, celda.description, celda.quantity, celda.maxStack));
      }
    }
    nuevaMatriz.push(fila);
  }
  return nuevaMatriz;
}

// Limpia los objetos Item para guardarlos como JSON normal en el archivo
function prepararDatosParaGuardar() {
  let matrizLimpia = [];
  for (let i = 0; i < inventario.length; i++) {
    let fila = [];
    for (let j = 0; j < inventario[i].length; j++) {
      let slot = inventario[i][j];
      if (slot === null) {
        fila.push(null);
      } else {
        fila.push({
          name: slot.name,
          description: slot.description,
          quantity: slot.quantity,
          maxStack: slot.maxStack
        });
      }
    }
    matrizLimpia.push(fila);
  }
  return matrizLimpia;
}

// Funcion para enviar datos JSON al cliente
function cargarInventario() {
  fetch("/inventario")
    .then(response => {
      if (!response.ok) {
        throw new Error("No se pudo cargar el inventario");
      }
      return response.json();
    })
    .then(data => {
      inventario = crearObjetosInventario(data);
      pintarInventario();
    })
    .catch(error => {
      console.error("Error:", error);
      DOM_MENSAJE_ESTADO.textContent = "Error al conectar con el servidor.";
    });
}

// imprime el inventario en la tabla del DOM
function pintarInventario() {
  DOM_TABLA_RAPIDA.innerHTML = "";
  DOM_TABLA_PRINCIPAL.innerHTML = "";

  for (let i = 0; i < inventario.length; i++) {
    let tr = document.createElement("tr");

    for (let j = 0; j < inventario[i].length; j++) {
      let slot = inventario[i][j];
      let td = document.createElement("td");

      if (slot !== null) {
        td.classList.add("ocupada");
        td.title = slot.description;

        if (casillaSeleccionada !== null && casillaSeleccionada.fila === i && casillaSeleccionada.col === j) {
          td.classList.add("seleccionada");
        }

        let spanNombre = document.createElement("span");
        spanNombre.classList.add("casilla-nombre");
        spanNombre.textContent = slot.name;

        let spanCantidad = document.createElement("span");
        spanCantidad.textContent = slot.quantity + "/" + slot.maxStack;

        td.appendChild(spanNombre);
        td.appendChild(spanCantidad);

        td.addEventListener("click", function () {
          seleccionarCasilla(i, j);
        });
      }

      tr.appendChild(td);
    }

    if (i === 0) {
      DOM_TABLA_RAPIDA.appendChild(tr);
    } else {
      DOM_TABLA_PRINCIPAL.appendChild(tr);
    }
  }
}

function seleccionarCasilla(fila, col) {
  let slot = inventario[fila][col];
  if (slot === null) return;

  casillaSeleccionada = { fila: fila, col: col };
  BTN_ABRIR_ELIMINAR.disabled = false;
  DOM_MENSAJE_ESTADO.textContent = "Seleccionado: " + slot.name + " " + slot.quantity + "/" + slot.maxStack;
  pintarInventario();
}

// Arrancamos la carga inicial
cargarInventario();