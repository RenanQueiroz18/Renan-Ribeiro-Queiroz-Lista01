const vetor = [15, 9, 8]

function crescente(){
    let ordenar = vetor.sort((a, b) => a - b)

    return ordenar
}

console.log(crescente())