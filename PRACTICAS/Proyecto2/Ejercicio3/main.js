const DOM_LIST = document.querySelector("#tareas");
const DOM_LIST_ELEMENTS = DOM_LIST.querySelectorAll("li");

// Textos numerados desde 1, sin cambiar la página
console.log("Número de tareas: " + DOM_LIST_ELEMENTS.length); // 4

let numberList = 1;
DOM_LIST_ELEMENTS.forEach((li) => {
    console.log(numberList + ". " + li.textContent);
    numberList++;
});

// Otra consulta para las urgentes
const DOM_LIST_ELEMENTS_HURRY = DOM_LIST.querySelectorAll("li.urgente");
console.log("Tareas urgentes: " + DOM_LIST_ELEMENTS_HURRY.length); // 2

// No hay ninguna con clase finalizada: lista vacía (no null)
const DOM_LIST_ELEMENTS_FINISHED = DOM_LIST.querySelectorAll("li.finalizada");
console.log("Tareas finalizadas: " + DOM_LIST_ELEMENTS_FINISHED.length); // 0

// Recorrer una lista vacía no ejecuta la función y no produce errores
DOM_LIST_ELEMENTS_FINISHED.forEach((li) => {
    console.log("Finalizada: " + li.textContent);
});
