// Ejercicio 20 · La guía del festival
// Vacía #guia y recorre los elementos article.disponible de #programa en orden. Obtén de cada article el nombre de la sala en el h2 de section.sala, la hora en time y el título en h3.
// Crea un li por cada article con un enlace a su id (por ejemplo, #s1) y el formato «Sala Sur · 09:00 · Retrato». Si no hay disponibles, crea un único li sin enlace con «Sin sesiones disponibles».
function crearGuia() {
    const guia = document.querySelector('#guia');
    guia.replaceChildren();
    const disponibles = document.querySelectorAll('#programa article.disponible');
    if (disponibles.length === 0) {
        const aviso = document.createElement('li');
        aviso.textContent = 'Sin sesiones disponibles';
        guia.append(aviso);
    } else {
        for (const sesion of disponibles) {
            const sala = sesion.closest('section.sala').querySelector('h2').textContent;
            const hora = sesion.querySelector('time').textContent;
            const titulo = sesion.querySelector('h3').textContent;
            const li = document.createElement('li');
            const enlace = document.createElement('a');
            enlace.href = '#' + sesion.id;
            enlace.textContent = sala + ' · ' + hora + ' · ' + titulo;
            li.append(enlace);
            guia.append(li);
        }
    }
}

// Código proporcionado. No lo modifiques.
crearGuia();
