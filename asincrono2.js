// Función "avanzarFila" que simula el avance de una fila de espera.
function avanzarFila(callback0){

    // "setTimeout" simula un retraso de 3 segundos antes de ejecutar la función de callback.
    setTimeout(function(){
        console.log("Tu turno ha llegado"); // Imprime el mensaje al usuario.
        callback0(); // Se ejecuta la función de callback proporcionada después del retraso.
    }, 3000); // Tiempo de espera de 3 segundos (3000 milisegundos).
}

// Función "llamada"

function llamada(){
    console.log("Reclama tu pedido");
}

console.log("Toma tu turno");

avanzarFila(llamada); // Llama a la función "avanzarFila" pasando "llamada" como callback

console.log("Compraste un café"); // Imprime un mensaje indicando que se ha comprado un café.