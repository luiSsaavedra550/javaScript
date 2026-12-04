/* 
Target Prevent Default

event.Target
event.currentTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarMensaje(event) {
    alert(event.target);
    //event.target: es el elemento que disparo el evento, en ese caso el boton.
}
boton.addEventListener("Click", mostrarMensaje);
// El mensaje de alerta mostrara el elemento que disparo el evento, en este caso el boton.
// El mensaje mostrara algo como: [object HTMLButtonElement]

let div = document.getElementById("divBtn2");
function readMessage(e) { // Recibe el evento como parametro
    alert(e.currentTarget); // Utiliza el parametro del evento para acceder a currentTarget
    // event.currentTarget: Es el elemento al que le asigno el evento, en este caso div
}
div.addEventListener("Click", readMessage);
// El mensaje de alerta mostrara el elemento al que se le asigno, en este caso div
// El mensaje mostrara algo como: [object HTMLDivElement].

let enlace = document.getElementById("link");
function blockLink(event) {
    event.preventDefault()
// Evita que se ejecute la accion predeterminada del enlace, que es redirigir a Google
    alert("El enlace ha sido bloqueado. No se redigira a Google");
}
enlace.addEventListener("click", blockLink);
// Al dar click al enlace, se mostrara un mensaje de alerta indicando que el enlace ha sido bloqueado y no se redigira a Google