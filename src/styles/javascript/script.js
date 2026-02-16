// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Efeito de Revelação ao Rolar (Scroll Reveal)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Aplica o efeito nos cards e produtos
    const elementsToAnimate = document.querySelectorAll('.feature-card, .product-item');
    elementsToAnimate.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        observer.observe(el);
    });

    // 2. Scroll Suave para o botão da Hero
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = ctaButton.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });

    // 3. Sistema de "Estoque Baixo" (Gatilho de Escassez)
    // Simula uma contagem regressiva de unidades para gerar urgência
    const products = document.querySelectorAll('.product-item p');
    products.forEach(p => {
        const randomStock = Math.floor(Math.random() * 10) + 2; // Gera entre 2 e 12 unidades
        const stockWarning = document.createElement('span');
        stockWarning.innerHTML = `<br><small style="color: #ff4d4d; font-weight: bold;">Restam apenas ${randomStock} unidades!</small>`;
        p.appendChild(stockWarning);
    });

    // 4. Log de Boas-vindas no Console (Easter Egg para Devs/Fãs)
    console.log("%c KODO | PROJETO DESPERTAR ", "color: #e63946; font-weight: bold; font-size: 20px; background: #000; padding: 5px;");
    console.log("O destino pertence àqueles que ousam vestir a sua verdade.");
});''