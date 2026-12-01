// Elementos da interface
const themeToggle = document.getElementById("theme-toggle");

// Aplica o tema escolhido
function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    const isDark = theme === "dark";

    themeToggle.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Ativar tema claro" : "Ativar tema escuro"
    );

    themeToggle.setAttribute(
        "title",
        isDark ? "Ativar tema claro" : "Ativar tema escuro"
    );
}

// Recupera a preferência salva
const savedTheme = localStorage.getItem("vida-em-gotas-theme");

// Define o tema inicial
const initialTheme = savedTheme || "light";

applyTheme(initialTheme);

// Alterna o tema ao clicar
themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    // Salva a preferência do usuário
    localStorage.setItem("vida-em-gotas-theme", newTheme);

});