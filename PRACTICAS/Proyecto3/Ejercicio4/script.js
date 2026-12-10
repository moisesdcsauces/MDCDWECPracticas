// Solo el enlace destacado
const DOM_HIGHLIGHT = document.querySelector("a.destacado");

// Su li con parentElement y su section con closest()
const DOM_LI = DOM_HIGHLIGHT.parentElement;
const DOM_SECTION = DOM_HIGHLIGHT.closest("section");
console.log(DOM_LI);
console.log(DOM_SECTION);

// li anterior y siguiente
const prevLi = DOM_LI.previousElementSibling;
const nextLi = DOM_LI.nextElementSibling;
console.log("Anterior: " + prevLi.textContent.trim());  // HTML
console.log("Siguiente: " + nextLi.textContent.trim()); // CSS

// ¿El li actual tiene la clase actual?
console.log("¿Tiene la clase actual? " + DOM_LI.matches(".actual")); // true

// children frente a childNodes del ul
const DOM_UL = document.querySelector("#enlaces");
console.log(DOM_UL.children);   // 3 elementos li
console.log(DOM_UL.childNodes); // li + nodos de texto (espacios y saltos de línea)

// El primer li no tiene un elemento anterior
console.log(DOM_UL.firstElementChild.previousElementSibling); // null
// previousElementSibling solo recorre hermanos que son elementos.