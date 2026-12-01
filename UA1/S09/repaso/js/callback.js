// callbacks.js — Mismas 3 tareas de ciclos.js, pero usando callbacks

console.log("- Con callbacks -"); // Título igual al de ciclos.js

// 1. Listar numerado con forEach: c es cada curso y i es su posición (0, 1, 2...)
cursos.forEach((c, i) => {
  console.log(`${i + 1}. ${c.nombre}`); // Sumamos 1 a i para empezar en 1
});

// 2. Transformar con map: crea un vector nuevo con precio + 10000 de matrícula
const conMatricula2 = cursos.map((c) => c.precio + 10000);
console.log(`Con matrícula: ${conMatricula2.join(", ")}`); // Une los números separados por coma y espacio

// 3. Filtrar y transformar: primero deja solo los de nivel "Inicial" y luego saca solo su nombre
const iniciales2 = cursos
  .filter((c) => c.nivel === "Inicial") // Se queda solo con los objetos cuyo nivel sea "Inicial"
  .map((c) => c.nombre); // Convierte cada objeto filtrado en su texto de nombre

console.log(`Inicial: ${iniciales2.join(", ")}`); // Muestra los nombres separados por coma y espacio


