var texto = "Hola, TypeScript";
var variable;
variable = 3.14;
// variable="Melisa" // Error de tipo
console.log(texto);
// Programar una funcion que reciba una operacion enum -- promedio Y desviacion tipica y una lista de numeros (rest parameter)
// La funcion debe devolver el resultado de la operacion 
var operacion;
(function (operacion) {
    operacion["media"] = "promedio";
    operacion["desviacion_tipica"] = "desviacion_tipica";
})(operacion || (operacion = {}));
function calcular(op) {
    var numeros = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        numeros[_i - 1] = arguments[_i];
    }
    var media;
    var suma;
    suma = numeros.reduce(function (acum, actual) { return acum + actual; }, 0);
    media = suma / numeros.length;
    var desviacion;
    desviacion = Math.sqrt(Math.pow(media, 2) / numeros.length);
    if (op === operacion.media) {
        console.log("La media es: ".concat(media));
        return media;
    }
    else {
        console.log("La desviacion tipica es: ".concat(desviacion));
        return desviacion;
    }
}
calcular(operacion.media, 3, 4, 5, 6, 7);
calcular(operacion.desviacion_tipica, 3, 4, 5, 6, 7);
