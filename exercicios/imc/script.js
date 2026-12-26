document.addEventListener("DOMContentLoaded", (e) => {
  const form = document.querySelector("#formulario");
  const result = document.querySelector("#result");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = form.querySelector("#nome").value;
    const sobreNome = form.querySelector("#sobrenome").value;
    const peso = form.querySelector("#peso").value;
    const altura = form.querySelector("#altura").value;

    const imc = (peso / (altura * altura)).toFixed(2);

    if (imc < 18.5) {
      result.innerHTML = `${nome} ${sobreNome}, seu IMC é ${imc} e você está abaixo do peso.`;
    } else if (imc >= 18.5 && imc < 24.9) {
      result.innerHTML = `${nome} ${sobreNome}, seu IMC é ${imc} e você está com o peso normal.`;
    } else if (imc >= 25 && imc < 29.9) {
      result.innerHTML = `${nome} ${sobreNome}, seu IMC é ${imc} e você está com sobrepeso.`;
    } else if (imc >= 30 && imc < 34.9) {
      result.innerHTML = `${nome} ${sobreNome}, seu IMC é ${imc} e você está com obesidade grau 1.`;
    } else if (imc >= 35 && imc < 39.9) {
      result.innerHTML = `${nome} ${sobreNome}, seu IMC é ${imc} e você está com obesidade grau 2.`;
    } else {
      result.innerHTML = `${nome} ${sobreNome}, seu IMC é ${imc} e você está com obesidade grau 3.`;
    }
  });
});
