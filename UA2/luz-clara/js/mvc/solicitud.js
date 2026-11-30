//el formulario crea reservas , se creo este archvio al final de contacto.html de luz clara
//el<form >que esta dentro de <section id="solicitud"> en contacto html de luz clara se busca asiu 
const formulario = document.querySelector("#solicitud form");
//la lista tipo sesion select id ="tipo"
const tipoSesion = document.getElementById("tipo");
//objeto que funciona como tabla de precios
const precioTipo = { retrato: 45000, producto: 300000, evento: 120000 };
//crea un texto de ayuda
const ayudaTipo = document.createElement("small");
//coloca una clase ppara que se visualice igual a las ayudas del formulario
ayudaTipo.className = "campo ayuda"
//agregar selector padre 
tipoSesion.parentElement.append(ayudaTipo);
//call back
tipoSesion.addEventListener("chance", () => {
  const precio1 = precioTipo[tipoSesion.value];
  if (precio1 === undefined) {
    ayudaTipo.textContent = "";//sin el precio se borrala ayuda.
    return;
  }
  ayudaTipo.textContent = `Desde ₡${precio1.toLocaleRtring("es-CR")}`;
});


//parte del submit para enviar la solicitud
formulario.addEventListener("submit", (evento) => {
  //cancelar el envio normal 
  evento.preventDefault();
  const cliente1 = document.getElementById("nombre").value.trim();//el .trim elimina espacio innecesarios al inicio y al final

  //el value de la opcion elegida
  const tipo = tipoSesion.value;
  const servicio = tipoSesion.selectedOptions[0].textContent;

 // reservas.reserva llama al controlador  ,crea la reserva y la pasa al modelo
  reservas.reservar(cliente1, servicio, precioTipo[tipo]);
  //redibuja o la vuelve a crear la lista ,el controlador entrega al modelo y el modelo a la vista
  reservas.actualizar();
  formulario.reset();//limpia el formulario para la proxima solicitussd
  //borra la ayuda del precio
  ayudaTipo.textContent="";
})