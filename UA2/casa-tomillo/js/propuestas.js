// Buscamos la sección por su id
const seccion = document.getElementById("propuestas");

// Contamos las tarjetas usando getElementsByClassName
const tarjetas = document.getElementsByClassName("tarjeta");
console.log(`Tarjetas en la página: ${tarjetas.length}`);

// Buscamos todos los títulos de tarjeta con querySelectorAll y mostramos su texto
const titulos = document.querySelectorAll(".tarjeta-titulo");
titulos.forEach((titulo) => {
  console.log(`Título: ${titulo.textContent}`);
});

// Contamos los párrafos <p> que están dentro de la sección
const parrafos = seccion.getElementsByTagName("p");
console.log(`Párrafos en la sección: ${parrafos.length}`);

// Ponemos en negrita el dato/precio de la primera tarjeta usando innerHTML
const primerDato = document.querySelector(".tarjeta-dato");
if (primerDato) {
  primerDato.innerHTML = `<strong>${primerDato.textContent}</strong>`;
}

// Creamos el párrafo de aviso de matrícula y lo agregamos al final de la sección
const aviso = document.createElement("p");
aviso.textContent = "Matrícula abierta: ₡10 000 por persona.";
seccion.append(aviso);