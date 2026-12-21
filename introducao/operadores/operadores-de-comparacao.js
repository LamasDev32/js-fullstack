/* 

Operadores de Comparação

- Operadores de comparação são símbolos que comparam valores e retornam um valor booleano (verdadeiro ou falso).

*/

let igual = 10 == "10"; // Igualdade (true)
let estritamenteIgual = 10 === "10"; // Estritamente igual (false)
let diferente = 10 != "10"; // Diferente (false)
let estritamenteDiferente = 10 !== "10"; // Estritamente diferente (true)
let maiorQue = 10 > 5; // Maior que (true)
let menorQue = 10 < 5; // Menor que (false)
let maiorOuIgual = 10 >= 10; // Maior ou igual (true)
let menorOuIgual = 10 <= 5; // Menor ou igual (false)

console.log("Igual:", igual);
console.log("Estritamente igual:", estritamenteIgual);
console.log("Diferente:", diferente);
console.log("Estritamente diferente:", estritamenteDiferente);
console.log("Maior que:", maiorQue);
console.log("Menor que:", menorQue);
console.log("Maior ou igual:", maiorOuIgual);
console.log("Menor ou igual:", menorOuIgual);