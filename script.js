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
const ctaButton =document.querySelector(".cta-button");
const downloadModal = document.querySelector("#download-modal");
const modalClose = document.querySelector("#modal-close");
const downloadform = document.querySelector("#download-form");
const userEmailInput = document.querySelector("#user-email");
const modalFeedback =document.querySelector("#modal-feedback")


if (ctaButton){
    ctaButton.addEventListener("click", (event)=>{
        event.preventDefault();
        downloadModal.classList.add("active");
    })
}
if (modalClose){
    modalClose.addEventListener("click", () => {
    downloadModal.classList.remove("active");
    modalFeedback.textContent = "";
    downloadform.reset();
    }); }








// Passo 4: fechar o modal clicando FORA da caixa (no fundo escuro).
//
// Esse é o ponto mais sutil da aula: o clique no fundo (.modal-overlay)
// e o clique dentro da caixa (.modal-content) disparam o MESMO
// listener, porque .modal-content está dentro de .modal-overlay
// (o evento "borbulha" - event bubbling).
//
// Para diferenciar um clique do outro, comparamos:
// event.target        -> o elemento exato que foi clicado
// downloadModal        -> o elemento onde o listener está preso
//
// Só fechamos o modal se os dois forem o MESMO elemento, ou seja,
// se o clique foi realmente no fundo, e não em algo dentro dele.
if (downloadModal) {
    downloadModal.addEventListener("click", (event) => {
        if (event.target === downloadModal) {
            downloadModal.classList.remove("active");
            modalFeedback.textContent = "";
            downloadform.reset();
        }
    });
}


// Passo 5: validar e "enviar" o formulário de e-mail.
//
// preventDefault() aqui evita que o formulário recarregue a página
// (comportamento padrão de todo <form> ao ser enviado).
if (downloadform) {
    downloadform.addEventListener("submit", (event) => {
        event.preventDefault();

        // .trim() remove espaços em branco do início/fim,
        // então " " (só espaços) também conta como campo vazio.
        const emailValue = userEmailInput.value.trim();

        if (emailValue !== "") {
            // Caminho de sucesso: feedback verde + mensagem
            // personalizada usando template string (`${...}`).
            modalFeedback.style.color = "#16a34a";
            modalFeedback.textContent = `Sucesso! O link de download foi enviado para ${emailValue}.`;

            // setTimeout agenda o fechamento do modal para
            // 3000ms (3 segundos) depois, dando tempo do
            // usuário ler a mensagem de sucesso.
            setTimeout(() => {
                downloadModal.classList.remove("active");
                modalFeedback.textContent = "";
                downloadform.reset();
            }, 3000);
        } else {
            // Caminho de erro: feedback vermelho.
            // Repare que o "required" do HTML já bloquearia
            // o envio vazio, mas esse "else" é uma segunda
            // camada de segurança escrita em JS.
            modalFeedback.style.color = "#dc2626";
            modalFeedback.textContent = "Por favor, insira um e-mail válido.";
        }
    });
}
