const produto = [
    {nome: 'Notebook', preco: 3499.59, estoque: 8},
    {nome: 'Mouse',    preco: 80.9,    estoque: 25},
    {nome: 'Teclado',  preco: 150.5,   estoque: 0},
    {nome: 'Monitor',  preco: 1229.99, estoque: 5},
    {nome: 'Headset',  preco: 250,     estoque: 12}
];

for (let propriedade in produto) {
    console.log(produto[propriedade])
}