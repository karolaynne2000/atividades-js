let prompt = require('prompt-sync')();
let nome = prompt("Nome do aluno: ");
let nota1 = parseFloat(prompt("Digite a primeira nota: "));
let nota2 = parseFloat(prompt("Digite a segunda nota: "));
let nota3 = parseFloat(prompt("Digite a terceira nota: "));
let media = (nota1 + nota2 + nota3) / 3;

console.log("Aluno: " + nome);
console.log("Média: " + media);

if (media >= 8) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}
