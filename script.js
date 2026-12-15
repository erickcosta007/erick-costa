const botaoTema = document.querySelector("#btnTema");
const ano = document.querySelector("#ano");

ano.textContent = new Date().getFullYear();

botaoTema.addEventListener("click", () => {
  const escuro = document.body.classList.toggle("tema-escuro");
  botaoTema.textContent = escuro ? "☀️ Tema" : "🌙 Tema";
  botaoTema.setAttribute(
    "aria-label",
    escuro ? "Ativar tema claro" : "Ativar tema escuro"
  );
});
