// Guardamos el nodo <body> de la página
const cuerpo = document.body;

// Mostramos cuántos hijos directos (elementos) tiene <body>
console.log(`Hijos de <body>: ${cuerpo.children.length}`);

// Recorremos cada hijo directo de <body> para mostrar su nombre de etiqueta
for (const hijo of cuerpo.children) {
  console.log(`Hijo de <body>: ${hijo.tagName}`);
}

// Buscamos la lista <ul>
const lista = document.querySelector("ul");

// Mostramos cuántos elementos <li> tiene la lista
console.log(`Talleres en la lista <ul>: ${lista.children.length}`);

// Mostramos el texto del primer elemento de la lista
console.log(`Primer taller: ${lista.firstElementChild.textContent}`);

// Mostramos el nombre de la etiqueta padre de <ul>
console.log(`Padre de <ul>: ${lista.parentElement.tagName}`);