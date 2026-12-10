const DOM_LI_DELIVER = document.querySelector("#entregar");
const DOM_LI_READ = document.querySelector("#leer");

// 1. Creamos el li (todavía fuera del documento)
const newLi = document.createElement("li");
newLi.textContent = "Probar el código";

// 2. Lo insertamos justo antes de «Entregar la práctica», al mismo nivel
DOM_LI_DELIVER.before(newLi);

// 3. Quitamos «Leer el tema»
DOM_LI_READ.remove();