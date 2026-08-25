let peso = 83.6
let altura = 1.89

function Calcular_IMC(){
    let imc = peso / Math.pow(altura, 2)

    if(imc>=18.5 && imc<=24.9){
        console.log(`Seu IMC: ${imc.toFixed(2)} está no ideal!`)
    } else {
        console.log(`Seu IMC: ${imc.toFixed(2)} está fora do ideal, vamos se cuidar!`)
    }
}

Calcular_IMC()