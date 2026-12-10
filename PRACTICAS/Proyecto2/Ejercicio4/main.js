const DOM_LIST = document.querySelector("#recursos");
const DOM_LIST_RESOURCES = DOM_LIST.querySelectorAll("a");

// Array con los textos sin espacios sobrantes
const linksTexts = Array.from(DOM_LIST_RESOURCES, (a) => a.textContent.trim());
console.log(linksTexts); // 4 cadenas

// Textos que contienen "guía" sin distinguir mayúsculas y minúsculas
const guideTexts = [];

linksTexts.forEach((texto) => {
    if (texto.toLowerCase().includes("guía")) {
        guideTexts.push(texto);
    }
});

console.log(guideTexts); // ["Guía de HTML", "Guía de CSS"]
