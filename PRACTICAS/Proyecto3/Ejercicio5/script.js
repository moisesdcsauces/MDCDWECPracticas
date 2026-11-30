const cursos = [
    {titulo:"Entorno Servidor", plazas: 6, nivel: "Intermedio"},
    {titulo:"Entorno Cliente", plazas: 9, nivel: "Intermedio"},
    {titulo:"Interfaces", plazas: 1, nivel: "Inicial"}
];

function renderizarCursos(curso){
    const ficha = document.querySelector("article");
    ficha.classList.add("curso");
    ficha.dataset.nivel = curso.nivel;

    const titulo = document.createElement("h2");
    titulo.textContent = curso.titulo;

    const estado = document.createElement("p");
    const completo = curso.plazas === 0;
    estado.textContent = completo ? "Curso completo" : "Plazas disponibles: " + curso.plazas;
    ficha.classList.toggle("completo", completo);

    const nivel = document.createElement("p");
    nivel.textContent = "Dificultad: "+ curso.nivel;

    const boton = document.createElement("button");
    boton.type = "button"; boton.textContent = "Inscribirme";
    boton.disabled = completo;

    ficha.append(titulo, estado, nivel, boton);
    return ficha;
}

function renderizarCursos(cursos) {
    const catalogo = document.querySelector("#catalogo");
    const aviso = document.querySelector("#sin-cursos");

    // Vaciamos el catalogo para no duplicar cursos
    catalogo.replaceChildren();

    for (const curso of cursos) {
        catalogo.append(crearFicha(curso));
    }

    aviso.hidden = cursos.length > 0;
}


// Parte 2
function sacarCursosConPlazas(cursos) {
    const cursosConPlazas = [];

    for (const curso of cursos) {
        if (curso.plazas > 0) {
            cursosConPlazas.push(curso);
        }
    }

    return cursosConPlazas;
}


const cursosConPlazas = sacarCursosConPlazas(cursos);



// Partew 3
document.querySelector("#catalogo").addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (!boton) return;

    const ficha = boton.closest(".curso");
    const tituloCurso = ficha.querySelector("h2").textContent;
    console.log(`${tituloCurso} -> nivel: ${ficha.dataset.nivel}`);
});




// Parte 4
function mostrarYComprobar(lista, nombre) {
    renderizarCursos(lista);
    const fichas = document.querySelectorAll(".curso").length;
    const correcto = fichas === lista.length;
    console.log(`${nombre}: ${fichas} fichas / ${lista.length} cursos -> ${correcto ? "OK" : "ERROR"}`);
}


document.querySelector("#ver-todos").addEventListener("click", () => {
    mostrarYComprobar(cursos, "Catálogo completo");
});


document.querySelector("#ver-con-plazas").addEventListener("click", () => {
    mostrarYComprobar(cursosConPlazas, "Con plazas");
});



mostrarYComprobar(cursos, "Catálogo completo");
mostrarYComprobar(cursosConPlazas, "Con plazas");
mostrarYComprobar(cursos, "Catálogo completo");
mostrarYComprobar(cursosConPlazas, "Con plazas");
mostrarYComprobar(cursos, "Catálogo completo");