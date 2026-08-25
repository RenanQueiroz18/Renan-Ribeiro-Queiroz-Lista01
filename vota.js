let nome = "Renan"
let idade = "22"

function vota(){
    if(idade >= 18){
        console.log(`${nome} pode votar!`)
    } else {
        console.log(`${nome} tem ${idade} anos e não pode votar!`)
    }
}

vota()