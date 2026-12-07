const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
        navigation.classList.toggle("is-open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");
            navigation.classList.remove("is-open");
        }
    });
}


// Botao Dark Mode

const elemBotaoMode = document.querySelector('.mode-toggle');

const elemBody = document.querySelector('body');

elemBotaoMode.addEventListener('click', () => {
    elemBody.classList.toggle('dark');
    elemBotaoMode.setAttribute('aria-pressed', 'true');
    if (elemBody.classList.contains('dark')) {
        elemBotaoMode.setAttribute('aria-pressed', 'false');
    }
});

// Validação do formulário Fale Conosco

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    const nameInput = document.querySelector("#contact-name");
    const messageInput = document.querySelector("#contact-message");

    messageInput.addEventListener("input", () => {
    messageInput.setCustomValidity("");
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Verifica nome completo
        const nameParts = nameInput.value.trim().split(/\s+/);

        const validName = nameParts.length >= 2 &&
            nameParts.every(part =>
                [...part].filter(char => /\p{L}/u.test(char)).length >= 2
            );

        nameInput.setCustomValidity(
            validName ? "" : "Informe nome e sobrenome com pelo menos duas letras cada."
        );

        // Verifica mensagem vazia
        messageInput.setCustomValidity(
            messageInput.value.trim()
                ? ""
                : "A mensagem não pode ficar em branco."
        );

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        alert("Formulário validado com sucesso! Esta é uma demonstração acadêmica.");

        contactForm.reset();
    });
}

