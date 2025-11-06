// main.js
document.addEventListener("DOMContentLoaded", () => {
  console.log("ConectaONG carregado com sucesso!");

  // Exemplo: alternar tema (modo claro/escuro futuro)
  const body = document.body;
  const toggleTheme = document.querySelector("#toggle-theme");

  if (toggleTheme) {
    toggleTheme.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
    });
  }
});
