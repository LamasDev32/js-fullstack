document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formulario');
    const resultDiv = document.getElementById('result');

    const pessoas = [];

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const pessoa = {
            nome: document.getElementById('nome').value,
            sobrenome: document.getElementById('sobrenome').value,
            peso: parseFloat(document.getElementById('peso').value),
            altura: parseFloat(document.getElementById('altura').value)
        };

        pessoas.push(pessoa);

        console.log(pessoas);

        if (isNaN(pessoa.peso) || isNaN(pessoa.altura) || pessoa.peso <= 0 || pessoa.altura <= 0) {
            resultDiv.textContent = 'Por favor, insira valores válidos para peso e altura.';
            return;
        }

        const imc = pessoa.peso / (pessoa.altura * pessoa.altura);

        if (imc < 18.5) {
            resultDiv.textContent = `Olá, ${pessoa.nome} ${pessoa.sobrenome}! Seu IMC é: ${imc.toFixed(2)} (Abaixo do peso)`;
        } else if (imc >= 18.5 && imc < 24.9) {
            resultDiv.textContent = `Olá, ${pessoa.nome} ${pessoa.sobrenome}! Seu IMC é: ${imc.toFixed(2)} (Peso normal)`;
        } else if (imc >= 25 && imc < 29.9) {
            resultDiv.textContent = `Olá, ${pessoa.nome} ${pessoa.sobrenome}! Seu IMC é: ${imc.toFixed(2)} (Sobrepeso)`;
        } else if (imc >= 30 && imc < 34.9) {
            resultDiv.textContent = `Olá, ${pessoa.nome} ${pessoa.sobrenome}! Seu IMC é: ${imc.toFixed(2)} (Obesidade grau I)`;
        } else if (imc >= 35 && imc < 39.9) {
            resultDiv.textContent = `Olá, ${pessoa.nome} ${pessoa.sobrenome}! Seu IMC é: ${imc.toFixed(2)} (Obesidade grau II)`;
        } else {
            resultDiv.textContent = `Olá, ${pessoa.nome} ${pessoa.sobrenome}! Seu IMC é: ${imc.toFixed(2)} (Obesidade grau III)`;
        }
    });
});