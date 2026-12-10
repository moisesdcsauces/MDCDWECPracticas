const TITLE = document.getElementById("titulo");
const AUTHOR = document.getElementById("autor");
const SUMMARY = document.getElementById("resumen");

// Mostramos cada elemento (la referencia, no un texto), su tagName y su textContent
console.log(TITLE);
console.log("Etiqueta: " + TITLE.tagName);       // H1
console.log("Contenido: " + TITLE.textContent);

console.log(AUTHOR);
console.log("Etiqueta: " + AUTHOR.tagName);      // P
console.log("Contenido: " + AUTHOR.textContent);

console.log(SUMMARY);
console.log("Etiqueta: " + SUMMARY.tagName);     // P
console.log("Contenido: " + SUMMARY.textContent);

// "fecha" no existe: getElementById devuelve null.
// Lo comprobamos antes de consultar sus propiedades.
const DATE = document.getElementById("fecha");

if (DATE === null) {
    console.log("No se ha encontrado el elemento #fecha");
} else {
    console.log(DATE.tagName + ": " + DATE.textContent);
}
