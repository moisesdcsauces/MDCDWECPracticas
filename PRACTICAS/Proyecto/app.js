import http from "node:http";
import { readFile, writeFile, rename } from "node:fs/promises";

// Archivos del inventario, localizados desde app.js
const archivoInventario = new URL("./inventario.json", import.meta.url);
const archivoTemporal = new URL("./inventario.tmp", import.meta.url);

// Al arrancar, Node lee el JSON antes de escuchar peticiones
const inventario = JSON.parse(await readFile(archivoInventario, "utf8"));

// Cada URL apunta a un archivo de src con su propio Content-Type
const recursos = {
  "/": ["index.html", "text/html"],
  "/style.css": ["style.css", "text/css"],
  "/main.js": ["main.js", "text/javascript"]
};

function responderJSON(res, datos) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(datos));
}

// Suma una piedra, escribe un archivo temporal y después sustituye el JSON.
// La cantidad en memoria cambia cuando se completa el guardado.
async function añadirPiedra() {
  const datos = { piedras: inventario.piedras + 1 };
  await writeFile(archivoTemporal, JSON.stringify(datos, null, 2), "utf8");
  await rename(archivoTemporal, archivoInventario);
  inventario.piedras = datos.piedras;
  return datos;
}

const servidor = http.createServer(async (req, res) => {
  console.log(req.method, req.url);
  const ruta = req.url.split("?")[0];

  // Rutas del inventario: van antes de las de HTML, CSS y JS
  if (ruta === "/inventario" && req.method === "GET") {
    return responderJSON(res, inventario);
  }

  if (ruta === "/inventario" && req.method === "POST") {
    try {
      const datos = await añadirPiedra();
      return responderJSON(res, datos);
    } catch {
      res.statusCode = 500;
      return res.end("No se pudo guardar el inventario");
    }
  }

  // Recursos de la página
  if (req.method !== "GET" || !Object.hasOwn(recursos, ruta)) {
    res.statusCode = 404;
    return res.end("Recurso no encontrado");
  }

  const [archivo, tipo] = recursos[ruta];

  try {
    const url = new URL("./src/" + archivo, import.meta.url);
    const contenido = await readFile(url);
    res.setHeader("Content-Type", tipo + "; charset=utf-8");
    res.end(contenido);
  } catch {
    res.statusCode = 500;
    res.end("Error al leer el archivo");
  }
});

servidor.listen(3000, "127.0.0.1");
console.log("Servidor en http://127.0.0.1:3000/");
