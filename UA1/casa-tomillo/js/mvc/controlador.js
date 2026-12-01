// controlador.js — Conecta el modelo y la vista ante cada accion

class ControladorInscripciones {
  // Recibe el modelo y la vista ya creados y los guarda en "this"
  constructor(modelo, vista) {
    this.modelo = modelo; // Guarda la referencia al modelo
    this.vista = vista;   // Guarda la referencia a la vista
  }

  // Intenta registrar una nueva inscripcion con alumna, curso y precio
  inscribir(alumna, curso, precio) {
    const ok = this.modelo.agregar(alumna, curso, precio); // El modelo valida y decide si guarda (true/false)

    // Si el modelo rechazo la inscripcion, la vista muestra el error y no actualizamos la lista
    if (!ok) {
      this.vista.error(`No se pudo inscribir a ${alumna}`);
      return;
    }

    // Si se guardo bien, avisamos con un mensaje y refrescamos el listado
    this.vista.mensaje(`Inscrita: ${alumna}`);
    this.actualizar();
  }

  // Pide los datos actuales al modelo y le ordena a la vista mostrarlos
  actualizar() {
    const lista = this.modelo.listar(); // Obtiene el vector de inscripciones del modelo
    this.vista.mostrar(lista);          // Entrega esa lista a la vista para imprimirla
  }
}