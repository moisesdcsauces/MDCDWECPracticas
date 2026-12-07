# Entrega 2 - Inventario de Minecraft (DOM y Servidor Node.js)

Autor: Moisés Alberto Domínguez Cruz

## Descripción del proyecto
Aplicación web que adapta la gestión del inventario de Minecraft de la primera entrega a una interfaz gráfica en el navegador, conectada a un servidor HTTP hecho con Node.js para conservar los datos en disco mediante el archivo `inventario.json`.

## Estructura de archivos
* `server.js`: Servidor HTTP en Node.js que sirve los archivos estáticos de la carpeta `src` y gestiona las peticiones `GET` y `POST` sobre `/inventario` usando escritura con un archivo temporal.
* `inventario.json`: Matriz de 4 filas por 9 columnas (36 huecos) donde se guarda el estado actual del inventario.
* `package.json`: Configuración del proyecto con `"type": "module"`.
* `src/index.html`: Estructura del documento con los 36 huecos del inventario (fila 0 para la barra de accesos rápidos y filas 1 a 3 para el inventario principal) y los formularios modales (`<dialog>`) para añadir y eliminar objetos.
* `src/style.css`: Estilos básicos para organizar las 4 filas de 9 huecos, diferenciar casillas vacías, ocupadas y seleccionadas, y dar formato a las ventanas modales.
* `src/main.js`: Lógica del cliente. Carga y guarda los datos con `fetch`, actualiza el DOM mediante `classList` y `textContent`, gestiona la selección de casillas por delegación de eventos y controla las validaciones de los formularios.

## Requisitos y ejecución
1. Tener instalado Node.js.
2. Abrir una terminal en la carpeta raíz del proyecto (`Entrega2_MoisesAlbertoDominguezCruz`).
3. Ejecutar el servidor con el comando:
   ```bash
   node server.js