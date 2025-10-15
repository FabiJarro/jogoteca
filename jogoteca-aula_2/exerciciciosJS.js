//Um sistema de uma editora de livros precisa exibir uma "Ficha Técnica" na página de detalhes deum produto.
//Essa ficha deve ser gerada automaticamente, listando todas as informações disponíveis sobre o livro.

//Crie um programa que recebe um objeto contendo os detalhes de um livro (como título, autor,ano, etc.). 
//O programa deve ser capaz de ler todas as propriedades deste objeto e exibi-las deforma formatada no console, no padrão "propriedade: valor",
//sem saber previamente quais são os nomes das propriedades.

const componentes = [
    { nome: "ferramenta2", categoria: "elétrico", quantidade: 5, numeroSerie: "4321" },
];

for (let componente of componentes) {
    for (let propriedade in componente) {
        console.log(propriedade + ": " + componente[propriedade]);
    }

    if (componente.quantidade < 5) {
        console.log("\nestoque baixo de " + componente.nome ,"!");
    }
}

console.log("\nNúmeros de série:");
componentes.forEach(function (c) {
    console.log(c.numeroSerie);
});
