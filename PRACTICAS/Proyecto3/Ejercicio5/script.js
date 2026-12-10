// 1. Añadimos un tercer curso a los dos del ejemplo
const cursos = [
    { titulo: "Curso DOM", plazas: 0, nivel: "intermedio" },
    { titulo: "Curso CSS", plazas: 5, nivel: "inicial" },
    { titulo: "Curso Node", plazas: 3, nivel: "avanzado" }
];

// Crea la ficha de un curso y la devuelve lista para insertar
function crearFicha(curso) {
    const ficha = document.createElement("article");
    ficha.classList.add("curso");
    ficha.dataset.nivel = curso.nivel;          // el dato se conserva en dataset

    const titulo = document.createElement("h2");
    titulo.textContent = curso.titulo;

    const estado = document.createElement("p");
    const completo = curso.plazas === 0;
    estado.textContent = completo
        ? "Curso completo"
        : "Plazas disponibles: " + curso.plazas;
    ficha.classList.toggle("completo", completo);

    const nivel = document.createElement("p");
    nivel.textContent = "Nivel: " + curso.nivel;  // y además se muestra como texto

    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = "Inscribirme";
    boton.disabled = completo;

    ficha.append(titulo, estado, nivel, boton);
    return ficha;
}

// Vacía el catálogo y añade una ficha por curso: al repetir no se duplican
function renderizarCursos(cursos) {
    const catalogo = document.querySelector("#catalogo");
    const aviso = document.querySelector("#sin-cursos");
    catalogo.replaceChildren();
    for (const curso of cursos) {
        catalogo.append(crearFicha(curso));
    }
    aviso.hidden = cursos.length > 0;
}

// 2. Array con los cursos que tienen plazas
const cursosConPlazas = [];
for (const curso of cursos) {
    if (curso.plazas > 0) {
        cursosConPlazas.push(curso);
    }
}

// Comprobación: alternar entre catálogo completo y filtrado
renderizarCursos(cursos);
console.log(document.querySelectorAll(".curso").length); // 3

renderizarCursos(cursosConPlazas);
console.log(document.querySelectorAll(".curso").length); // 2

renderizarCursos(cursos);
console.log(document.querySelectorAll(".curso").length); // 3 (una ficha por curso)

// 3. Seleccionamos un botón, localizamos su ficha con closest() y leemos su nivel
const boton = document.querySelector("#catalogo button");
const ficha = boton.closest(".curso");
console.log(ficha.querySelector("h2").textContent + ": " + ficha.dataset.nivel); // Curso DOM: intermedio
