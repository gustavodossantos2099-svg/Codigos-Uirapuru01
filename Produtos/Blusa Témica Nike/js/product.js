

const state = {
  color: 0,
  size: null
};


const curColor = () =>
  productData.colors?.[state.color];

// Verifica se o tamanho está disponível
const sizeOk = size =>
  size.available !== false &&
  !(curColor()?.unavailableSizes || []).includes(size.size);




function setText(id, value) {
  const element = document.getElementById(id);

  if (!element) return;

  const empty =
    value === undefined ||
    value === null ||
    value === "";

  element.hidden = empty;

  if (!empty) {
    element.textContent = value;
  }
}




function renderProduct() {
  const d = productData;

 
  document.title = `${d.name} | ${d.brand}`;

  
  const metadata = [
    ["meta[name=description]", d.shortDescription || d.description],
    ['meta[property="og:title"]', d.name],
    ['meta[property="og:description"]', d.shortDescription || d.description],
    ['meta[property="og:image"]', d.colors?.[0]?.images?.[0] || ""]
  ];

  metadata.forEach(([selector, value]) => {
    $(selector)?.setAttribute("content", value || "");
  });


  
  setText("pBrand", d.brand);
  setText("pName", d.name);

  
  if (d.rating && d.reviewCount) {
    setText(
      "pRating",
      `★ ${d.rating} (${d.reviewCount} avaliações)`
    );
  } else {
    $("#pRating").hidden = true;
  }


  
  const originalPrice = d.originalPrice > d.price;

  const discount = d.discount ??
    (originalPrice
      ? Math.round((1 - d.price / d.originalPrice) * 100)
      : 0
    );

  setText(
    "pOrig",
    originalPrice ? brl(d.originalPrice) : ""
  );

  setText(
    "pOff",
    originalPrice && discount
      ? `${discount}% OFF`
      : ""
  );

  setText("pPrice", brl(d.price));


 
  const installments = d.installments;

  setText(
    "pInst",
    installments?.max > 1
      ? `ou ${installments.max}x de ${brl(d.price / installments.max)}` +
        (installments.interestFree ? " sem juros" : "")
      : ""
  );


  
  $("#colorSet").hidden = !d.colors?.length;
  $("#sizeSet").hidden = !d.sizes?.length;
  $("#chartBtn").hidden = !d.sizeChart;


 

  $("#colors").replaceChildren(
    ...(d.colors || []).map((color, index) =>
      h("button", {
        class: "swatch",
        type: "button",
        title: color.name,
        "aria-label": "Cor " + color.name,
        "aria-pressed": index === state.color,

        onclick: () => selectColor(index)

      },

        color.images?.[0]
          ? h("img", {
              src: color.images[0],
              alt: "",
              loading: "lazy"
            })
          : ""
      )
    )
  );


  

  const renderSection = (selector, data, callback) => {
    const element = $(selector);

    if (!element) return;

    const available = Array.isArray(data)
      ? data.length > 0
      : !!data;

    element.hidden = !available;

    if (available) callback();
  };


  
  renderSection("#dDesc", d.description, () => {
    $("#descBody").textContent = d.description;
  });


  
  renderSection("#dSpecs", d.specifications, () => {
    $("#specBody").replaceChildren(
      ...d.specifications.flatMap(specification => [
        h("dt", {}, specification.title),
        h("dd", {}, String(specification.value))
      ])
    );
  });


  
  renderSection("#dInfo", d.descriptionDetails, () => {
    $("#infoBody").textContent = d.descriptionDetails;
  });


  
  renderSection("#relatedSec", d.related, () => {
    $("#related").replaceChildren(
      ...d.related.map(item =>
        h("button", {
          class: "rel",

          onclick: () => {
            toast(
              "A página do produto relacionado não faz parte deste projeto.",
              "info"
            );
          }

        },

          item.image
            ? h("img", {
                src: item.image,
                alt: item.name,
                loading: "lazy"
              })
            : "",

          h("p", {}, item.name),
          h("b", {}, brl(item.price))
        )
      )
    );
  });


  
  $("#similar").onclick = event => {
    if (!d.related?.length) {
      event.preventDefault();

      toast(
        "Nenhum produto similar cadastrado.",
        "info"
      );
    }
  };


  

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",

    name: d.name,

    brand: {
      "@type": "Brand",
      name: d.brand
    },

    description: d.description,
    sku: d.sku,
    image: d.colors?.[0]?.images || [],

    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: Number(d.price).toFixed(2),

      availability: d.stock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock"
    }
  };


  
  if (d.rating && d.reviewCount) {
    structuredData.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: d.rating,
      reviewCount: d.reviewCount
    };
  }


  
  let schema = document.getElementById("product-jsonld");

  if (!schema) {
    schema = h("script", {
      id: "product-jsonld",
      type: "application/ld+json"
    });

    document.head.append(schema);
  }

  schema.textContent = JSON.stringify(structuredData);


  
  renderVariation();
}




