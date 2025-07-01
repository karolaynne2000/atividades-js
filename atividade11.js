let prompt = require('prompt-sync')();
let sexo = prompt("Digite o sexo (F ou M): ");

if (sexo === "F" || sexo === "f") {
    console.log("Sexo feminino");
} else if (sexo === "M" || sexo === "m") {
    console.log("Sexo masculino");
} else {
    console.log("Sexo inválido");
}
