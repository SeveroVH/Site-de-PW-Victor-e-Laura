/*​
* PARTE 1: MODO ESCURO DINÂMICO (JAVASCRIPT)​
* Conceitos do Glossário aplicados:​
* - document.querySelector(): Seleciona elementos no DOM.​
* - addEventListener(): Ouve eventos do usuário (ex: "click").​
* - classList.toggle(): Adiciona ou remove uma classe CSS de forma
alternada.​
* - localStorage: Armazena dados no navegador para persistir o tema
escolhido.​
*/

// 1. Selecionamos os elementos principais que vamos manipular​
const themeToggleButton = document.querySelector("#theme-toggle");
const bodyElement = document.body;

// 2. Verificamos se o usuário já havia salvo um tema preferido

const savedTheme = localStorage.getItem("novaMind_theme");
if (savedTheme === "dark") {
bodyElement.classList.add("dark-mode");
themeToggleButton.textContent = "modo Claro";
}

// 3. Adicionamos o ouvinte de eventos de clique no botão​
themeToggleButton.addEventListener("click", () => {
// Alterna a classe 'dark-mode' no elemento <body>​
bodyElement.classList.toggle("dark-mode");

// Verifica se o modo escuro está ativo no momento para alterar o texto/ícone do botão

const isDarkModeActive = bodyElement.classList.contains("dark-mode");

if (isDarkModeActive) {

themeToggleButton.textContent = "Modo Claro";
// Salvamos a preferência do usuário no localStorage

localStorage.setItem("novaMind_theme", "dark");
} else {themeToggleButton.textContent = "modo escuro";
// Atualizamos o localStorage para o padrão (light)​
localStorage.setItem("novaMind_theme", "light");
} 
});