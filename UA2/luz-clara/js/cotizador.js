//agrega el estimado en vivo y el boton de envio
//parte A- estimado en vivo

//recargos por lugar como objetos 
const recargos = {estudio: 0, exteriores: 10000, domicilio: 15000};
//los 3 radios del grupo
const radiosLugar = document.getElementsByName("lugar");
//craemos un parrafo
const estimado = document.createElement("p");
estimado.className = "estimado";
//agrega el grupo de opciones 
document.querySelector(".grupo-opciones").append(estimado);
//devuelve el value de radio marcado
function lugarElegido() {
  //con el for recorre y verifica la opcion marcada 
  for (const r of radiosLugar) {
    if (r.checked) {
      return r.value;
    }
  }
  return "";//limpia 
}

//calculos estimados (precio dels tipo+ recarga del lugar )
function calcularEstimado() {
  const base = precioTipo[tipoSesion.value];
  const lugar = lugarElegido();

  if (base === undefined || lugar === "") {
    estimado.textContent = "Elija el tipo y el lugar para estimarlo"
    return;
  }
  const totalE = base + recargos[lugar];
  estimado.textContent = `estimado: ₡${totalE.toLocaleString("es-CR")}`;
  console.log(`estimado :${tipoSesion}+${lugar}=${totalE}`);
}
tipoSesion.addEventListener("change", calcularEstimado);
radiosLugar.forEach((r) => r.addEventListener("change", calcularEstimado));
calcularEstimado();

