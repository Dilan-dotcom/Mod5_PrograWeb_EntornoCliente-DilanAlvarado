//marcar las obras favoritas con clases
//mosaico tiene 10 horas
const figuras = document.querySelectorAll("#mosaico .pieza");

//explorar las categorias 
const zonaCategorias = document.getElementById("categorias");
//boton nuevo
const botonFav = document.createElement("button");
//tipo de boton
botonFav.type="buttpon";
//asigna las 2 clases 
botonFav.className="etiqueta boton-favoritas";
//texto del boton
botonFav.textContent="ver solo favoritas";
//lo pone an la pagina
zonaCategorias.append(botonFav);
//parrafo
const contadorFav=document.createElement("p");
contadorFav.className="seccion-entrada";
//agregarlo
zonaCategorias.append(contadorFav);

//crear funcion favoritas lleva cuenta
function contarFavoritas(){
  const n = document.querySelectorAll("#mosaico .pieza.favorita").length;
  contadorFav.textContent=`Favoritas: ${n} de ${figuras.length}`;
  console.log(`favoritas: ${n}`);
  
}
//por click agregamos y quitamos favoritas
figuras.forEach((f) => {
  f.addEventListener("click",()=>{
     f.classList.toggle("favorita");
    contarFavoritas();
  });//marcar y desmarcar favoritas

});
//boton que pone o quita favoritas
botonFav.addEventListener("click",()=>{

  const mosaicoFav = document.getElementById("mosaico");
  const activo = mosaicoFav.classList.toggle("solo-favoritas");
  botonFav.classList.toggle("activo",activo);
  //texto de boton
  botonFav.textContent=activo?"ver todas":"ver solo favoritas";
    console.log(`Solo favoritas: ${activo}`);
});
contarFavoritas();