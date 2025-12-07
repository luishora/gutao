document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os cards
    const cards = document.querySelectorAll('.card');

    // Opções para o Intersection Observer
    const observerOptions = {
        root: null, // Observa a viewport
        rootMargin: '0px',
        threshold: 0.1 // O card é considerado visível quando 10% dele está na tela
    };

    /**
     * Callback chamado quando a visibilidade de um elemento muda.
     * @param {IntersectionObserverEntry[]} entries - Array de entradas observadas.
     * @param {IntersectionObserver} observer - O objeto observer.
     */
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            // Se o elemento está visível
            if (entry.isIntersecting) {
                // Adiciona a classe que inicia a animação CSS
                entry.target.classList.add('is-visible');
                // Pára de observar o elemento, pois ele já foi animado
                observer.unobserve(entry.target);
            }
        });
    };

    // Cria o observador
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Começa a observar cada card
    cards.forEach(card => {
        observer.observe(card);

        // Adiciona um listener simples para interação do clique (opcional)
        card.addEventListener('click', () => {
            alert(`Você clicou em "${card.querySelector('h2').textContent}"!`);
        });
    });
});