let n1 = 10;
let n2 = 5;
let n3 = 5;

const media = (n1 + n2 + n3) / 3;

if(media < 5) {
    console.log(`Aluno reprovado com média ${media}`);
} else if(media < 7) {
    console.log(`Aluno em recuperação com média ${media}`);
} else {
    console.log(`Aluno aprovado com média: ${media}`);
}

let nome = 'Felipe'
let hour = 10;
console.log(`Meu nome é "${nome}". Estou aprendendo JavaScript às ${hour} da manhã.`);/*  */