document.addEventListener('DOMContentLoaded', () => {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    hamburgerMenu.addEventListener('click', () => {
        // Alterna a classe 'active' no botão do hambúrguer
        hamburgerMenu.classList.toggle('active');
        // Alterna a classe 'menu-open' no menu de navegação
        navMenu.classList.toggle('menu-open');
    });
});