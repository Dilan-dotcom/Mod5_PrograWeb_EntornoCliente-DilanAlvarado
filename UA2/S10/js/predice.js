// 1. Texto del <h1 id="titulo">
console.log(document.getElementById("titulo").textContent);

// 2. Cantidad de elementos con clase "plato"
console.log(document.getElementsByClassName("plato").length);

// 3. Texto del primer elemento que coincida con ".plato"
console.log(document.querySelector(".plato").textContent);

// 4. Texto del segundo <li> (índice 1)
console.log(document.querySelectorAll("li")[1].textContent);

// 5. Etiqueta padre del elemento con id "precio"
console.log(document.getElementById("precio").parentElement.tagName);

// 6 y 7. Modificamos el <p> con innerHTML y revisamos p.textContent y #precio
const p = document.querySelector("p");
p.innerHTML = "Precio: <strong>₡5 000</strong>";

console.log(p.textContent);
console.log(document.getElementById("precio"));