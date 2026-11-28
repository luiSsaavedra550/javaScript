/* (POO) Programacion orientada a objetos

La POO es un paradigma de progrmacion que organiza el software en clases y objetos para modelar conceptos del mundo real. Este enfoque promueve la reutilizacion del codigo, modularidad y mejor organizacion del software
*/

// Crear el objeto Automovil

document.writeln(`Creacion de Objeto AUTOMOVIL <br>`);

var Auto = {
    marca: `Mazda`,
    modelo: `Furai`,
    color: `Gris`,
    año: `2008`,
    combustible: `bioetanol E100`,
    tipo: `Superdeportivo concepual`,
    radio: `FM`
}

// Acceso a las propiedades: Se utiliza la notacion de punto (Auto.marca) para acceder a las propiedades del objeto.

document.writeln(`Marca: ${Auto.marca}`, `<br>`);
document.writeln(`Modelo: ${Auto.modelo}`, `<br>`);
document.writeln(`Color: ${Auto.color}`, `<br>`);
document.writeln(`Año: ${Auto.año}`, `<br>`);
document.writeln(`Combustible: ${Auto.combustible}`, `<br>`);
document.writeln(`Tipo: ${Auto.tipo}`, `<br>`);
document.writeln(`Radio: ${Auto.radio}`, `<br>`);

document.writeln(`<br>`);
document.writeln(`Clase vehiculo de Lamborghini`, `<br>`);

class Vehiculos {
    marca= `Lamborghini`
    modelo= `Egoista`;
    color= `Gris y Rojo`;
    año= `2013`;
    combustible= `Diesel`;
    tipo= `Superdeportivo Coceptual`;
    radio= `FM`;
    precio = `468.000.000.000`

    // Metodos
    // Representan acciones o comportamientos en este caso del vehiculo.
    acelerar(){
        return `El ${this.marca} acelera de 0 a 100 km/h en tan solo 3 segundos.`;
    }
    frenar(){
        return `El ${this.marca} ${this.modelo} puede frenar de 100 a 0 km/h en tan solo 2.3 segundos.`
    }
}

// Crear un objeto basado en la clase Vehiculos.
const lamborghini = new Vehiculos();
// Se declaro una constante, luego la palabra reservada NEW que significa que esta ceando una nueva instancia de tipo objeto y al colocar el nombre de la clase (vehhiculos), para este nuevo objeto tendra a disposicion los atributos y metodos de la clae previamente creada.

// Mostrar las propiedades y metodos del objeto Lambotghini
document.writeln(`Marca: ${lamborghini.marca} <br>`);
document.writeln(`Modelo: ${lamborghini.modelo} <br>`);
document.writeln(`Color: ${lamborghini.color} <br>`);
document.writeln(`Año: ${lamborghini.año} <br>`);
document.writeln(`Combustible: ${lamborghini.combustible} <br>`);
document.writeln(`Tipo: ${lamborghini.tipo} <br>`);
document.writeln(`Radio: ${lamborghini.radio} <br>`);


document.writeln(`<br>`);
document.writeln(`Clase Animales con objeto mantis`, `<br>`);

class animales{
    especie= `Mantis religiosa`;
    habitad= `Bosque`;
    color= `Verde`;
    tamaño= `8 CM`;
    sonido= `niguno`;

    vida(){
        return `El ${this.especie} Vive aproximadamente un año .`;
    }
    curiosidad(){
        return `El ${this.especie} Se llama religiosa porque sus patas delanteras parecen estar en posicion de oracion.`
    }
}
const mantis = new animales();

document.writeln(`Especie : ${mantis.especie} <br>`);
document.writeln(`Habitad: ${mantis.habitad} <br>`);
document.writeln(`Color: ${mantis.color} <br>`);
document.writeln(`Tamaño: ${mantis.tamaño} <br>`);
document.writeln(`Sonido: ${mantis.sonido} <br>`);

document.writeln(`<h2>${mantis.especie} <h2>`);
document.writeln(`Habitad: ${mantis.habitad}<br>`);
document.writeln(`Tamaño: ${mantis.tamaño}<br>`);
document.writeln(mantis.vida(), `<br>`);
document.writeln(`<br>----------------------- <br>`); 


/* Herencia subclases y metodos */
class Deportista{
    constructor(nombre, apellido){
        this.nombre = nombre;
        this.apellido = apellido;
    }
}

class Futbolista extends Deportista{
    constructor(nombre, apellido, goles){
        super(nombre, apellido);
        this._goles = goles;
    }

    get goles(){
        return this._goles;
    }
    set goles(newGoals){
        this._goles = newGoals;
    }

}

let futbolista2 = new Futbolista(`Khvicha`, `Kvaratskhelia`, `67`);
document.writeln(`nombre : ${futbolista2.nombre} <br>`);
document.writeln(`apellido: ${futbolista2.apellido} <br>`);
document.writeln(`goles: ${futbolista2.goles} <br>`);