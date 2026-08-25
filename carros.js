const carros = [
    {marca: 'Fiat',   modelo: 'Uno',   ano: 2010},
    {marca: 'Nissan', modelo: 'Versa', ano: 2027},
    {marca: 'Jac',    modelo: 'J3',    ano: 2012},
    {marca: 'BMW',    modelo: 'M3',    ano: 2026},
    {marca: 'Audi',   modelo: 'R8',    ano: 2015}
];

function CarrosNovos(){
    for(let i=0; i < carros.length; i++){
        if(carros[i].ano > 2015){
            console.log(carros[i])
        }
    }
}

CarrosNovos()