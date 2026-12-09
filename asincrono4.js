async function obtenerContenido() {
    console.log("iniciando la obtencion de contenido...");
    
let datosGasolina = null;
try {
    const res = await fetch("https://api.datos.gob.mx/v1/precio.gasolina.publico");
    if (!res.ok) throw new Error(`HTTP: ${res.status}`);
    datosGasolina = await res.json();
} catch (error) {
    console.warn("Gasolina no disponible:", error.message);
}

console.log("Código Intermedio");

let datosDollar = null;
try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error(`HTTP: ${res.status}`);
    datosDollar = await res.json();
} catch (error) {
    console.warn("Dólar no disponible:", error.message);
}

console.log("Código Final");
console.log("Datos de Gasolina:", datosGasolina);
console.log("Datos del Dólar:", datosDollar);
}

obtenerContenido();
console.log("Código Final del Script");