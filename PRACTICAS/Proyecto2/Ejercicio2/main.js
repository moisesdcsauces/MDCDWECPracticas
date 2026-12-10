// Seleccionamos la sección y buscamos solo dentro de ella
const DOM_CULTURE = document.querySelector("#cultura");
const DOM_CULTURE_FIRST_P = DOM_CULTURE.querySelector("p");
const DOM_CULTURE_LINK = DOM_CULTURE.querySelector(".destacado");

console.log(DOM_CULTURE);
console.log("Primer párrafo: " + DOM_CULTURE_FIRST_P.textContent);
console.log("Enlace destacado: " + DOM_CULTURE_LINK.textContent);

// .resumen.importante (sin espacio): el MISMO elemento tiene las dos clases
const IMPORTANT_SUMMARY = document.querySelector(".resumen.importante");
console.log(".resumen.importante: " + IMPORTANT_SUMMARY.textContent); // Nueva exposición

// .resumen .importante (con espacio): un descendiente con clase importante
// DENTRO de un elemento con clase resumen. No existe, por eso devuelve null.
console.log(".resumen .importante: ", document.querySelector(".resumen .importante")); // null

// Búsqueda global frente a búsqueda local
const GLOBAL_LINK = document.querySelector(".destacado");
const LOCAL_LINK = DOM_CULTURE.querySelector(".destacado");

console.log("Global: " + GLOBAL_LINK.textContent); // Leer noticia (primera de la página)
console.log("Local: " + LOCAL_LINK.textContent);   // Ver exposición (primera dentro de #cultura)
console.log("¿Son el mismo enlace? " + (GLOBAL_LINK === LOCAL_LINK)); // false

// Sobre document busca en toda la página y devuelve la primera coincidencia
// (la de #actualidad). Sobre la sección solo busca entre sus descendientes.
