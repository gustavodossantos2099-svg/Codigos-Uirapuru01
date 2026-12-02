const destinosPorMarca = {
  nike: {
    "camiseta de compresão masculina": "../../Produtos%20Nike/Camisa%20de%20Compressão%20Nike/index.html",
    "blusa térmica masculina": "../../Produtos%20Nike/Blusa%20Termica%20Nike/index.html",
    "calça esportiva masculina": "../../Produtos%20Nike/Calça%20esportiva%20masculina%20Nike/index.html",
    "bermuda masculina": "../../Produtos%20Nike/Bermuda%20Nike/index.html",
    "camiseta compresão feminina": "../../Produtos%20Nike/Camisa%20de%20Compressão%20Nike%20feminina/index.html"
  },
  adidas: {
    "camiseta de compresão masculina": "../../Produtos%20Adidas/Camisa%20de%20Compressão%20Masculina%20(%20Produto%20Adidas)/index.html",
    "blusa térmica masculina": "../../Produtos%20Adidas/Blusa%20Térmica%20(%20Produto%20Adidas)/index.html",
    "calça esportiva masculina": "../../Produtos%20Adidas/Calça%20Esportiva%20(%20Produto%20Adidas)/index.html",
    "bermuda masculina": "../../Produtos%20Adidas/Bermuda%20(%20Produto%20Adidas)/index.html",
    "camiseta compresão feminina": "../../Produtos%20Adidas/camisa%20compressão%20feminina%20(%20Produto%20Adidas)/index.html"
  },
  puma: {
    "camiseta de compresão masculina": "../../Produtos%20Puma/Camisa%20de%20Compressão%20Puma/index.html",
    "blusa térmica masculina": "../../Produtos%20Puma/Blusa%20Termica%20Puma/index.html",
    "calça esportiva masculina": "../../Produtos%20Puma/Calça%20Esportiva%20puma/index.html",
    "bermuda masculina": "../../Produtos%20Puma/Bermuda%20Masculina%20Puma/index.html",
    "camiseta compresão feminina": "../../Produtos%20Puma/Camisa%20Compressão%20Feminina%20Puma/index.html"
  },
  umbro: {
    "camiseta de compresão masculina": "../../Produtos%20Umbro/Camiseta%20de%20compressão%20Umbro/index.html",
    "blusa térmica masculina": "../../Produtos%20Umbro/Blusa%20Termica%20umbro/index.html",
    "calça esportiva masculina": "../../Produtos%20Umbro/Calça%20Esportiva%20Umbro/index.html",
    "bermuda masculina": "../../Produtos%20Umbro/Bermuda%20Umbro/index.html",
    "camiseta compresão feminina": "../../Produtos%20Umbro/Camisa%20compressão%20feminina%20Umbro/index.html"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const marca = document.body.dataset.marca;
  const destinos = destinosPorMarca[marca];

  if (!destinos) {
    throw new Error(`Não há destinos de produto configurados para "${marca}".`);
  }

  document.querySelectorAll(".lista-produtos .produto").forEach(produto => {
    produto.querySelector("button").addEventListener("click", () => {
      const nome = produto.querySelector("h3").textContent.trim().toLowerCase();
      if (destinos[nome]) {
        window.location.href = destinos[nome];
      }
    });
  });
});
