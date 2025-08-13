
document.addEventListener('DOMContentLoaded', function() {
    // Código para o menu mobile
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const mobileNav = document.getElementById('mobile-nav');
    
    mobileMenuIcon.addEventListener('click', function(e) {
        // ...
        mobileNav.classList.toggle('active'); // Esta linha adiciona ou remove a classe 'active'
        // ...
    });

    overlay.addEventListener('click', function() {
        mobileNav.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Código para a animação dos produtos ao rolar
    const produtoCards = document.querySelectorAll('.produto-card.fade-in');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    produtoCards.forEach(card => {
        observer.observe(card);
    });

    // Código para o botão "Voltar ao Topo"
    const backToTopButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Código para navegação suave entre as seções
    const lojaNavBotoes = document.querySelectorAll('.loja-nav-btn');
    lojaNavBotoes.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Lógica para simular a compra ao clicar no botão
    const comprarBotoes = document.querySelectorAll('.btn-comprar');
    comprarBotoes.forEach(btn => {
        btn.addEventListener('click', () => {
            const produtoNome = btn.closest('.produto-card').querySelector('.produto-nome').innerText;
            alert(`"${produtoNome}" foi adicionado ao carrinho! (Simulação)`);
        });
    });
});