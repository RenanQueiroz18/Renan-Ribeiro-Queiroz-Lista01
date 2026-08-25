const vetor = [5, 25, 4, 13, 50]
let maior = vetor[0] 
let menor = vetor[0]

function MaiorMenor(){
    for(let i=1; i < vetor.length; i++){
        if(vetor[i] > maior) {
            maior = vetor[i]
        } 

        if(vetor[i] < menor){
            menor = vetor[i]
        }
    }

    console.log(maior)
    console.log(menor)
}

MaiorMenor()