document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica para o Menu Hambúrguer ---
    // Usando seletores de CLASSE (.mobile-menu-icon) em vez de ID (#mobile-menu-icon)
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.overlay');

    if (mobileMenuIcon && mobileNav && overlay) {
        function toggleMenu() {
            mobileNav.classList.toggle('active');
            overlay.classList.toggle('active');
            mobileMenuIcon.classList.toggle('active'); 
        }

        mobileMenuIcon.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);

        const navLinks = mobileNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
                mobileMenuIcon.classList.remove('active');
            });
        });
    }

    // --- Funções para Carrosséis (Unificada e Corrigida) ---
    function setupCarousel(wrapperId, prevBtnId, nextBtnId, intervalTime) {
        const carouselWrapper = document.getElementById(wrapperId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);

        if (!carouselWrapper) return;

        const slides = carouselWrapper.children;
        const totalSlides = slides.length;
        if (totalSlides === 0) return;

        let currentIndex = 0;
        let autoScrollInterval;

        const isMainCarousel = wrapperId === 'main-carousel-wrapper';

        function updateCarousel() {
            if (isMainCarousel) {
                const offset = -currentIndex * 100;
                carouselWrapper.style.transform = `translateX(${offset}%)`;
            } else {
                const containerWidth = carouselWrapper.parentElement.offsetWidth;
                const slideWidth = slides[0].offsetWidth;
                const gap = 20;
                let offset = currentIndex * (slideWidth + gap);
                
                const totalContentWidth = (slideWidth * totalSlides) + (gap * (totalSlides - 1));
                const maxOffset = totalContentWidth - containerWidth;

                if (offset > maxOffset) {
                    offset = maxOffset > 0 ? maxOffset : 0;
                }
                
                carouselWrapper.style.transform = `translateX(-${offset}px)`;

                if (nextBtn) {
                    if (offset >= maxOffset) {
                        nextBtn.disabled = true;
                    } else {
                        nextBtn.disabled = false;
                    }
                }
                
                if (prevBtn) {
                    if (currentIndex === 0) {
                        prevBtn.disabled = true;
                    } else {
                        prevBtn.disabled = false;
                    }
                }
            }
        }

        const nextSlide = () => {
            if (isMainCarousel) {
                currentIndex = (currentIndex + 1) % totalSlides;
            } else {
                const containerWidth = carouselWrapper.parentElement.offsetWidth;
                const slideWidth = slides[0].offsetWidth;
                const gap = 20;
                const visibleSlides = Math.floor(containerWidth / (slideWidth + gap));
                if (currentIndex < totalSlides - visibleSlides) {
                    currentIndex++;
                }
            }
            updateCarousel();
        };

        const prevSlide = () => {
            if (isMainCarousel) {
                currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            } else {
                currentIndex = Math.max(currentIndex - 1, 0);
            }
            updateCarousel();
        };

        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        function startAutoScroll() {
            autoScrollInterval = setInterval(() => {
                nextSlide();
            }, intervalTime);
        }

        startAutoScroll();

        carouselWrapper.addEventListener('mouseenter', () => {
            clearInterval(autoScrollInterval);
        });

        carouselWrapper.addEventListener('mouseleave', () => {
            startAutoScroll();
        });

        window.addEventListener('resize', () => {
            currentIndex = 0;
            updateCarousel();
        });

        updateCarousel(); // Inicializa o carrossel na carga da página
    }

    // Inicializa o carrossel de destaques (principal)
    setupCarousel('main-carousel-wrapper', 'main-prev-btn', 'main-next-btn', 8000);

    // Inicializa o carrossel de notícias (mais rápido)
    setupCarousel('news-carousel-wrapper', 'news-prev-btn', 'news-next-btn', 5000);

    // --- Lógica para o Ano no Rodapé ---
    const anoAtual = document.getElementById('ano-atual');
    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }
});