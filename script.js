const botaoMenu = document.getElementById("botao-menu");
const menuNavegacao = document.getElementById("menu-navegacao");
const botaoTema = document.getElementById("botao-tema");
const formulario = document.getElementById("form-contato");
const mensagemFormulario = document.getElementById("mensagem-formulario");

// Controla a abertura do menu em telas menores.
botaoMenu.addEventListener("click", () => {
  const menuAberto = menuNavegacao.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(menuAberto));
});

// Salva a preferência do usuário para manter o tema ao recarregar a página.
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
  document.body.classList.add("tema-escuro");
  botaoTema.textContent = "Tema claro";
}

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("tema-escuro");

  const temaEscuroAtivo = document.body.classList.contains("tema-escuro");
  botaoTema.textContent = temaEscuroAtivo ? "Tema claro" : "Tema escuro";
  localStorage.setItem("tema", temaEscuroAtivo ? "escuro" : "claro");
});

function exibirMensagem(texto, tipo) {
  mensagemFormulario.textContent = texto;
  mensagemFormulario.className = `mensagem-formulario ${tipo}`;
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    exibirMensagem("Preencha nome, e-mail e mensagem antes de enviar.", "erro");
    return;
  }

  if (!validarEmail(email)) {
    exibirMensagem("Informe um e-mail valido no formato usuario@dominio.com.", "erro");
    return;
  }

  formulario.reset();
  exibirMensagem("Mensagem enviada com sucesso!", "sucesso");
  alert("Mensagem enviada com sucesso!");
});

// Fecha o menu mobile ao clicar em um link de navegação.
menuNavegacao.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuNavegacao.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  });
});
