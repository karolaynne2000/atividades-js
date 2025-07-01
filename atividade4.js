let prompt = require('prompt-sync')();
let n1 = parseFloat(prompt("Digite o 1º número: "));
let n2 = parseFloat(prompt("Digite o 2º número: "));
let n3 = parseFloat(prompt("Digite o 3º número: "));
let media = (n1 + n2 + n3) / 3;

console.log("A média é: " + media);
