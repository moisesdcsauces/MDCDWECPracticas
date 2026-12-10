const dialog = document.getElementById("task-dialog");
const openButton = document.getElementById("open-task");
const cancelButton = document.getElementById("cancel-task");
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("tasks");

function insertTask(text) {
    const task = document.createElement("li");
    task.textContent = text;
    list.append(task);
}

// showModal() abre el dialog y bloquea el resto de la página
openButton.addEventListener("click", () => {
    dialog.showModal();
});

// Cancelar (o Escape) lo cierra sin tocar la lista
cancelButton.addEventListener("click", () => {
    dialog.close();
});

// 2. submit: con «Añadir» o con Enter
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (text === "") return;

    insertTask(text);
    input.value = "";
    dialog.close(); // se cierra después de añadirla
});
