// Clase para representar un objeto del inventario
class Item {
  constructor(name, description, quantity, maxStack) {
    this.name = name;
    this.description = description;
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

// Seleccion de elementos del DOM
const inventarioDOM = document.getElementById("inventario");
if (inventarioDOM === null) {
  throw new Error("Falta #inventario");
}

// botones principales y mensaje
const mensajeEstado = document.querySelector("#mensajeEstado");
const btnAbrirAnadir = document.querySelector("#btnAbrirAnadir");
const btnAbrirEliminar = document.querySelector("#btnAbrirEliminar");

// declaracon de las constantes para el Dialogo Añadir
const dialogAnadir = document.querySelector("#dialogAnadir");
const formAnadir = document.querySelector("#formAnadir");
const pasoNombre = document.querySelector("#pasoNombre");
const pasoDetalles = document.querySelector("#pasoDetalles");
const camposObjetoNuevo = document.querySelector("#camposObjetoNuevo");
const nombreSeleccionadoModal = document.querySelector("#nombreSeleccionadoModal");

// elementos de los inputs del dialogo añadir
const inputNombre = document.querySelector("#inputNombre");
const inputDescripcion = document.querySelector("#inputDescripcion");
const inputMaxStack = document.querySelector("#inputMaxStack");
const inputCantidad = document.querySelector("#inputCantidad");

// input de los botones del dialogo añadir
const btnContinuar = document.querySelector("#btnContinuar");
const btnConfirmarAnadir = document.querySelector("#btnConfirmarAnadir");
const btnCancelar1 = document.querySelector("#btnCancelar1");
const btnCancelar2 = document.querySelector("#btnCancelar2");

// declaracion de las constantes para el Dialogo Eliminar
const dialogEliminar = document.querySelector("#dialogEliminar");
const formEliminar = document.querySelector("#formEliminar");
const infoEliminar = document.querySelector("#infoEliminar");
const inputCantidadEliminar = document.querySelector("#inputCantidadEliminar");
const btnConfirmarEliminar = document.querySelector("#btnConfirmarEliminar");
const btnCancelarEliminar = document.querySelector("#btnCancelarEliminar");

// variables de la aplicacion
let inventario = [];
// Fila y columna
let casillaSeleccionada = null;
let objetoEncontrado = null;
let nombreTemp = "";

// cinversion de los datos JSON a objetos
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
// funcion para preparar los datos para enviar al servidor
function prepararDatosParaGuardar() {
  let matrizLimpia = [];
  // recorrido de la matriz del inventario para crear una nueva matriz con objetos
  for (let i = 0; i < inventario.length; i++) {
    let fila = [];
    for (let j = 0; j < inventario[i].length; j++) {
      let slot = inventario[i][j];
      if (slot === null) {
        fila.push(null);
      } else {
        // creamos un objeto con las variables de la clase para enviar al servidor
        fila.push({
          name: slot.name,
          description: slot.description,
          quantity: slot.quantity,
          maxStack: slot.maxStack
        });
      }
    }
    // añadimos la fila a la matriz limpia
    matrizLimpia.push(fila);
  }
  return matrizLimpia;
}
// funcion para cargar el inventario desde el servidor
async function cargarInventario() {
  try {
    const respuesta = await fetch("/inventario");
    if (!respuesta.ok) throw new Error("Error al cargar el inventario");
    const datos = await respuesta.json();
    inventario = crearObjetosInventario(datos);
    actualizarInventarioDOM();
  } catch (error) {
    console.error(error);
    mensajeEstado.textContent = "Error al conectar con el servidor.";
  }
}
// funcion para guardar el inventario en el servidor
async function guardarEnServidor(mensajeExito) {
  try {
    const datosAEnviar = prepararDatosParaGuardar();
    const respuesta = await fetch("/inventario", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // convierte el array a texto json
      body: JSON.stringify(datosAEnviar)
    });
    if (!respuesta.ok) throw new Error("Error al guardar el inventario");
    const datosGuardados = await respuesta.json();
    inventario = crearObjetosInventario(datosGuardados);
    // actualizamos el DOM del inventario una vez que se ha guardado en el servidor
    actualizarInventarioDOM();
    mensajeEstado.textContent = mensajeExito;
  } catch (error) {
    console.error(error);
    mensajeEstado.textContent = "No se pudieron guardar los cambios.";
  }
}

// funcion para actualizar el DOM del inventario
function actualizarInventarioDOM() {
  for (let i = 0; i < inventario.length; i++) {
    for (let j = 0; j < inventario[i].length; j++) {
      const slot = inventario[i][j];
      // div del hueco correspondiente en el DOM
      const hueco = inventarioDOM.querySelector(
        '.hueco[data-fila="' + i + '"][data-columna="' + j + '"]'
      );
      if (hueco === null) continue;

      const nombreDOM = hueco.querySelector(".nombre");
      const cantidadDOM = hueco.querySelector(".cantidad");
      const estaVacio = slot === null;

      // Alternamos clases con classList.toggle
      hueco.classList.toggle("vacio", estaVacio);
      hueco.classList.toggle("ocupado", !estaVacio);

      const esSeleccionado =
        !estaVacio &&
        casillaSeleccionada !== null &&
        casillaSeleccionada.fila === i &&
        casillaSeleccionada.columna === j;

      hueco.classList.toggle("seleccionado", esSeleccionado);

      // si el hueco esta vacio, se borra sino se actualiza el contenido del hueco
      if (estaVacio) {
        nombreDOM.textContent = "";
        cantidadDOM.textContent = "";
        hueco.removeAttribute("title");
      } else {
        nombreDOM.textContent = slot.name;
        cantidadDOM.textContent = slot.quantity + "/" + slot.maxStack;
        hueco.setAttribute("title", slot.description);
      }
    }
  }
}

// funcion para seleccionar un hueco del inventario
function seleccionarHueco(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // subimos hasta el hueco mas cercano.
  const hueco = target.closest(".hueco.ocupado");
  if (!hueco || !inventarioDOM.contains(hueco)) return;

  // se lee la posicion del hueco seleccionado y se actualiza el estado de la aplicacion
  const fila = Number(hueco.dataset.fila);
  const columna = Number(hueco.dataset.columna);
  const slot = inventario[fila][columna];
  if (slot === null) return;

  // se guarda la casilla seleccionada y se habilita el boton de eliminar
  casillaSeleccionada = { fila: fila, columna: columna };
  btnAbrirEliminar.disabled = false;
  mensajeEstado.textContent = "Seleccionado: " + slot.name + " " + slot.quantity + "/" + slot.maxStack;
  actualizarInventarioDOM();
}

inventarioDOM.addEventListener("click", seleccionarHueco);

// funcion para buscar un objeto por nombre en el inventario
function buscarObjeto(nombreBuscado) {
  let nombre = nombreBuscado;
  for (let i = 0; i < inventario.length; i++) {
    for (let j = 0; j < inventario[i].length; j++) {
      if (inventario[i][j] !== null && inventario[i][j].name === nombre) {
        // devuelve el primer item que coincida con el nombre buscado
        return inventario[i][j];
      }
    }
  }
  // no devuelve nada si no existe
  return null;
}

// funcion para añadir un objeto al inventario, devolviendo la cantidad sobrante si no cabe todo
function addItem(nombre, descripcion, cantidad, maxStack) {
  let cantidadRestante = cantidad;
  let nombreMin = nombre.toLowerCase();

  // Rellenar stacks existentes del mismo objeto con espacio
  for (let i = 0; i < inventario.length; i++) {
    for (let j = 0; j < inventario[i].length; j++) {
      let slot = inventario[i][j];
      if (slot !== null && slot.name === nombreMin) {
        let espacioDisponible = slot.maxStack - slot.quantity;
        if (espacioDisponible > 0) {
          let aAgregar = Math.min(cantidadRestante, espacioDisponible);
          slot.quantity += aAgregar;
          cantidadRestante -= aAgregar;
          if (cantidadRestante <= 0) return 0;
        }
      }
    }
  }

  // Crear nuevos stacks en huecos vacíos (null)
  for (let i = 0; i < inventario.length; i++) {
    for (let j = 0; j < inventario[i].length; j++) {
      if (inventario[i][j] === null) {
        let enEsteSlot = Math.min(cantidadRestante, maxStack);
        inventario[i][j] = new Item(nombre, descripcion, enEsteSlot, maxStack);
        cantidadRestante -= enEsteSlot;
        if (cantidadRestante <= 0) return 0;
      }
    }
  }

  // si el inventario esta lleno, devolvemos la cantidad que no se pudo añadir
  return cantidadRestante;
}

// eventos del dialogo añadir. Resetea los campos y muestra el primer paso del dialogo
function abrirDialogAñadir() {
  inputNombre.value = "";
  inputDescripcion.value = "";
  inputMaxStack.value = "";
  inputCantidad.value = "";

  btnContinuar.disabled = true;
  btnConfirmarAnadir.disabled = true;

  pasoNombre.hidden = false; // mostramos el primer paso del dialogo
  pasoDetalles.hidden = true; // ocultamos el segundo paso del dialogo
  dialogAnadir.showModal();
}

// se ejecuta cada vez que se escribe en el input del nombre, habilitando o deshabilitando el boton de continuar
function validarPasoNombre() {
  btnContinuar.disabled = inputNombre.value.trim() === "";
}

// pasa del paso 1 al 2 ocultando o monstrando los cxampos segun si el objeyo existe
function avanzarPasoDetalles() {
  const nombre = inputNombre.value.trim();
  if (nombre === "") return;

  nombreTemp = nombre;
  objetoEncontrado = buscarObjeto(nombre);
  nombreSeleccionadoModal.textContent = nombre.toLowerCase();

  // si ya existe, ocultamos los campos de descripcion y maxStack, sino los mostramos para que el usuario los rellene
  camposObjetoNuevo.hidden = objetoEncontrado !== null;
  pasoNombre.hidden = true;
  pasoDetalles.hidden = false;
  validarPasoDetalles();
}

// funcion para validar los campos del paso de detalles
function validarPasoDetalles() {
  const cantidad = Number(inputCantidad.value);
  // validamos que la cantidad sea un numero entero positivo
  const cantidadValida = inputCantidad.value.trim() !== "" && Number.isInteger(cantidad) && cantidad > 0;

  // si el objeto ya existe, solo validamos la cantidad, sino validamos todos los campos
  if (objetoEncontrado !== null) {
    btnConfirmarAnadir.disabled = !cantidadValida;
  } else {
    const descValida = inputDescripcion.value.trim() !== "";
    const maxStack = Number(inputMaxStack.value);
    const maxValido = inputMaxStack.value.trim() !== "" && Number.isInteger(maxStack) && maxStack > 0;
    btnConfirmarAnadir.disabled = !(cantidadValida && descValida && maxValido);
  }
}

// se ejecuta al enviar el formulario del dialogo añadir, añadiendo el objeto al inventario y cerrando el dialogo
function procesarAnadir(event) {
  event.preventDefault();

  const cantidad = Number(inputCantidad.value);
  let descripcion = "";
  let maxStack = 64;

  // cogemos lso datos del objeto y si no existe, lo de los inputs del dialogo
  if (objetoEncontrado !== null) {
    descripcion = objetoEncontrado.description;
    maxStack = objetoEncontrado.maxStack;
  } else {
    descripcion = inputDescripcion.value.trim();
    maxStack = Number(inputMaxStack.value);
  }

  const sobrantes = addItem(nombreTemp, descripcion, cantidad, maxStack);
  dialogAnadir.close();

  // limpiamos la seleccion y deshabilitamos el boton de eliminar, ya que el inventario ha cambiado
  casillaSeleccionada = null;
  btnAbrirEliminar.disabled = true;

  let mensaje = "Se ha añadido " + nombreTemp.toLowerCase() + " al inventario.";
  if (sobrantes > 0) {
    mensaje = "Inventario lleno: quedaron " + sobrantes + " unidades de " + nombreTemp.toLowerCase() + " sin colocar.";
  }

  guardarEnServidor(mensaje);
}

// eventos del dialogo añadir
btnAbrirAnadir.addEventListener("click", abrirDialogAñadir);
btnCancelar1.addEventListener("click", () => dialogAnadir.close());
btnCancelar2.addEventListener("click", () => dialogAnadir.close());
inputNombre.addEventListener("input", validarPasoNombre);
btnContinuar.addEventListener("click", avanzarPasoDetalles);

inputDescripcion.addEventListener("input", validarPasoDetalles);
inputMaxStack.addEventListener("input", validarPasoDetalles);
inputCantidad.addEventListener("input", validarPasoDetalles);
formAnadir.addEventListener("submit", procesarAnadir);

// eventos del dialogo eliminar
function abrirDialogEliminar() {
  if (casillaSeleccionada === null) return;

  const slot = inventario[casillaSeleccionada.fila][casillaSeleccionada.columna];
  infoEliminar.textContent = slot.name + " · Unidades disponibles: " + slot.quantity;
  inputCantidadEliminar.value = "";
  btnConfirmarEliminar.disabled = true;
  dialogEliminar.showModal();
}

// funcion para validar la cantidad a eliminar
function validarEliminar() {
  if (casillaSeleccionada === null) return;
  const slot = inventario[casillaSeleccionada.fila][casillaSeleccionada.columna];
  const cantidad = Number(inputCantidadEliminar.value);

  const esValido =
    inputCantidadEliminar.value.trim() !== "" &&
    Number.isInteger(cantidad) &&
    cantidad >= 1 &&
    cantidad <= slot.quantity;

  btnConfirmarEliminar.disabled = !esValido;
}

// funcion para comprobar si se puede eliminar la cantidad deseada y procesar la eliminación
function procesarEliminar(event) {
  event.preventDefault();
  if (casillaSeleccionada === null) return;

  const slot = inventario[casillaSeleccionada.fila][casillaSeleccionada.columna];
  const aEliminar = Number(inputCantidadEliminar.value);
  const nombreEliminado = slot.name;

  slot.quantity -= aEliminar;

  // si no quedan unidades, se elimina el objeto del inventario
  if (slot.quantity === 0) {
    inventario[casillaSeleccionada.fila][casillaSeleccionada.columna] = null;
  }

  casillaSeleccionada = null;
  btnAbrirEliminar.disabled = true;
  dialogEliminar.close();

  guardarEnServidor("Se eliminaron " + aEliminar + " unidades de " + nombreEliminado + ".");
}

// listeners de los botones y inputs del dialogo eliminar
btnAbrirEliminar.addEventListener("click", abrirDialogEliminar);
btnCancelarEliminar.addEventListener("click", () => dialogEliminar.close());
inputCantidadEliminar.addEventListener("input", validarEliminar);
formEliminar.addEventListener("submit", procesarEliminar);

// arranque de la aplicacion, cargando el inventario desde el servidor
cargarInventario();