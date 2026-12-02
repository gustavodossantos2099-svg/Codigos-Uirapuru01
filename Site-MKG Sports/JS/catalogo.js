const destinosProdutos = {
  "bermuda": "../../Produtos%20(Destaques%20da%20Loja)/Shorts%20Nike%20(Destaques%20da%20Loja)/index.html",
  "blusa térmica": "../../Produtos%20(Destaques%20da%20Loja)/Blusa%20Témica%20Nike%20(Destaques%20da%20Loja)/index.html",
  "bola de futebol": "../../Produtos%20(Destaques%20da%20Loja)/Bola%20de%20Futebol%20(Destaques%20da%20Loja)/index.html",
  "bola de volêi": "../../Produtos%20(Destaques%20da%20Loja)/Bola%20de%20Volei%20(Destaques%20da%20Loja)/index.html",
  "chuteira": "../../Produtos%20(Destaques%20da%20Loja)/Chuteira%20(Destaques%20da%20Loja)/index.html",
  "tenis de corrida": "../../Produtos%20(Destaques%20da%20Loja)/Tenis%20de%20Corrida%20(Destaques%20da%20Loja)/index.html",
  "faixa": "../../Produtos%20(Destaques%20da%20Loja)/Faixa%20(Destaques%20da%20Loja)/index.html",
  "camiseta": "../../Produtos%20(Destaques%20da%20Loja)/Camiseta%20Nike%20(Destaques%20da%20Loja)/index.html",
  "calça": "../../Produtos%20(Destaques%20da%20Loja)/Calça%20Nike%20(Destaques%20da%20Loja)/index.html",
  "corta vento": "../../Produtos%20(Destaques%20da%20Loja)/corta%20vento%20ny%20(Destaques%20da%20Loja)/index.html",
  "meia": "../../Produtos%20(Destaques%20da%20Loja)/Meia%20(Destaques%20da%20Loja)/index.html",
  "calça legging": "../../Produtos%20(Destaques%20da%20Loja)/Calça%20Leggin%20(Destaques%20da%20Loja)/index.html"
};

document.addEventListener("DOMContentLoaded", () => {
  const pesquisa = document.querySelector(".area-pesquisa");
  const produtos = [...document.querySelectorAll(".lista-produtos .produto")];

  function filtrarProdutos(termo) {
    produtos.forEach(produto => {
      produto.hidden = termo !== "" &&
        !produto.querySelector("h3").textContent.toLowerCase().includes(termo);
    });
  }

  const buscaInicial = new URLSearchParams(window.location.search).get("busca") || "";
  pesquisa.querySelector("input").value = buscaInicial;
  filtrarProdutos(buscaInicial.toLowerCase());

  pesquisa.addEventListener("submit", event => {
    event.preventDefault();
    filtrarProdutos(pesquisa.querySelector("input").value.trim().toLowerCase());
  });

  produtos.forEach(produto => {
    produto.querySelector("button").addEventListener("click", () => {
      const nome = produto.querySelector("h3").textContent.trim().toLowerCase();
      if (destinosProdutos[nome]) {
        window.location.href = destinosProdutos[nome];
      }
    });
  });
});
