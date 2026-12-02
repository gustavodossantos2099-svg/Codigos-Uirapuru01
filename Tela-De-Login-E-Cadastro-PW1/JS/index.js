document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector("#container");
  const registerButton = document.querySelector("#register");
  const loginButton = document.querySelector("#login");

  registerButton.addEventListener("click", () => {
    container.classList.add("active");
  });

  loginButton.addEventListener("click", () => {
    container.classList.remove("active");
  });

  document.querySelectorAll(".form-container form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      window.location.href = document.body.dataset.storeUrl;
    });
  });
});