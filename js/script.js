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

function mostrarMensagem(texto, tipo) {
  resultadoCompra.style.display = "block";
  resultadoCompra.innerHTML = texto;

  if (tipo === "erro") {
    resultadoCompra.style.backgroundColor = "#fef2f2";
    resultadoCompra.style.borderColor = "#dc2626";
    resultadoCompra.style.color = "#991b1b";
  } else {
    resultadoCompra.style.backgroundColor = "";
    resultadoCompra.style.borderColor = "";
    resultadoCompra.style.color = "";
  }
}

if (formIngressos) {
  formIngressos.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = nomeInput.value.trim();
    const valorUnitario = Number(setorSelect.value);
    const nomeSetor = setorSelect.options[setorSelect.selectedIndex].text;
    const quantidade = Number(qtdInput.value);

    if (!nome) {
      mostrarMensagem("<strong>Erro:</strong> preencha o nome do torcedor(a).", "erro");
      nomeInput.focus();
      return;
    }

    if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 10) {
      mostrarMensagem("<strong>Erro:</strong> a quantidade de ingressos deve ser entre 1 e 10.", "erro");
      qtdInput.focus();
      return;
    }

    const total = valorUnitario * quantidade;

    mostrarMensagem(
      "<strong>Reserva confirmada!</strong><br>" +
      "Torcedor(a): " + nome + "<br>" +
      "Setor: " + nomeSetor + "<br>" +
      "Quantidade: " + quantidade + "<br>" +
      "<strong>Total: " + formatarReal(total) + "</strong>",
      "sucesso"
    );
  });
}