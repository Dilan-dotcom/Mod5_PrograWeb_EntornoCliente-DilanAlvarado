// Buscamos las opciones de nivel por atributo name
const opcionesNivel = document.getElementsByName("nivel");
console.log(`Opciones de nivel: ${opcionesNivel.length}`);

// Mostramos el value de cada opción de nivel
opcionesNivel.forEach((opcion) => {
  console.log(`value de una opción: ${opcion.value}`);
});

// Contamos todos los <input> en la página
const inputs = document.getElementsByTagName("input");
console.log(`Campos <input> en la página: ${inputs.length}`);

// Buscamos las opciones de la lista de talleres y quitamos la primera ("Seleccione...")
const todasOpcionesTaller = Array.from(document.querySelectorAll("#taller option"));
const talleres = todasOpcionesTaller.slice(1);

// Mostramos cuántos talleres hay y el nombre del primero
console.log(`Talleres en la lista: ${talleres.length}`);
console.log(`Primer taller: ${talleres[0].textContent}`);