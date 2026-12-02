document.addEventListener("DOMContentLoaded", () => {
  const data = typeof productData === "undefined" ? null : productData;
  const root = document.querySelector("#produto-detalhe");

  if (!data || !root) {
    throw new Error("Não foi possível carregar os dados do produto.");
  }

  root.innerHTML = `
    <header class="topo">
      <a href="../../Site-MKG%20Sports/Html/sitePW.html" aria-label="MKG Sports - início">
        <img src="../../Site-MKG%20Sports/img/Logo%20esportivo%20MKG%20com%20swooshes%20roxos.png"
          alt="MKG Sports" class="imglogo">
      </a>
      <form class="area-pesquisa" id="pesquisa-produtos">
        <input class="pesquisa" type="search" name="busca" placeholder="O que você procura?">
        <button type="submit" aria-label="Pesquisar">⌕</button>
      </form>
      <div class="icones">
        <a href="../../Site-MKG%20Sports/Html/carrinho.html" class="icone" aria-label="Carrinho">
          <i class="bi bi-cart" aria-hidden="true"></i>
        </a>
        <a href="../../Site-MKG%20Sports/Html/index.html" class="icone" aria-label="Minha conta">
          <i class="bi bi-person-circle" aria-hidden="true"></i>
        </a>
      </div>
    </header>
    <nav>
      <div class="menu">
        <div class="menu-extra">
          <input type="checkbox" id="menu-toggle">
          <label for="menu-toggle" class="botao-menu">☰</label>
          <div class="opcoes-extra">
            <a href="../../Site-MKG%20Sports/Html/sitePW.html">Destaques</a>
            <a href="../../Site-MKG%20Sports/Html/nike.html">Nike</a>
            <a href="../../Site-MKG%20Sports/Html/adidas.html">Adidas</a>
            <a href="../../Site-MKG%20Sports/Html/puma.html">Puma</a>
            <a href="../../Site-MKG%20Sports/Html/umbro.html">Umbro</a>
          </div>
        </div>
        <div class="categorias"><p>Detalhes do produto</p></div>
      </div>
    </nav>
    <main class="produtos produto-detalhe">
      <a class="voltar" href="../../Site-MKG%20Sports/Html/sitePW.html">← Voltar à loja</a>
      <div class="detalhe-grade">
        <section>
          <div class="detalhe-imagem"><img id="imagem-produto" alt=""></div>
          <div class="miniaturas" id="miniaturas"></div>
        </section>
        <section>
          <p class="marca" id="marca-produto"></p>
          <h1 id="nome-produto"></h1>
          <p class="preco-antigo" id="preco-antigo" hidden></p>
          <p class="preco" id="preco-produto"></p>
          <p class="descricao" id="descricao-produto"></p>
          <div id="selecao-cor">
            <strong>Cor / modelo</strong>
            <div class="opcoes" id="opcoes-cor"></div>
          </div>
          <div id="selecao-tamanho">
            <strong>Tamanho</strong>
            <div class="opcoes" id="opcoes-tamanho"></div>
            <p class="aviso-tamanho" id="aviso-tamanho" role="alert"></p>
          </div>
          <div class="acoes">
            <button type="button" id="adicionar-carrinho">Adicionar ao carrinho</button>
            <button type="button" id="comprar-agora" class="secundario">Comprar agora</button>
          </div>
          <p class="feedback" id="feedback" role="status"></p>
        </section>
      </div>
    </main>
    <footer class="rodape">
      <img src="../../Site-MKG%20Sports/img/a_wide_horizontal_modern_graphic_banner_header.png"
        alt="MKG Sports" class="logo-rodape">
      <p>Sua loja de produtos esportivos!</p>
    </footer>
  `;

  const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
  const imagensProduto = document.querySelector("#imagem-produto");
  const miniaturas = document.querySelector("#miniaturas");
  const opcoesCor = document.querySelector("#opcoes-cor");
  const opcoesTamanho = document.querySelector("#opcoes-tamanho");
  const avisoTamanho = document.querySelector("#aviso-tamanho");
  const feedback = document.querySelector("#feedback");
  const cores = Array.isArray(data.colors) ? data.colors : [];
  const tamanhos = Array.isArray(data.sizes) ? data.sizes : [];
  let corSelecionada = cores[0] || null;
  let tamanhoSelecionado = null;

  document.title = `${data.name} | MKG Sports`;
  document.querySelector("#marca-produto").textContent = data.brand || "MKG Sports";
  document.querySelector("#nome-produto").textContent = data.name || "Produto";
  document.querySelector("#preco-produto").textContent = moeda.format(Number(data.price) || 0);
  document.querySelector("#descricao-produto").textContent =
    data.description || data.shortDescription || "";

  document.querySelector("#pesquisa-produtos").addEventListener("submit", event => {
    event.preventDefault();
    const termo = event.currentTarget.elements.busca.value.trim();
    const destino = "../../Site-MKG%20Sports/Html/sitePW.html";
    window.location.href = termo
      ? `${destino}?busca=${encodeURIComponent(termo)}`
      : destino;
  });

  const precoOriginal = Number(data.originalPrice);
  if (precoOriginal > Number(data.price)) {
    const antigo = document.querySelector("#preco-antigo");
    antigo.textContent = moeda.format(precoOriginal);
    antigo.hidden = false;
  }

  function mostrarImagens() {
    const imagens = corSelecionada && Array.isArray(corSelecionada.images)
      ? corSelecionada.images.filter(Boolean)
      : [];
    miniaturas.replaceChildren();

    if (!imagens.length) {
      imagensProduto.removeAttribute("src");
      imagensProduto.alt = data.name || "Produto";
      return;
    }

    imagensProduto.src = imagens[0];
    imagensProduto.alt = data.name || "Produto";

    imagens.forEach((url, indice) => {
      const botao = document.createElement("button");
      const imagem = document.createElement("img");
      botao.type = "button";
      botao.setAttribute("aria-label", `Ver imagem ${indice + 1}`);
      imagem.src = url;
      imagem.alt = "";
      botao.append(imagem);
      botao.addEventListener("click", () => {
        imagensProduto.src = url;
      });
      miniaturas.append(botao);
    });
  }

  cores.forEach(cor => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = cor.name;
    botao.classList.toggle("selecionado", cor === corSelecionada);
    botao.addEventListener("click", () => {
      corSelecionada = cor;
      opcoesCor.querySelectorAll("button").forEach(item => {
        item.classList.toggle("selecionado", item === botao);
      });
      mostrarImagens();
    });
    opcoesCor.append(botao);
  });

  tamanhos.forEach(item => {
    const tamanho = typeof item === "object" ? item.size : item;
    const disponivel = typeof item !== "object" || item.available !== false;
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = String(tamanho);
    botao.disabled = !disponivel;
    botao.addEventListener("click", () => {
      tamanhoSelecionado = String(tamanho);
      opcoesTamanho.querySelectorAll("button").forEach(opcao => {
        opcao.classList.toggle("selecionado", opcao === botao);
      });
      avisoTamanho.textContent = "";
    });
    opcoesTamanho.append(botao);
  });

  if (!cores.length) {
    document.querySelector("#selecao-cor").hidden = true;
  }
  if (!tamanhos.length) {
    document.querySelector("#selecao-tamanho").hidden = true;
  }

  function adicionarAoCarrinho(irParaCarrinho) {
    if (tamanhos.length && !tamanhoSelecionado) {
      avisoTamanho.textContent = "Selecione uma opção antes de continuar.";
      return;
    }

    try {
      const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
      if (!Array.isArray(carrinho)) {
        throw new Error("O carrinho salvo possui um formato inválido.");
      }

      const id = `${data.id}-${data.name}-${corSelecionada ? corSelecionada.name : ""}-${tamanhoSelecionado || ""}`;
      const existente = carrinho.find(item => item.id === id);
      if (existente) {
        existente.quantidade += 1;
      } else {
        carrinho.push({
          id,
          nome: data.name,
          preco: Number(data.price) || 0,
          quantidade: 1,
          cor: corSelecionada ? corSelecionada.name : "",
          tamanho: tamanhoSelecionado || ""
        });
      }
      localStorage.setItem("carrinho", JSON.stringify(carrinho));

      if (irParaCarrinho) {
        window.location.href = "../../Site-MKG%20Sports/Html/carrinho.html";
        return;
      }
      feedback.textContent = "Produto adicionado ao carrinho.";
    } catch (error) {
      console.error("Não foi possível atualizar o carrinho:", error);
      feedback.textContent = "Não foi possível adicionar o produto ao carrinho.";
    }
  }

  document.querySelector("#adicionar-carrinho").addEventListener("click", () => {
    adicionarAoCarrinho(false);
  });
  document.querySelector("#comprar-agora").addEventListener("click", () => {
    adicionarAoCarrinho(true);
  });

  mostrarImagens();
});
