const dialog = document.getElementById("task-dialog");
const openButton = document.getElementById("open-task");
const cancelButton = document.getElementById("cancel-task");

openButton.addEventListener("click", () => {
    dialog.showModal();
});

cancelButton.addEventListener("click", () => {
    dialog.close();
});