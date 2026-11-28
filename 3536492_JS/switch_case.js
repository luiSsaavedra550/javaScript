/* Condicional switch CASE

El SWITCH es una estructura de control usada para tomar decisiones basadas en el valor de una expresion.
Es util cuando se desea comparar un mismo valor con multiples casos disponibles y ejecutar un bloque de codigo segun el caso que coincida
*/

let valor;
valor = parseInt(prompt(`Ingrese valores numericos entre 1 y 3`));

switch (valor) {
    case 1:
        document.writeln(`Usted ingreso el numero: `, valor);
        break;
    case 2:
            document.writeln(`Usted ingreso el numero: `, valor);
        break;
    case 3:
        document.writeln(`Usted ingreso el numero: `, valor);
        break;

    default:
        document.writeln(`El numero esta fuera del rango o no es un numero valido`);
        break;
}
document.writeln(`<br>`)


let color;
color = prompt(`Ingrese uno de estos colores: Rojo, Verde o Azul`);
switch (color) {
    case `Rojo`:
        document.writeln(`Usted ingreso el color: `, color);
        break;
    case `Verde`:
            document.writeln(`Usted ingreso el color: `, color);
        break;
    case `Azul`:
        document.writeln(`Usted ingreso el color: `, color);
        break;

    default:
        document.writeln(`El color esta fuera del rango o no es un color valido`);
        break;
}