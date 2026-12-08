//contar caracteres de un mensaje 
const mensaje = document.getElementById("mensaje");
//toma el texto como un elemento y lo pasa al hermno sigueinte 
const ayudaMensaje = mensaje.nextElementSibling;
//mensajes7787878787878
mensaje.addEventListener("input", () => {
  const quedan = 400 - mensaje.value.length; //carateres escritos
  ayudaMensaje.textContent = `Quedan ${quedan} caracteres.`;

});

mensaje.addEventListener("keydown", (e) => {
    if (e.key==="Enter") {
      console.log("Enter:salto de linea en mensaje");
      
    }

});
