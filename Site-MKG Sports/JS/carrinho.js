const cupons = {
  MKG10: 0.10,
  MKG20: 0.20
};

const lista = document.querySelector("#itens-carrinho");
const modelo = document.querySelector("#modelo-produto");
const resumoItens = document.querySelector("#resumo-itens");
const resumoSubtotal = document.querySelector("#resumo-subtotal");
const resumoDescontoPix = document.querySelector("#resumo-desconto-pix");
const resumoDescontoCupom = document.querySelector("#resumo-desconto-cupom");
const resumoDescontoTotal = document.querySelector("#resumo-desconto-total");
const resumoTotal = document.querySelector("#preco");
const continuar = document.querySelector(".continuar");
const campoCupom = document.querySelector("#cupom");
const botaoCupom = document.querySelector("#adicionar");
const mensagem = document.createElement("p");
const carrinho = JSON.parse(localStorage.getItem("carrinho") ?? "[]");

const moeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

mensagem.className = "mensagem-cupom";
campoCupom.parentElement.after(mensagem);

window.obterDescontoCupom = function () {
  const codigo = localStorage.getItem("cupomAplicado");
  return cupons[codigo] || 0;
};

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function mostrarCarrinho() {
  lista.replaceChildren();
  resumoItens.replaceChildren();

  let subtotalCentavos = 0;

  carrinho.forEach((item, indice) => {
    const cartao = modelo.content.cloneNode(true);
    const valorCentavos = Math.round(item.preco * 100) * item.quantidade;
    subtotalCentavos += valorCentavos;

    cartao.querySelector("[data-nome]").textContent = item.nome;
    cartao.querySelector("[data-quantidade]").textContent = item.quantidade;
    cartao.querySelector("[data-subtotal]").textContent =
      moeda.format(valorCentavos / 100);

    const presente = cartao.querySelector("[data-presente]");
    presente.checked = Boolean(item.presente);

    presente.addEventListener("change", () => {
      item.presente = presente.checked;
      salvarCarrinho();
    });

    cartao.querySelector("[data-adicionar]").addEventListener("click", () => {
      item.quantidade += 1;
      salvarCarrinho();
      mostrarCarrinho();
    });

    cartao.querySelector("[data-remover]").addEventListener("click", () => {
      if (item.quantidade > 1) {
        item.quantidade -= 1;
      } else {
        carrinho.splice(indice, 1);
      }
      salvarCarrinho();
      mostrarCarrinho();
    });

    lista.append(cartao);

    const linha = document.createElement("p");
    linha.textContent = `${item.nome} — Qtd: ${item.quantidade}`;
    resumoItens.append(linha);
  });

  const descontoPixCentavos = Math.round(subtotalCentavos * 0.05);
  const descontoCupomCentavos = Math.round(
    subtotalCentavos * window.obterDescontoCupom()
  );
  const descontoTotalCentavos = descontoPixCentavos + descontoCupomCentavos;
  const totalCentavos = subtotalCentavos - descontoTotalCentavos;

  resumoSubtotal.textContent = moeda.format(subtotalCentavos / 100);
  resumoDescontoPix.textContent = moeda.format(-descontoPixCentavos / 100);
  resumoDescontoCupom.textContent = moeda.format(-descontoCupomCentavos / 100);
  resumoDescontoTotal.textContent = moeda.format(-descontoTotalCentavos / 100);
  resumoTotal.textContent = `${moeda.format(totalCentavos / 100)} no Pix`;

  continuar.hidden = carrinho.length === 0;

  if (carrinho.length === 0) {
    lista.textContent = "Seu carrinho está vazio.";
  }
}

botaoCupom.addEventListener("click", function () {
  const codigo = campoCupom.value.trim().toUpperCase();
  const desconto = cupons[codigo] || 0;

  if (desconto > 0) {
    localStorage.setItem("cupomAplicado", codigo);
    mensagem.textContent = "Cupom aplicado: " + desconto * 100 + "% de desconto!";
    mensagem.className = "mensagem-cupom sucesso";
  } else {
    localStorage.removeItem("cupomAplicado");
    mensagem.textContent = "Cupom inválido.";
    mensagem.className = "mensagem-cupom erro";
  }

  window.dispatchEvent(new Event("cupom-atualizado"));
});

window.addEventListener("cupom-atualizado", mostrarCarrinho);
mostrarCarrinho();
