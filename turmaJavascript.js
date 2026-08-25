const turma = [
    {nomeProfessor: 'Murilo', 
        alunos: [ 
            {nome: 'Lucas', nota: 8},
            {nome: 'Renan', nota: 10},
            {nome: 'Maria', nota: 5.5}
        ]
    },

    {nomeProfessor: 'Thiago',
        alunos: [
            {nome: 'Marina',  nota: 7},
            {nome: 'Leticia', nota: 6.5},
            {nome: 'João',    nota: 8.5}
        ]
    }
]


function Ordenar(){
    for(let i=0; i < turma.length; i++){
        let ordenar = turma[i].alunos.sort((a, b) => a.nota - b.nota)
        console.log(ordenar)
    }
}

function Aprovacao(){
    for(let i=0; i < turma.length; i++){

        for(let x=0; x < turma[i].alunos.length; x++){
            if(turma[i].alunos[x].nota >= 7){
                console.log(`Parabéns ${turma[i].alunos[x].nome}, você foi APROVADO com a nota ${turma[i].alunos[x].nota}!\n`)
            } else {
                console.log(`Não foi dessa vez ${turma[i].alunos[x].nome}, você REPROVOU com a nota ${turma[i].alunos[x].nota}!\n`)
            }
        }
    }
}

console.log("ALUNOS ORDENADOS CRESCENTE DE NOTA POR TURMA\n")
Ordenar()
console.log("\n\n")

console.log("APROVAÇÃO OU REPROVAÇÃO DOS ALUNOS\n")
Aprovacao()