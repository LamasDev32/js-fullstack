function criarPessoa(nome, idade, profissao) {
    return {
        nome: nome,
        idade: idade,
        profissao: profissao,

        solicitar() {
            this.nome = prompt("Digite o nome:");
            this.idade = Number(prompt("Digite a idade:"));
            this.profissao = prompt("Digite a profissão:");
        },

        falar() {
            alert(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e sou ${this.profissao}.`);
        },

        incrementarIdade() {
            this.idade++;
        }
    };
};

const pessoa1 = criarPessoa();
pessoa1.solicitar();
pessoa1.falar();
pessoa1.incrementarIdade();

const pessoa2 = criarPessoa();
pessoa2.solicitar();
pessoa2.falar();
pessoa2.incrementarIdade();

