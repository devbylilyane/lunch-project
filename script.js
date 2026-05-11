// On attend que le contenu soit chargé pour ne pas avoir d'erreurs
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.cat-link');
    const cards = document.querySelectorAll('.card-dark');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Gérer l'état actif des boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // 2. Filtrer les cartes
            const filterValue = button.getAttribute('data-filter');

            cards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});