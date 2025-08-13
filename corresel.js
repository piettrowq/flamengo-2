document.addEventListener('DOMContentLoaded', () => {
    // Carrossel de notícias (news-carousel-container)
    const newsWrapper = document.querySelector('.news-carousel-wrapper');
    const newsCards = document.querySelectorAll('.card-noticia');
    const prevBtnNews = document.querySelector('.news-carousel-container .prev-btn');
    const nextBtnNews = document.querySelector('.news-carousel-container .next-btn');

    if (newsWrapper && newsCards.length > 0) {
        let newsIndex = 0;
        const totalNews = newsCards.length;

        function updateNewsCarousel() {
            const cardWidth = newsCards[0].offsetWidth;
            const offset = -newsIndex * cardWidth;
            newsWrapper.style.transform = `translateX(${offset}px)`;
        }

        if (nextBtnNews) {
            nextBtnNews.addEventListener('click', () => {
                newsIndex = (newsIndex + 1) % totalNews;
                updateNewsCarousel();
            });
        }

        if (prevBtnNews) {
            prevBtnNews.addEventListener('click', () => {
                newsIndex = (newsIndex - 1 + totalNews) % totalNews;
                updateNewsCarousel();
            });
        }

        window.addEventListener('resize', updateNewsCarousel);
    }

    // Código do menu mobile (hambúrguer)
    const menuToggle = document.querySelector('.mobile-menu-icon');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.overlay');

    if (menuToggle && mobileNav && overlay) {
        function toggleMenu() {
            mobileNav.classList.toggle('active');
            overlay.classList.toggle('active');
            menuToggle.classList.toggle('active');
        }

        menuToggle.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);
    }

    // Botão de voltar ao topo
    const backToTopButton = document.getElementById('back-to-top');

    if (backToTopButton) {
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
    }

    // Animação de fade-in para os produtos (Loja)
    const fadeElements = document.querySelectorAll('.produto-card, .player-card, .gallery-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => {
        observer.observe(element);
    });
});