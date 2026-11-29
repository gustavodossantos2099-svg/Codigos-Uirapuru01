const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});


const formularioCadastro = document.getElementById("form-cadastro");
const mensagemCadastro = document.getElementById("mensagem-cadastro");

formularioCadastro.addEventListener("submit", (evento) => {
    evento.preventDefault();
    mensagemCadastro.textContent = "Cadastro preenchido com sucesso!";
    formularioCadastro.reset();
});