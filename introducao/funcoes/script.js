function saudacao(nome, mensagem) {
    nome = prompt('Digite seu nome: ');
    mensagem = alert(`Seja bem-vindo ${nome}`);
    return mensagem;
}

saudacao();