const vetor = [5, 25, 7, 13, 50]
let soma = 0

function Media(){
    for(let i=0; i < vetor.length; i++){
        soma += vetor[i]
    }

    let media = soma / vetor.length

    return media
}

console.log(Media())