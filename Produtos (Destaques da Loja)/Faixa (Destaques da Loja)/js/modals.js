



const $ = selector => document.querySelector(selector);


const brl = value =>
  Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });




const h = (tag, attrs = {}, ...children) => {
  const element = document.createElement(tag);

  Object.entries(attrs).forEach(([key, value]) => {

    if (key === "class") {
      element.className = value;

    } else if (key.startsWith("on") && typeof value === "function") {
      element.addEventListener(key.slice(2), value);

    } else if (value !== false && value != null) {
      element.setAttribute(
        key,
        value === true ? "" : value
      );
    }

  });

  children.flat().forEach(child => {
    element.append(child);
  });

  return element;
};




let lastFocus = null;

window.lbKey = null;



function openModal(title, body, cls = "") {
  const modal = $("#modal");

  lastFocus = document.activeElement;

  $("#mTitle").textContent = title;
  $("#mBody").replaceChildren(body);

  modal.className = "modal " + cls;
  modal.hidden = false;

  document.body.classList.add("lock");

  requestAnimationFrame(() => {
    modal.classList.add("show");
  });

  modal.querySelector("[data-close]")?.focus();
}



function closeModal() {
  const modal = $("#modal");

  if (modal.hidden) return;

  modal.hidden = true;
  modal.classList.remove("show");

  window.lbKey = null;

  
  if ($("#cart").getAttribute("aria-hidden") === "true") {
    document.body.classList.remove("lock");
  }

  $("#mBody").replaceChildren();

  
  if (lastFocus?.isConnected) {
    lastFocus.focus();
  }

  lastFocus = null;
}




function msg(element, text, type = "") {
  element.hidden = false;
  element.textContent = text;
  element.className = "note " + type;

  element.setAttribute("role", "alert");
}




function showChart() {
  const chart = productData.sizeChart;

  if (!chart) {
    return toast(
      "Tabela de medidas indisponível.",
      "error"
    );
  }

  const table = h("table", {},

    h("thead", {},
      h("tr", {},
        ...chart.headers.map(header =>
          h("th", {}, String(header))
        )
      )
    ),

    h("tbody", {},
      ...chart.rows.map(row =>
        h("tr", {},
          ...row.map(value =>
            h("td", {}, String(value))
          )
        )
      )
    )
  );

  openModal("Tabela de medidas", table);
}




function showFit() {
  const content = h("div", {},

    h("p", {
      class: "note"
    },
      "DEMONSTRAÇÃO VISUAL: esta tela não realiza análise corporal. Um provador real exige integração com ferramenta externa."
    ),

    h("p", {},
      "Dica: Veja vídeos de treino e fotos de atletas usando o produto para ter uma ideia de como ele se ajusta ao corpo."
    ),

    h("button", {
      class: "btn add",
      onclick: () => {
        closeModal();
        showChart();
      }
    }, "Abrir tabela de medidas")
  );

  openModal("Provador virtual", content);
}



function showLogin(mode = "login") {
  const register = mode === "reg";

  const output = h("p", {
    class: "note",
    hidden: true
  });


  
  const form = h("form", {

    novalidate: true,

    onsubmit: event => {
      event.preventDefault();

      const data = new FormData(form);

      const email = String(
        data.get("email") || ""
      ).trim();

      const name = String(
        data.get("nome") || ""
      ).trim();

      const password = String(
        data.get("senha") || ""
      );

      if (register && name.length < 2) {
        return msg(
          output,
          "Informe seu nome.",
          "err"
        );
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return msg(
          output,
          "Informe um e-mail válido.",
          "err"
        );
      }

      if (password.length < 8) {
        return msg(
          output,
          "A senha deve ter ao menos 8 caracteres.",
          "err"
        );
      }

      msg(
        output,
        "Demonstração: nada foi enviado nem salvo. Login/cadastro reais exigem um serviço de autenticação externo.",
        "info"
      );
    }
  },

    
    register
      ? h("label", {},
          "Nome",
          h("input", {
            type: "text",
            name: "nome",
            autocomplete: "name",
            maxlength: 80
          })
        )
      : "",

    
    h("label", {},
      "E-mail",
      h("input", {
        type: "email",
        name: "email",
        autocomplete: "email",
        maxlength: 120
      })
    ),

    
    h("label", {},
      "Senha",
      h("input", {
        type: "password",
        name: "senha",
        autocomplete: register
          ? "new-password"
          : "current-password",
        maxlength: 64
      })
    ),

    output,

    
    h("button", {
      class: "btn buy",
      type: "submit"
    }, register ? "Cadastrar" : "Entrar"),

    
    h("button", {
      class: "link",
      type: "button",
      onclick: () => {
        showLogin(register ? "login" : "reg");
      }
    }, register ? "Já tenho conta" : "Criar cadastro")
  );

  openModal(
    register ? "Cadastrar" : "Entrar",
    form
  );
}




function showCep() {
  const output = h("p", {
    class: "note",
    hidden: true
  });

  const input = h("input", {
    type: "text",
    name: "cep",
    inputmode: "numeric",
    maxlength: 9,
    placeholder: "00000-000",
    autocomplete: "postal-code"
  });


  
  input.addEventListener("input", () => {
    const digits = input.value
      .replace(/\D/g, "")
      .slice(0, 8);

    input.value = digits.length > 5
      ? digits.slice(0, 5) + "-" + digits.slice(5)
      : digits;
  });


  
  const form = h("form", {

    onsubmit: event => {
      event.preventDefault();

      const cep = input.value.replace(/\D/g, "");

      if (cep.length !== 8) {
        return msg(
          output,
          "CEP inválido. Digite 8 números.",
          "err"
        );
      }

      try {
        localStorage.setItem("mkg_cep", cep);
      } catch {}

      setCep(cep);

      msg(
        output,
        "CEP salvo. O cálculo de frete real exige integração externa (transportadora/Correios).",
        "info"
      );

      toast("CEP atualizado.");
    }

  },

    h("label", {}, "CEP", input),
    output,

    h("button", {
      class: "btn buy",
      type: "submit"
    }, "Confirmar")
  );

  openModal("Informar CEP", form);

  input.focus();
}



function setCep(cep) {
  $("#cepLabel").textContent = cep
    ? "CEP " + cep.slice(0, 5) + "-" + cep.slice(5)
    : "Informe seu CEP";
}




function showA11y() {

 
  const button = (text, callback) =>
    h("button", {
      class: "ghost",
      type: "button",
      onclick: callback
    }, text);


  const content = h("div", {
    class: "row",
    style: "flex-wrap:wrap"
  },

    
    button("A− Diminuir texto", () => {
      setPref(
        "fs",
        Math.max(85, getPrefs().fs - 10)
      );
    }),

    
    button("A+ Aumentar texto", () => {
      setPref(
        "fs",
        Math.min(150, getPrefs().fs + 10)
      );
    }),

   
    button("Alto contraste", () => {
      setPref("hc", !getPrefs().hc);
    }),

    // Reduzir animações
    button("Reduzir animações", () => {
      setPref("rm", !getPrefs().rm);
    }),

    // Restaurar configurações
    button("Restaurar padrão", () => {
      try {
        localStorage.removeItem("mkg_prefs");
      } catch {}

      applyPrefs();

      toast(
        "Preferências restauradas.",
        "info"
      );
    })
  );

  openModal("Acessibilidade", content);
}




document.addEventListener("click", event => {

  if (
    event.target.closest("[data-close]") ||
    event.target.id === "modal"
  ) {
    closeModal();
  }

});
