
document.addEventListener("DOMContentLoaded", () => {
  try {

   
    applyPrefs();

    
    Cart.load();

   
    const categories = productData.categories || [];

    $("#navList").replaceChildren(
      ...categories.map(category =>
        h("li", {},
          h("button", {
            type: "button"
          }, category)
        )
      )
    );

    
    renderProduct();
    renderGallery();

    
    Cart.render();
    Fav.ui();

    
    bindProduct();
    bindInteractions();

   
    try {
      const cep = localStorage.getItem("mkg_cep");

      if (/^\d{8}$/.test(cep || "")) {
        setCep(cep);
      }

    } catch (error) {
      console.warn("Não foi possível recuperar o CEP:", error);
    }

  } catch (error) {
    console.error(
      "Erro ao iniciar a página:",
      error
    );
  }
});
