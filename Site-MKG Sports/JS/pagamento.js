document.addEventListener("DOMContentLoaded", () => {
  const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
  const resumo = document.querySelector("#resumo-pagamento");
  const finalizar = document.querySelector("#finalizar");
  const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  let subtotal = 0;

  carrinho.forEach(item => {
    subtotal += item.preco * item.quantidade;
    const linha = document.createElement("p");
    const variacao = [item.cor, item.tamanho].filter(Boolean).join(" · ");
    linha.textContent = `${item.nome}${variacao ? ` — ${variacao}` : ""} — Qtd: ${item.quantidade}`;
    resumo.append(linha);
  });

  const total = document.createElement("div");
  total.className = "linha total";
  resumo.append(total);

  function atualizarTotal() {
    const pix = document.querySelector('input[name="pagamento"]:checked').value === "pix";
    const valor = pix ? subtotal * 0.95 : subtotal;
    total.replaceChildren();

    const rotulo = document.createElement("span");
    const valorFinal = document.createElement("span");
    rotulo.textContent = "Total";
    valorFinal.textContent = `${moeda.format(valor)}${pix ? " no Pix" : ""}`;
    total.append(rotulo, valorFinal);
  }

  document.querySelector("#pagamento").addEventListener("change", atualizarTotal);
  finalizar.hidden = carrinho.length === 0;
  atualizarTotal();
});
