//let a, b;

//a= 20;
//b= 30;

//console.log(a == b); // false
//console.log(a < b); // true
//console.log(a > b); // false

//let pais, edad;
//pais = prompt("¿De que pais eres?");
//edad = prompt("¿Que edad tienes?");

//if (pais == "Colombia" && edad >= 18) {
//    document.writeln("Eres ciudadano del pais de :", pais);
//}else {
//  document.writeln("No eres ciudadano de Colombia o no eres mayor de edad"  );
//}

// El operador || (0R) se usa para evaluar si al menos una de las condiciones es verdadera. Si algunas de las condiciones es verdadera, el resultado sera verdadero. Por ejemplo:

let day, month, year;
day = prompt("Ingrese el dia (1-31):");
month = prompt("Ingese el mes (1-12):");
year = prompt("Ingrese el año (por ejemplo, 2023):");

//Convertir los valores ingresados a numeros
day =parseInt(day);
month = parseInt(month);
year = parseInt(year);

// Validar si el dia, mes y año son validos
if (isNaN(day) || isNaN(month) || isNaN(year)) {
    document.writeln("Ingrese solo números")
}else if (month == 1 || month == 2 || month == 3){
    document.writeln("Pertenece al primer trimestre del año")
}else {
    document.writeln("No pertenece al primer trimestre del año")
}
if (day <= 31){
    document.writeln("su dia si concuerda")
}else{
    document.writeln("su dia no concuerda")
}
if (year <= 12){
    document.writeln("su año es correcto")
}else{
    document.writeln("su año no es correcto")
}