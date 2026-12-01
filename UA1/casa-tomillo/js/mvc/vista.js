// vista.js — Muestra mensajes, errores y el listado de inscripciones

class VistaInscripciones {
  // Muestra un aviso normal en consola
  mensaje(texto) {
    console.log(texto);
  }

  // Muestra un error en consola (resaltado como error)
  error(texto) {
    console.error(texto);
  }

  // Recibe el vector de inscripciones y las dibuja en consola
  mostrar(inscripciones) {
    console.log(`- Inscripciones (${inscripciones.length}) -`); // Muestra el total actual

    // Recorre cada inscripcion y la imprime con su nombre, curso y precio formateado
    inscripciones.forEach((item, i) => {
      console.log(`${i + 1}. ${item.alumna} — ${item.curso} (${enColones(item.precio)})`);
    });
  }
}