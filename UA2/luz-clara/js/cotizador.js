//agrega el estimado en vivo y el boton de envio
//parte A- estimado en vivo

//recargos por lugar como objetos 
const recargos = {estudio: 0, exteriores: 10000, domicilio: 15000};
//los 3 radios del grupo
const radiosLugar = document.getElementsByName("lugar");
//craemos un parrafo
const estimado = document.createElement("p");
estimado.className = "estimado";
document: querySelector(".grupo-opciones").append("estimado");
