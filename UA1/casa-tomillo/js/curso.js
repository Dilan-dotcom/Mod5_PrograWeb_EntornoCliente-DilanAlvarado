// curso.js — Clase Curso con validacion de cupos y resumen formateado

class Curso {
  // El constructor prepara cada curso nuevo cuando usamos "new Curso(...)"
  constructor(nombre, precio, vacantes) {
    this.nombre = nombre;     // Guarda el nombre del curso en este objeto
    this.precio = precio;     // Guarda el precio base en este objeto
    this.vacantes = vacantes; // Guarda la cantidad de cupos disponibles
  }

  // Intenta inscribir cierta cantidad de personas en este curso
  inscribir(cantidad) {
    // Si piden mas cupos de los que quedan, no restamos nada y avisamos
    if (cantidad > this.vacantes) {
      return `Solo quedan ${this.vacantes} cupos`;
    }

    // Si si alcanzan los cupos, restamos la cantidad a las vacantes actuales
    this.vacantes -= cantidad;
    return `Inscritas ${cantidad}. Quedan ${this.vacantes}`;
  }

  // Devuelve una linea con el nombre, precio en colones y vacantes actuales
  resumen() {
    return `${this.nombre} — ${enColones(this.precio)} — ${this.vacantes} cupos`;
  }
}

// Creamos los dos objetos usando el molde Curso y "new"
const masaMadre = new Curso("Panadería Masa madre", 95000, 8);
const tartas = new Curso("Repostería Tartas", 82000, 3);

// Llamadas pedidas en el ejercicio
console.log(masaMadre.resumen());
console.log(masaMadre.inscribir(2));
console.log(tartas.inscribir(5));
console.log(tartas.inscribir(3));
console.log(tartas.resumen());