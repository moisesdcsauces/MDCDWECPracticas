const aviso = document.querySelector("#aviso");

// Muestra el párrafo, cambia su texto y deja solo la clase de resultado
// que corresponde, conservando siempre la clase aviso
function mostrarResultado(correcto) {
    aviso.classList.remove("oculto");
    aviso.textContent = correcto ? "Operación realizada correctamente." : "Se ha producido un error.";
    aviso.classList.toggle("correcto", correcto);
    aviso.classList.toggle("error", !correcto);
}

// Pruebas: true, false y false otra vez
mostrarResultado(true);
console.log("correcto: " + aviso.classList.contains("correcto")); // true
console.log("error: " + aviso.classList.contains("error"));       // false
console.log(getComputedStyle(aviso).backgroundColor);            // verde claro

mostrarResultado(false);
console.log("correcto: " + aviso.classList.contains("correcto")); // false
console.log("error: " + aviso.classList.contains("error"));       // true
console.log(getComputedStyle(aviso).backgroundColor);            // rosa

mostrarResultado(false); // con toggle y el segundo argumento no se duplica ni se alterna
console.log("error: " + aviso.classList.contains("error"));       // true
console.log("aviso: " + aviso.classList.contains("aviso"));       // true

// Estilo en línea y tamaño calculado
aviso.style.fontSize = "20px";
console.log(getComputedStyle(aviso).fontSize); // "20px"
