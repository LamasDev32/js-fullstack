/* 

Luiz Otavio Miranda tem 30 anos, pesa 84 Kg te 1.8 de altura e seu IMC é de 25.93

*/

const nome = "Luiz Otavio";
const sobrenome = "Miranda";
const idade = 30;
const peso = 84;
const altura = 1.80;

let imc = peso / (altura * altura);

console.log(`${nome} ${sobrenome} tem ${idade} anos, pesa ${peso} Kg tem ${altura} de altura e seu IMC é de ${imc.toFixed(2)}`);
