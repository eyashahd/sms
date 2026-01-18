// Smooth scroll pour la navigation
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Modal pour les équipements
const btns = document.querySelectorAll('.btn-modal');
const modal = document.querySelector('.bloc-modal');
const CLOSE = document.querySelector('.CLOSE');
const index = document.querySelector('.bloc-modal img');

btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const equipmentIndex = e.target.getAttribute('data-index');
        index.src = `img/equip-${equipmentIndex}.jpg`;
        modal.classList.add('active-modal');
    });
});

CLOSE.addEventListener('click', () => {
    modal.classList.remove('active-modal');
});

// Fermer le modal en cliquant à l'extérieur
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active-modal');
    }
});

// Fermer le modal avec la touche Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active-modal')) {
        modal.classList.remove('active-modal');
    }
});

// Gestion du formulaire de contact
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Créer un lien mailto pour ouvrir l'email client
        const mailtoLink = `mailto:S.M.S.1999@gmail.com?subject=Contact depuis le site web - ${encodeURIComponent(name)}&body=Nom: ${encodeURIComponent(name)}%0ATéléphone: ${encodeURIComponent(phone)}%0A%0AMessage:%0A${encodeURIComponent(message)}`;
        window.location.href = mailtoLink;
        
        // Optionnel: afficher un message de confirmation
        alert('Merci pour votre message! Votre client email va s\'ouvrir.');
        
        // Réinitialiser le formulaire
        contactForm.reset();
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les cartes d'info
document.querySelectorAll('.info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observer les choix d'entraînement
document.querySelectorAll('.training-choice').forEach(choice => {
    choice.style.opacity = '0';
    choice.style.transform = 'translateY(20px)';
    choice.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(choice);
});

// Observer les cartes "Pourquoi nous choisir"
document.querySelectorAll('.why-us-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observer les cartes de tarifs
document.querySelectorAll('.pricing-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observer les témoignages
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Gestion des boutons "become a member"
document.querySelectorAll('.btn-outline-choice').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

