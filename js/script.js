const formIngressos = document.getElementById("form-ingressos");
const nomeInput = document.getElementById("nome-torcedor");
const setorSelect = document.getElementById("setor-ingresso");
const qtdInput = document.getElementById("qtd-ingressos");
const resultadoCompra = document.getElementById("resultado-compra");

function formatarReal(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

if (formIngressos) {
  formIngressos.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = nomeInput.value.trim();
    const valorUnitario = Number(setorSelect.value);
    const nomeSetor = setorSelect.options[setorSelect.selectedIndex].text;
    const quantidade = Number(qtdInput.value);

    if (!nome) {
      resultadoCompra.style.display = "block";
      resultadoCompra.textContent = "Por favor, informe o nome do torcedor(a).";
      nomeInput.focus();
      return;
    }

    if (Number.isNaN(quantidade) || quantidade < 1 || quantidade > 10) {
      resultadoCompra.style.display = "block";
      resultadoCompra.textContent = "Escolha uma quantidade de ingressos entre 1 e 10.";
      qtdInput.focus();
      return;
    }

    const total = valorUnitario * quantidade;

    resultadoCompra.style.display = "block";
    resultadoCompra.innerHTML =
      "<strong>Reserva confirmada!</strong><br>" +
      "Torcedor(a): " + nome + "<br>" +
      "Setor: " + nomeSetor + "<br>" +
      "Quantidade: " + quantidade + "<br>" +
      "<strong>Total: " + formatarReal(total) + "</strong>";
  });
}