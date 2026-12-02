
const Cart = {
  key: "mkg_cart",
  items: [],

 
  max() {
    const limit = productData.maxPerOrder || 10;
    const stock = productData.stock || 10;

    return Math.max(1, Math.min(limit, stock));
  },

 
  valid(item) {
    if (!item || !Number.isInteger(item.qty)) return false;
    if (item.qty < 1 || item.qty > this.max()) return false;

    const validColor = productData.colors.some(
      color => color.name === item.color
    );

    const validSize = productData.sizes.some(
      size => String(size.size) === String(item.size)
    );

    return validColor && validSize;
  },

  
  load() {
    try {
      const stored = JSON.parse(localStorage.getItem(this.key));

      this.items = Array.isArray(stored)
        ? stored
            .filter(item => this.valid(item))
            .map(item => ({
              color: String(item.color),
              size: String(item.size),
              qty: item.qty
            }))
        : [];

    } catch {
      this.items = [];
    }
  },

  
  save() {
    try {
      localStorage.setItem(this.key, JSON.stringify(this.items));
    } catch (error) {
      console.error("Erro ao salvar o carrinho:", error);
    }
  },

  
  add(color, size, qty = 1) {
    if (
      !Number.isInteger(qty) ||
      qty < 1 ||
      !productData.colors.some(c => c.name === color) ||
      !productData.sizes.some(s => String(s.size) === String(size))
    ) {
      return false;
    }

    const existing = this.items.find(
      item => item.color === color && item.size === String(size)
    );

    const newQty = (existing?.qty || 0) + qty;

    if (newQty > this.max()) return false;

    if (existing) {
      existing.qty = newQty;
    } else {
      this.items.push({
        color: String(color),
        size: String(size),
        qty
      });
    }

    this.update();
    return true;
  },

  
  setQty(index, quantity) {
    const item = this.items[index];

    if (!item || !Number.isInteger(quantity) || quantity < 1) return;

    if (quantity > this.max()) {
      return toast(
        "Quantidade máxima: " + this.max() + ".",
        "error"
      );
    }

    item.qty = quantity;
    this.update();
  },

 
  remove(index) {
    if (!this.items[index]) return;

    this.items.splice(index, 1);
    this.update();

    toast("Item removido.", "info");
  },

 
  count() {
    return this.items.reduce(
      (total, item) => total + item.qty,
      0
    );
  },

  
  total() {
    return this.items.reduce(
      (total, item) => total + item.qty * productData.price,
      0
    );
  },

  
  update() {
    this.save();
    this.render();

    const badge = $("#cartCount");

    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  },

  
  render() {
    const body = $("#cartBody");
    const badge = $("#cartCount");
    const totalItems = this.count();

    badge.hidden = totalItems === 0;
    badge.textContent = totalItems;

    
    if (!this.items.length) {
      body.replaceChildren(
        h("div", { class: "empty" },
          h("p", {}, "Seu carrinho está vazio."),
          h("button", {
            class: "btn add",
            onclick: () => this.close()
          }, "Continuar comprando")
        )
      );

      return;
    }

    
    const rows = this.items.map((item, index) => {
      const color = productData.colors.find(
        c => c.name === item.color
      );

      const subtotal = productData.price * item.qty;

      return h("div", { class: "item" },

        h("img", {
          src: color?.images?.[0] || PH,
          alt: productData.name,
          onerror: event => {
            event.target.src = PH;
          }
        }),

        h("div", {},

          h("p", {},
            h("b", {}, productData.name)
          ),

          h("p", {},
            `Cor: ${item.color} · Tamanho: ${item.size}`
          ),

          h("p", {},
            `${brl(productData.price)} un. · Subtotal ${brl(subtotal)}`
          ),

          h("div", { class: "qty" },

            h("button", {
              "aria-label": "Diminuir",
              disabled: item.qty <= 1,
              onclick: () => this.setQty(index, item.qty - 1)
            }, "−"),

            h("span", {}, String(item.qty)),

            h("button", {
              "aria-label": "Aumentar",
              disabled: item.qty >= this.max(),
              onclick: () => this.setQty(index, item.qty + 1)
            }, "+"),

            h("button", {
              class: "link rm",
              onclick: () => this.remove(index)
            }, "Remover")
          )
        )
      );
    });

    
    const finishButton = h("button", {
      class: "btn buy",
      onclick: event => busy(
        event.currentTarget,
        () => toast(
          "Pagamento real exige integração externa (gateway de pagamento).",
          "info"
        )
      )
    }, "Finalizar compra");

    
    const summary = h("div", { class: "sum" },

      h("h3", {}, "Resumo da compra"),

      h("div", {},
        h("span", {}, `Itens (${totalItems})`),
        h("span", {}, brl(this.total()))
      ),

      h("div", {},
        h("span", {}, "Frete"),
        h("span", {}, "calculado na finalização")
      ),

      h("div", { class: "tot" },
        h("span", {}, "Total"),
        h("span", {}, brl(this.total()))
      ),

      finishButton,

      h("button", {
        class: "ghost wide",
        onclick: () => this.close()
      }, "Continuar comprando")
    );

    body.replaceChildren(...rows, summary);
  },

 
  open() {
    const cart = $("#cart");

    cart.classList.add("open");
    cart.setAttribute("aria-hidden", "false");

    $("#overlay").hidden = false;

    document.body.classList.add("lock");

    $("#cartClose").focus();
  },

  
  close() {
    const cart = $("#cart");

    cart.classList.remove("open");
    cart.setAttribute("aria-hidden", "true");

    $("#overlay").hidden = true;

    if ($("#modal").hidden) {
      document.body.classList.remove("lock");
    }
  }
};
