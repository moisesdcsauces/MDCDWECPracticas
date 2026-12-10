// Selección de elementos
const helpButton = document.querySelector("#show-help");
const help = document.querySelector("#help");
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const submitButton = document.querySelector("#submit");
const counter = document.querySelector("#counter");
const list = document.querySelector("#tasks");

// Muestra u oculta la ayuda
function toggleHelp() {
    help.hidden = !help.hidden;
    helpButton.setAttribute("aria-expanded", !help.hidden);
}

// Muestra el tipo de evento recibido
function logEvent(event) {
    console.log(event.type); // click
}

// Actualiza el contador en cada edición (escribir, borrar o pegar).
// Ampliación: deshabilita Añadir si el campo está vacío o solo tiene espacios.
function updateCounter() {
    counter.textContent = "Longitud: " + input.value.length;
    submitButton.disabled = input.value.trim() === "";
}

// Crea un li con el texto ya validado y lo añade al final
function insertTask(text) {
    const task = document.createElement("li");
    task.textContent = text;
    list.append(task);
}

// Listeners
helpButton.addEventListener("click", toggleHelp);
helpButton.addEventListener("click", logEvent);

input.addEventListener("input", updateCounter);
updateCounter();

// submit se lanza con el botón Añadir y con Enter
form.addEventListener("submit", (event) => {
    event.preventDefault(); // evita el envío para actualizar la lista en la página
    const text = input.value.trim();
    if (text === "") return;

    insertTask(text);
    input.value = "";
    updateCounter();
});
