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
    
}

