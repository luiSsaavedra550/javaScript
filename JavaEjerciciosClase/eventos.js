/** Eventos
Los eventos mas comunes son click, mouseover, mouseout, keydown, keyup, change, submit, load, unload, focus, blur, etc.
Los eventos son acciones que ocurren en el navegador, como hacer clic en un boton, mover el mouse sobre un elemento, preionar una tecla, cambiar el valor de un campo de formulario, enviar un formulario, cargar una pagina, etc.
*/

// Agregar un evento escuchar al presionar el boton con id boton1
let boton = document.getElementById("boton1");
boton.addEventListener("click", function() {
    alert("¡Haz hecho click en el boton!");
});

// Agregar un evento escuchar al presionar el boton con su id boton2
let botonAzul = document.getElementById("boton2");
function mostrarMensaje () {
    alert("¡Haz presionado el boton Azul!");
}
botonAzul.addEventListener("click", mostrarMensaje);

// Agregar un nuevo escuchar al pasar el mouse sobre el titulo con id titulo
let pasarEncima = document.getElementById("titulo");
function mostrarEncima() {
    alert("¡Haz pasado el mouse sobre el titulo!");
}
pasarEncima.addEventListener("mouseover", mostrarEncima);