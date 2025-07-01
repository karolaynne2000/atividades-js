let prompt = require('prompt-sync')();
let num1 = parseFloat(prompt("Digite o primeiro número: "));
let num2 = parseFloat(prompt("Digite o segundo número: "));
let codigo = parseInt(prompt("Digite o código (1 - soma, 2 - multiplicação, 3 - divisão): "));

if (codigo === 1) {
    console.log("Resultado da soma: " + (num1 + num2));
} else if (codigo === 2) {
    console.log("Resultado da multiplicação: " + (num1 * num2));
} else if (codigo === 3) {
    if (num2 !== 0) {
        console.log("Resultado da divisão: " + (num1 / num2));
    } else {
        console.log("Não é possível dividir por zero.");
    }
} else {
    console.log("Código inválido.");
}
