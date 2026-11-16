const inputprimero= document.getElementById("primervalor")
const inputsegundo= document.getElementById("segundovalor")
const inputtercer= document.getElementById("tercervalor")
const inputcuarto= document.getElementById("cuartovalor")
const cajaderesultados= document.getElementById("resultado")

function calcular() {
    if (inputprimero.value=== "" || inputsegundo.value===""|| inputtercer.value=== ""|| inputcuarto.value=== ""){
        cajaderesultados.textcontent = "escribe los 4 valores";
        return;

    }

    const primervalor = Number(inputprimero.value);
    const segundovalor = Number(inputsegundo.value);
    const tercervalor = Number(inputtercer.value);
    const cuartovalor = Number(inputcuarto.value);

    const sumavalores = primervalor + segundovalor + tercervalor + cuartovalor;

    const resultadoresta = sumavalores - cuartovalor;

    cajaderesultados.innerHTML =
    "suma los 4 valores: <b>" + sumavalores + "</b><br>" +
    "suma menos el cuarto valor: <b>" + resultadoresta + "</b>";

}

inputprimero.addEventListener("input", calcular)
inputsegundo.addEventListener("input", calcular)
inputtercer.addEventListener("input", calcular)
inputcuarto.addEventListener("input", calcular)