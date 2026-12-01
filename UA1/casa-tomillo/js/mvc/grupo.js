// grupo.js — Arranque del MVC de inscripciones (revisar orden de <script> en el HTML)

// Creamos las tres piezas principales
const modelo = new ModeloInscripciones();
const vista = new VistaInscripciones();
const controlador = new ControladorInscripciones(modelo, vista);

// Probamos inscripciones validas y una invalida (precio 0 o vacio)
controlador.inscribir("Sofía Rojas", "Panadería Masa madre", 95000);
controlador.inscribir("María Castro", "Repostería Tartas", 82000);
controlador.inscribir("Lucía Mora", "Panadería Masa madre", 0);

// Mostramos el estado final de las inscripciones
controlador.actualizar();