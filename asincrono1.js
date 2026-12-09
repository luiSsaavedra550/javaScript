// Ejemplo de Sincronía
console.log("Inicio del código sincrónico");

for (let f=0; f<10; f++) {
    console.log(f);
}
console.log("Fin del código sincrónico");

// Ejemplo de Asincronía
console.log("Inicio del código asincrónico");

setTimeout(function() {
    for (let f=0; f<10; f++) {
        console.log(f);
    }
}, 3000);
console.log("Fin del código asincrónico");