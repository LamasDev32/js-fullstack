let nome = prompt('Informe seu nome: ');
let idade = Number(prompt('Informe sua idade: '));

if(idade >= 18) {
    confirm(`Olá, ${nome}! Você tem idade suficiente para acessar nosso site!`);
} else {
    confirm(`Olá, ${nome}! Você não tem idade suficiente para acessar nosso site!`);
}

