// getElementById recibe el id sin #
const panel = document.getElementById("panel");
const label = document.querySelector("#label");

panel.addEventListener("click", () => {
    console.log("1. Captura");
}, { capture: true });

label.addEventListener("click", () => {
    console.log("2. Destino");
});

panel.addEventListener("click", () => {
    console.log("3. Burbujeo");
});

// 1. Predicción sin stopPropagation(), pulsando el texto:
//    1. Captura -> 2. Destino -> 3. Burbujeo

// 2. target y currentTarget en el listener del panel
panel.addEventListener("click", (event) => {
    console.log(event.target.tagName);    // SPAN  (donde se originó el clic)
    console.log(event.currentTarget.id);  // panel (cuyo listener se ejecuta)
});

// 3. El botón detiene la propagación
const button = panel.querySelector("button");
button.addEventListener("click", (event) => {
    event.stopPropagation();
});