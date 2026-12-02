


function toast(text, type = "ok") {
  const container = $("#toasts");
  const notification = h("div", {
    class: "toast " + type
  }, text);

  container.append(notification);

  setTimeout(() => notification.remove(), 3500);
}



function busy(btn, fn) {
  if (btn.disabled) return;

  btn.disabled = true;
  btn.classList.add("loading");

  setTimeout(() => {
    try {
      fn();
    } finally {
      btn.disabled = false;
      btn.classList.remove("loading");
    }
  }, 450);
}




const DEFAULT_PREFS = {
  fs: 100,
  hc: false,
  rm: false
};

const getPrefs = () => {
  try {
    return {
      ...DEFAULT_PREFS,
      ...JSON.parse(localStorage.getItem("mkg_prefs") || "{}")
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
};

function setPref(key, value) {
  const prefs = getPrefs();
  prefs[key] = value;

  try {
    localStorage.setItem("mkg_prefs", JSON.stringify(prefs));
  } catch {}

  applyPrefs();
}

function applyPrefs() {
  const prefs = getPrefs();
  const root = document.documentElement;

  root.style.setProperty(
    "--fs",
    (Number(prefs.fs) || 100) + "%"
  );

  root.classList.toggle("hc", !!prefs.hc);
  root.classList.toggle("rm", !!prefs.rm);
}




const Fav = {

 
  get() {
    try {
      const items = JSON.parse(
        localStorage.getItem("mkg_fav") || "[]"
      );

      return Array.isArray(items)
        ? items.filter(id => id === productData.id)
        : [];

    } catch {
      return [];
    }
  },

  
  has() {
    return this.get().includes(productData.id);
  },

  // Adiciona ou remove dos favoritos
  toggle() {
    const on = !this.has();

    try {
      localStorage.setItem(
        "mkg_fav",
        JSON.stringify(on ? [productData.id] : [])
      );
    } catch {}

    this.ui();

    toast(
      on
        ? "Adicionado aos favoritos."
        : "Removido dos favoritos.",
      "info"
    );
  },

  ui() {
    const on = this.has();
    const button = $("#favToggle");
    const counter = $("#favCount");

    button.setAttribute("aria-pressed", on);
    button.textContent = on
      ? "♥ Favoritado"
      : "♡ Favoritar";

    counter.hidden = !on;
    counter.textContent = on ? "1" : "0";
  },

  show() {
    const body = this.has()

      ? h("div", { class: "item" },

          h("img", {
            src: productData.colors?.[0]?.images?.[0] || "",
            alt: productData.name
          }),

          h("div", {},

            h("p", {},
              h("b", {}, productData.name)
            ),

            h("p", {}, brl(productData.price)),

            h("button", {
              class: "link",
              onclick: () => {
                this.toggle();
                closeModal();
              }
            }, "Remover"),

            " · ",

            h("button", {
              class: "link",
              onclick: () => {
                closeModal();
                $("#produto").scrollIntoView();
              }
            }, "Ver produto")
          )
        )

      : h("p", {
          class: "empty"
        }, "Você ainda não favoritou nenhum produto.");

    openModal("Meus favoritos", body);
  }
};




function search(query) {
  const q = query.trim().toLowerCase();

  if (q.length < 2) {
    return toast(
      "Digite ao menos 2 caracteres.",
      "error"
    );
  }

  const data = productData;

  const content = [
    data.name,
    data.brand,
    data.description,

    ...(data.specifications || []).map(
      item => item.value
    ),

    ...(data.categories || [])

  ].join(" ").toLowerCase();

  const words = q.split(/\s+/);

  const found = words.every(word =>
    content.includes(word)
  );

  if (found) {
    $("#pName").scrollIntoView({
      behavior: "smooth"
    });

    toast(
      "Produto encontrado: " + data.name,
      "info"
    );

  } else {
    toast(
      'Nenhum resultado para "' + q.slice(0, 40) + '".',
      "error"
    );
  }
}



function bindInteractions() {

 
  const nav = $("#mainNav");
  const menuButton = $("#menuBtn");

  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", open);
    menuButton.setAttribute(
      "aria-label",
      open ? "Fechar menu" : "Abrir menu"
    );
  });


  
  $("#navList").addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    document.querySelectorAll("#navList button")
      .forEach(item => {
        item.classList.toggle("on", item === button);
      });

    toast(
      `Categoria "${button.textContent}": o catálogo não faz parte desta página.`,
      "info"
    );

    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", false);
  });


  
  $("#searchForm").addEventListener("submit", event => {
    event.preventDefault();
    search($("#q").value);
  });


  
  $("#cepBtn").addEventListener("click", showCep);

  $("#loginBtn").addEventListener("click", () => {
    showLogin();
  });


    
  $("#favBtn").addEventListener("click", () => {
    Fav.show();
  });

  $("#favToggle").addEventListener("click", () => {
    Fav.toggle();
  });


  
  $("#a11yBtn").addEventListener("click", showA11y);


  
  $("#copySku").addEventListener("click", async () => {
    const sku = $("#pSku").textContent.replace(
      /^Cód\.: /,
      ""
    );

    try {
      await navigator.clipboard.writeText(sku);
      toast("Código copiado.");

    } catch {
      toast("Não foi possível copiar.", "error");
    }
  });


 
  const topButton = $("#toTop");

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  window.addEventListener("scroll", () => {
    topButton.hidden = window.scrollY < 500;
  }, { passive: true });


  
  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeModal();
      Cart.close();
    }

    
    if (
      window.lbKey &&
      (event.key === "ArrowLeft" || event.key === "ArrowRight")
    ) {
      window.lbKey(
        event.key === "ArrowRight" ? 1 : -1
      );
    }

   
    if (event.key === "Tab" && !$("#modal").hidden) {

      const focusable = [
        ...$("#modal").querySelectorAll(
          "button,input,a[href]"
        )
      ].filter(element =>
        !element.disabled &&
        element.getAttribute("tabindex") !== "-1"
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();

      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  });


  

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    });

  }, {
    threshold: 0.05
  });

  document.querySelectorAll(
    ".gallery, .info, .details"
  ).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

  });

}
