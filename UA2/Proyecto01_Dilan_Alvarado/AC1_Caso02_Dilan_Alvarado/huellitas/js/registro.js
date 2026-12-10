// registro.js 


//Que se espera?
//la parte del programaque devuelve cliente ,cantidad,por nombre y si la cantidad  es mayor o igual a cantidad descuento(10)
//y tambien dar el resultado en formato colones 

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 3000;          // Recogida a domicilio
const CANTIDAD_DESCUENTO = 2;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    //5 datos guardados usando this
    this.cliente = cliente;
    this.item = item;
    //cantidad llega como texto → Number(cantidad)
    this.cantidad = Number(cantidad);
    this.extra = extra;
    // fecha: si no viene, new Date().toISOString()
    this.fecha = fecha || new Date().toISOString();
  }

  subtotal() {
    // precio del item × cantidad
     return this.item.precio * this.cantidad;
  }

  descuento() {
     // if: cantidad >= CANTIDAD_DESCUENTO →
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
    //     subtotal × PORCENTAJE / 100 (redondeado)  con punto math.round
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }
    // si no, 0
    return 0;
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const costoExtra = this.extra ? PRECIO_EXTRA : 0;
    //creamos una constante llamada costo extra
    return this.subtotal() - this.descuento() + costoExtra;
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    const totalFormateado=this.total().toLocaleString("es-CR");
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const fechaFormateada = new Date(this.fecha).toLocaleDateString("es-CR");
    //el return devuelve una plantilla con cliente ,cantidad ,el nombre del item , el total y la fecha 
    return `${this.cliente},  ${this.cantidad} , ${this.item.nombre} , ₡${totalFormateado} , ${fechaFormateada}`;
  }
}
