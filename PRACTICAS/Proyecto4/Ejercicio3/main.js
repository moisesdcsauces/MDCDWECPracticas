list.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const selector = 'button[data-action="remove"]';
    const button = target.closest(selector);
    if (!button || !list.contains(button)) return;
    button.closest("li")?.remove();
});

function insertTask(text) {
    const task = document.createElement("li");
    task.textContent = text + " ";
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = "remove";
    button.textContent = "Eliminar";
    button.setAttribute("aria-label",
        "Eliminar tarea: " + text);
    task.append(button);
    list.append(task);
}

