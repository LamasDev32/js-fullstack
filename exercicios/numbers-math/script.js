const numero = Number(prompt("Digite um número: "));

const numTitle = document.getElementById('num-title');
const texto = document.getElementById('texto');

numTitle.innerHTML = numero;
texto.innerHTML = `
    <h1>Seu número é ${numero}</h1>
    <p>Raiz quadrada: ${Math.sqrt(numero)}</p>
    <p>${numero} é inteiro: ${Number.isInteger(numero)}</p>
    <p>É NaN: ${Number.isNaN(numero)}</p>
    <p>Arredondando para baixo: ${Math.floor(numero)}</p>
    <p>Arredondando para cima: ${Math.ceil(numero)}</p>
    <p>Com duas casas decimais: ${numero.toFixed(2)}</p>
`;