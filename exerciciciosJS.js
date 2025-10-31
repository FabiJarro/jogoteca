

// // function calcularAreaRetangulo(largura, altura){
// //     return largura*altura;
// // }

// const calcularAreaRetangulo= (largura, altura) =>largura*altura
// console.log(calcularAreaRetangulo(10,10))

// const mediaFinal=calcularMedia(8,7,9);
// console.log("A média ´final é:", mediaFinal)

// const mediaFinal= (nota1, nota2, nota3)=> (nota1+ nota2+ nota3)/3
// console.log("A média ´final é:", mediaFinal(10,7,9))


const listaDeAlunos=[
    {nome: 'Ana', nota: 8},
    {nome: 'Bruno', nota: 5},
    {nome: 'Carlos', nota: 9},
    {nome: 'Daniela', nota: 4},
    {nome: 'Everton', nota: 7},

]

const filtrarAlunos= (listaDeAlunos, criterio)=>{
    return listaDeAlunos.filter(criterio)
}

const alunosAprovados=(aluno)=>aluno.nota>=7
const alunosReprovados=(aluno)=>aluno.nota<7

console.log("alunos aprovados:", filtrarAlunos(listaDeAlunos, alunosAprovados))
console.log("alunos reprovados:", filtrarAlunos(listaDeAlunos, alunosReprovados))

// //Funções de Callback
// const somar = (a, b) => a + b;
// const subtrair = (a, b) => a - b;

// function calculadora(num1, num2, operacao){
//     return operacao(num1, num2)
// }

// console.log(calculadora(10, 8, somar));      
// console.log(calculadora(10, 8, subtrair));   
