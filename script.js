// === SCRIPT POUR FONCTIONNALITÉS INTERACTIVES ===

// Animation au scroll
window.addEventListener('scroll', function () {
    const articles = document.querySelectorAll('.secondary-article');
    articles.forEach(article => {
        const articleTop = article.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (articleTop < windowHeight - 100) {
            article.style.opacity = '1';
            article.style.transform = 'translateY(0)';
        }
    });
});

// Initialisation des articles pour l'animation
document.querySelectorAll('.secondary-article').forEach(article => {
    article.style.opacity = '0';
    article.style.transform = 'translateY(20px)';
    article.style.transition = 'all 0.6s ease';
});

// Gestion des liens de navigation
document.querySelectorAll('.nav-bar a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        // Ici vous pouvez ajouter une logique de navigation
        console.log('Navigation vers:', this.textContent);
    });
});

// Effet hover sur les images
document.querySelectorAll('.article-image, .secondary-image').forEach(img => {
    img.addEventListener('mouseenter', function () {
        this.style.transition = 'transform 0.3s ease';
        this.style.transform = 'scale(1.02)';
    });

    img.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});