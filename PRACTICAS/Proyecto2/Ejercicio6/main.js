const cadena = "<strong>Oferta</strong>";

const DOM_OUTPUT_TEXT = document.getElementById("salida-texto");
const DOM_OUTPUT_HTML = document.getElementById("salida-html");

// textContent: las etiquetas aparecen escritas como texto
DOM_OUTPUT_TEXT.textContent = cadena;
// innerHTML: el navegador crea un elemento strong
DOM_OUTPUT_HTML.innerHTML = cadena;

console.log(DOM_OUTPUT_TEXT.children.length); // 0 -> solo hay texto
console.log(DOM_OUTPUT_HTML.children.length); // 1 -> un <strong>
console.log(DOM_OUTPUT_HTML.children[0]);      // <strong>Oferta</strong>

// Guardamos una referencia al enlace ANTES de sustituir el párrafo
const DOM_MESSAGE = document.getElementById("mensaje");
const DOM_LINK = DOM_MESSAGE.querySelector("a");

DOM_MESSAGE.textContent = "Texto cambiado";

console.log(DOM_LINK);                         // <a href="/ayuda">ayuda</a>
console.log(DOM_LINK.textContent);             // "ayuda"
console.log(DOM_MESSAGE.children.length);      // 0

// La variable sigue apuntando al mismo elemento <a> (una referencia, no una copia),
// pero textContent sustituyó todos los hijos del párrafo por texto,
// así que ese enlace ya no está dentro de #mensaje ni se ve en la página.
