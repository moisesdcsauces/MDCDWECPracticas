const DOM_DESTINY = document.querySelector("#destino");
const DOM_FOTO = DOM_DESTINY.querySelector("#foto");
const DOM_DESTINY_A = DOM_DESTINY.querySelector("#informacion");
const DOM_BTN_RESERVA = DOM_DESTINY.querySelector("#reserva");

// Cambiamos la foto sin sustituir el elemento img
DOM_FOTO.src = "img/playa.jpg";
DOM_FOTO.alt = "Playa con arena y mar en calma";

// Nueva ruta del enlace y eliminamos su title
DOM_DESTINY_A.setAttribute("href", "/playa");
DOM_DESTINY_A.removeAttribute("title");
console.log(DOM_DESTINY_A.getAttribute("href"));   // "/playa"
console.log(DOM_DESTINY_A.href);                   // URL completa
console.log(DOM_DESTINY_A.hasAttribute("title"));  // false

// data-precio es una cadena: la convertimos para calcular
const precio = Number(DOM_DESTINY.dataset.precio);
console.log("Coste para dos personas: " + (precio * 2) + " €"); // 91

// data-tipo-destino se escribe en camelCase con dataset
DOM_DESTINY.dataset.tipoDestino = "playa";
console.log(DOM_DESTINY.dataset.tipoDestino); // "playa"

// Habilitamos el botón con la propiedad booleana
DOM_BTN_RESERVA.disabled = false;
