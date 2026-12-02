document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#numero-pedido").textContent =
    `MKG-${Date.now().toString().slice(-8)}`;
  localStorage.removeItem("carrinho");
});
