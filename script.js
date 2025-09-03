// Seleciona os elementos do HTML que vamos usar
const hamburguerIcon = document.querySelector('.hamburguer-icon');
const navMenu = document.querySelector('.nav-menu');

// Adiciona um "ouvinte de eventos" (event listener) ao ícone
hamburguerIcon.addEventListener('click', () => {
    // Quando o ícone for clicado, ele alterna a classe 'active'
    hamburguerIcon.classList.toggle('active');
    
    // E o mesmo acontece com o menu de navegação
    navMenu.classList.toggle('active');
});