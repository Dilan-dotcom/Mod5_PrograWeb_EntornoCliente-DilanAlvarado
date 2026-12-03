// Referencias a los elementos de la sección #grupo en contacto.html
const estadoGrupo = document.getElementById("estado-grupo");
const listaGrupo = document.getElementById("lista-grupo");
const avisoGrupo = document.getElementById("aviso-grupo");

// Actualiza el estado y la lista del grupo en la página
function mostrar(grupo) {
  // Escribimos el estado del grupo (por ejemplo: "Masa madre · 7 de 8")
  estadoGrupo.textContent = `${grupo.nombre} · ${grupo.ocupados} de ${grupo.cupo}`;

  // Vaciamos la lista antes de volver a dibujarla
  listaGrupo.innerHTML = "";

  // Creamos un <li> por cada inscripción y lo agregamos a la lista
  grupo.inscripciones.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.nombre}: <strong>${item.personas}</strong>`;
    listaGrupo.append(li);
  });
}

// Muestra un mensaje de error en pantalla y en la consola
function error(texto) {
  avisoGrupo.textContent = texto;
  console.error(texto);
}