let prompt = require('prompt-sync')();
let preco = parseFloat(prompt("Digite o preço à vista do produto: "));
let parcelas = parseInt(prompt("Digite a quantidade de parcelas (1, 3 ou 5): "));
let total = preco;

if (parcelas === 3) {
    total = preco * 1.10;
} else if (parcelas === 5) {
    total = preco * 1.20;
}

let valorParcela = total / parcelas;
console.log("Total a pagar: R$ " + total);
console.log("Valor de cada parcela: R$ " + valorParcela);
