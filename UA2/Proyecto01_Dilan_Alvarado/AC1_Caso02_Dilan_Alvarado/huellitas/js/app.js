// app.js - Veterinaria Huellitas (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// Que se espera ? 
//programar el comportamiento de un sitio de veterinaria incluido el llenar ,reservar y registrar  un servicio junto con la informacion de los diferentes servicios  , mostrar las reservas ,datos y el promedio de precios en pantalla mediante el uso de funciones , ciclos ,buscadores,JSONN ,localStorage y metodos de vectores
//

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");
const botonUbicar = document.getElementById("ubicar");//creada 

// ---------- Datos
const CLAVE_REGISTROS = "huellitas.registros";
const CLAVE_UBICACION = "huellitas.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  // Pista: switch (categoria) {
  switch (categoria) {
    case "consulta": return "Consultas";

    case "estetica": return "Estetica";

    case "vacuna": return "Vacunas";

    default: return "No mas categorias";
  }
 
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  const elegidos = catalogo.filter((servicio) =>filtro.value === "todos" ||  servicio.categoria ===filtro.value );
  // b) destacado = catalogo.find(…) con x.destacado
  const destacado = catalogo.find((servicio) => servicio.destacado===true);
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  listaCatalogo.innerHTML = "";
  for (const servicio of elegidos) {
    //    crear un <li> con: nombre · categoría · precio
    const elemento = document.createElement("li");
    let texto = `${servicio.nombre} . ${nombreCategoria(servicio.categoria)} · ${colones(servicio.precio)}`;
   
    //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
    if (!servicio.disponible) {
      elemento.classList.add("agotado");
      texto += " (agotado)";
    }
  //    si es el destacado: classList.add("destacado") y prepend;
  if (destacado&&servicio.codigo === destacado.codigo) {
    elemento.classList.add("destacado");
    //mensaje extra 
    texto +="🐕‍🦺 Lo mejor para mascotas  ";
    elemento.textContent = texto;
    listaCatalogo.prepend(elemento);
  //    si no, append
  }else{
elemento.textContent = texto;
    listaCatalogo.append(elemento);
  }
 }
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  const disponibles = elegidos.filter((servicio) => servicio.disponible);
  const suma = disponibles.reduce((acumulado, servicio) => acumulado + servicio.precio, 0);
  const promedio = disponibles.length >0 ? Math.round(suma / disponibles.length) : 0;
  // e) resumen: "N disponibles · promedio ₡X"
  resumenCatalogo.textContent = `${disponibles.length} disponibles . promedio ${colones(promedio)}`;
}
function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  selItem.innerHTML = "";
  const disponibles = catalogo.filter((servicio) => servicio.disponible);
  for (const servicio of disponibles) {
    const option = document.createElement("option");
    option.value = servicio.codigo;
    option.textContent = `${servicio.nombre} (${colones(servicio.precio)})`;
    selItem.append(option);
  }
  // y texto = nombre (precio)
}

// ---------- 2. Formulario
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  const itemElegido = catalogo.find((servicio) => servicio.codigo === selItem.value);
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  if (!itemElegido) {
    return null; // Manejo de error si no se encuentra el item
  }
  return new Registro(
    cliente.value.trim(), 
    itemElegido,
    cantidad.value
    , extra.checked);
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  const nombreLimpio = cliente.value.trim();
  const nombreOk = nombreLimpio.length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  cliente.classList.toggle("error",  nombreLimpio.length > 0 && !nombreOk);
  // enviar.disabled = … (apagado si algo no está bien)
  enviar.disabled = !(nombreOk && cantidadOk && catalogo.length > 0 && selItem.value);
  const registro = registroDelFormulario();
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  estimado.textContent = registro ? `Total estimado: ${colones(registro.total())}` : "Total estimado: ₡0";
}

// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro

// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";
  for (const registro of registros) {
    const elemento = document.createElement("li");
    elemento.textContent = registro.resumen();
    listaRegistros.append(elemento);
  }
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);
  if (datosGuardados===null) {
    registros = [];
    return ; // No hay registros guardado
    
  }
  try {
      const datos = JSON.parse(datosGuardados);
      registros = datos.map((dato) => new Registro(
        dato.cliente,
        dato.item,
        dato.cantidad,
        dato.extra,
        dato.fecha
      ));
    } catch (error) {
      console.error("Error al cargar registros:", error);
      registros = [];
    }
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  revisarFormulario();
  if (enviar.disabled) {
    return; // No hacer nada si el botón está deshabilitado
  }
 // Pista: addEventListener "input" en cliente y cantidad; 
  const nuevoRegistro = registroDelFormulario();
  registros.push(nuevoRegistro);
  guardarRegistros();
  mostrarRegistros();
  formulario.reset();
  revisarFormulario();
});
// Pista: addEventListener "input" en cliente y cantidad; 
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
// "change" en item, extra y filtro
// guardar, mostrar, reset y revisarFormulario()
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", () => {
  mostrarCatalogo();
  revisarFormulario();
});

// ---------- 4. Geolocalización
function mostrarUbicacion(ubicacion) {
  // "Ubicación guardada: lat, lng · fecha"
  const fechaFormateada = new Date(ubicacion.fecha).toLocaleString("es-CR");
  textoUbicacion.textContent = `Ubicación guardada: ${ubicacion.lat}, ${ubicacion.lng} · ${fechaFormateada}`;
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
botonUbicar.addEventListener("click", () => { 
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Geolocalización noesta activa";
    return;
  }
  // getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
  navigator.geolocation.getCurrentPosition(
  (position) => {
    const ubicacion = {
      lat: Number(position.coords.latitude.toFixed(5)),
      lng: Number(position.coords.longitude.toFixed(5)),
      fecha: new Date().toISOString()
    }
    // setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.
  localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));
  mostrarUbicacion(ubicacion);
  },
  (error) => {
    textoUbicacion.textContent = `Error al obtener ubicación: ${error.message}`;
  }
  );
  });

// ---------- 5. Inicio
// a) Si hay ubicación guardada, mostrarla
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada!==null) {
  try { 
    mostrarUbicacion(JSON.parse(ubicacionGuardada));
  } catch (error) {
    //mensaje de error al no mostrarrse ubicacion
    console.error("Error al mostrar ubicación guardada:", error);
    textoUbicacion.textContent = "no valido ";
  }
}
// b) cargarRegistros() y mostrarRegistros()
cargarRegistros();
mostrarRegistros();
// c) fetch("data/servicios.json") → respuesta.json() →
fetch("data/servicios.json")
  .then((respuesta) =>{
    return respuesta.json();
  })
 //    catalogo = datos.servicios;
  .then((datos) => {
 //    mostrarCatalogo(); llenarSelect(); revisarFormulario();
    catalogo = datos.servicios;
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })
  //mensaje de eroor en caso de que no se pued e cargar el catalogo

  .catch((error) => {
    console.error("Error al cargar el catálogo:", error);
    resumenCatalogo.textContent = "Error al cargar el catálogo";
    enviar.disabled = true;
  });
//nota la ubicacion no me funcioonaba pero creo que era por el internet 
