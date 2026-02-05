let texto:string = "Hola, Mundo"

let variable:number
variable = 3.14
// variable="Melisa" // Error de tipo

console.log(texto);

// Programar una funcion que reciba una operacion enum -- promedio Y desviacion tipica y una lista de numeros (rest parameter)
// La funcion debe devolver el resultado de la operacion 

enum operacion {
    media = "promedio",
    desviacion_tipica = "desviacion_tipica"
}

function calcular (op: operacion, ...numeros:number[]):number {
    let media:number 
    let suma:number
    suma = numeros.reduce((acum, actual) => acum + actual, 0);
    media = suma / numeros.length

    let desviacion:number
    desviacion = Math.sqrt(Math.pow(media, 2) / numeros.length)

    if (op === operacion.media) {
        console.log(`La media es: ${media}`);
        return media
    } else {
        console.log(`La desviacion tipica es: ${desviacion}`);
        return desviacion
    }
}

calcular(operacion.media, 3, 4, 5, 6, 7)
calcular(operacion.desviacion_tipica, 3, 4, 5, 6, 7)