function renderVariation() {
  const d = productData;
  const color = curColor();

  // Nome da cor
  setText("colorName", color?.name);


  
  document.querySelectorAll(".swatch").forEach((button, index) => {
    button.setAttribute(
      "aria-pressed",
      index === state.color
    );
  });


  
  setText(
    "pSku",
    d.sku
      ? "Cód.: " + d.sku +
        (color?.skuSuffix ? "-" + color.skuSuffix : "")
      : ""
  );

  $("#copySku").hidden = !d.sku;


 

  const stockElement = $("#pStock");
  const stock = d.stock;

  stockElement.className = "stock";

  if (stock === undefined || stock === null) {
    stockElement.hidden = true;

  } else {
    stockElement.hidden = false;

    stockElement.textContent =
      stock <= 0
        ? "Indisponível"
        : stock <= 5
          ? `Restam apenas ${stock} unidades`
          : "Em estoque";

    stockElement.classList.add(
      stock <= 0
        ? "out"
        : stock <= 5
          ? "low"
          : "ok"
    );
  }


  

  $("#sizes").replaceChildren(
    ...(d.sizes || []).map(size => {
      const available = sizeOk(size);
      const selected = String(state.size) === String(size.size);

      return h("button", {
        class: "size",
        type: "button",

        disabled: !available,

        "aria-pressed": selected,

        "aria-label":
          "Tamanho " + size.size +
          (available ? "" : " indisponível"),

        onclick: () => {
          state.size = size.size;

          $("#sizeErr").hidden = true;

          renderVariation();
        }

      }, String(size.size));
    })
  );


  
  setText(
    "sizeName",
    state.size ?? "selecione"
  );
}



function selectColor(index) {
  const colors = productData.colors || [];

  if (!colors[index]) return;

  state.color = index;

  
  if (
    state.size !== null &&
    !productData.sizes?.some(size =>
      String(size.size) === String(state.size) &&
      sizeOk(size)
    )
  ) {
    state.size = null;

    toast(
      "Tamanho indisponível nesta cor; selecione outro.",
      "info"
    );
  }

  
  renderVariation();
  renderGallery();
}




function addSelection() {
  const d = productData;
  const color = curColor();


  
  if (d.stock <= 0) {
    toast("Produto indisponível.", "error");
    return false;
  }


  
  if (d.colors?.length && !color) {
    toast("Selecione uma cor.", "error");
    return false;
  }


  
  if (d.sizes?.length && state.size === null) {
    const error = $("#sizeErr");
    const sizes = $("#sizes");

    error.hidden = false;

    
    sizes.classList.remove("shake");

    void sizes.offsetWidth;

    sizes.classList.add("shake");

    toast("Selecione um tamanho.", "error");

    sizes.scrollIntoView({
      block: "center",
      behavior: "smooth"
    });

    return false;
  }


  
  const added = Cart.add(
    color?.name || "",
    state.size ?? "",
    1
  );

  if (!added) {
    toast(
      "Limite de " + Cart.max() + " unidades por pedido.",
      "error"
    );

    return false;
  }

  return true;
}



function bindProduct() {

  
  $("#addCart").addEventListener("click", event => {
    busy(event.currentTarget, () => {
      if (addSelection()) {
        toast("Produto adicionado ao carrinho.");
      }
    });
  });


  
  $("#buyNow").addEventListener("click", event => {
    busy(event.currentTarget, () => {
      if (addSelection()) {
        Cart.open();
      }
    });
  });


  
  $("#chartBtn").addEventListener("click", showChart);


  
  $("#fitBtn").addEventListener("click", showFit);


  
  $("#moreImgs").addEventListener("click", () => {
    Gallery.all();
  });


  
  $("#cartBtn").addEventListener("click", () => {
    Cart.open();
  });


  
  $("#cartClose").addEventListener("click", () => {
    Cart.close();
  });


  
  $("#overlay").addEventListener("click", () => {
    Cart.close();
  });

}
