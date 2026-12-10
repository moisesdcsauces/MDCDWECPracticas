const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const counter = document.querySelector("#counter");
const list = document.querySelector("#tasks");

function updateCounter() {
    counter.textContent = "Longitud: " + input.value.length;
}

// Crea un botón con su acción en data-action
function crearBoton(texto, accion, etiqueta) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = accion;
    button.textContent = texto;
    button.setAttribute("aria-label", etiqueta);
    return button;
}

// Las tareas nuevas llevan los mismos botones: sus clics llegan
// al listener que ya existe en la lista
function insertTask(text) {
    const task = document.createElement("li");
    task.textContent = text + " ";
    task.append(
        crearBoton("Hecha", "done", "Marcar tarea: " + text),
        crearBoton("Eliminar", "remove", "Eliminar tarea: " + text)
    );
    list.append(task);
}

input.addEventListener("input", updateCounter);
updateCounter();

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (text === "") return;

    insertTask(text);
    input.value = "";
    updateCounter();
});

// Delegación: un solo listener en la lista gestiona las dos acciones
list.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest("button[data-action]");
    if (!button || !list.contains(button)) return; // clic en el texto: se ignora

    const task = button.closest("li");

    if (button.dataset.action === "remove") {
        task.remove();
    } else if (button.dataset.action === "done") {
        task.classList.toggle("hecha"); // marcar y desmarcar
    }
});
