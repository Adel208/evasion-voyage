// ===== VARIABLES GLOBALES =====
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let isScrolling = false;

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initTestimonialsCarousel();
    initSearchBar();
    initNewsletterForm();
    initMobileMenu();
    initScrollReveal();
    initStatisticsCounter();
    initTestimonialsCarousel();
});

// ===== NAVIGATION =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        if (isScrolling) {
            return;
        }
        
        isScrolling = true;
        requestAnimationFrame(() => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Effet de navigation au scroll
            if (scrollTop > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Animation smooth des éléments au scroll
            handleScrollAnimations();
            
            lastScrollTop = scrollTop;
            isScrolling = false;
        });
    });
    
    // Smooth scroll pour les liens de navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== MENU MOBILE =====
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Fermer le menu mobile lors du clic sur un lien
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ===== ANIMATIONS AU SCROLL =====
function initScrollAnimations() {
    // Animation des cards de destination
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Animation des cards d'expérience
    const experienceCards = document.querySelectorAll('.experience-card');
    experienceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
}

function handleScrollAnimations() {
    const elements = document.querySelectorAll('.scroll-reveal');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('revealed');
        }
    });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    // Ajouter la classe scroll-reveal aux éléments à animer
    const elementsToReveal = [
        '.section-header',
        '.destination-card',
        '.experience-card',
        '.testimonial-card',
        '.newsletter-content',
        '.cta-content'
    ];
    
    elementsToReveal.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add('scroll-reveal');
        });
    });
    
    // Déclencher l'animation initiale
    handleScrollAnimations();
}

// ===== TESTIMONIALS CAROUSEL =====
function initTestimonialsCarousel() {
    const track = document.querySelector('.testimonial-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    const dots = document.querySelectorAll('.dot');
    
    if (!track || cards.length === 0) return;
    
    let currentSlide = 0;
    const totalSlides = cards.length;
    let autoPlayInterval;
    
    function updateCarousel() {
        // Mettre à jour les cards
        cards.forEach((card, index) => {
            card.classList.toggle('active', index === currentSlide);
        });
        
        // Mettre à jour les dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // Déplacer le track
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }
    
    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoPlay();
            currentSlide = index;
            updateCarousel();
            startAutoPlay();
        });
    });
    
    // Pause auto-play on hover
    const carousel = document.querySelector('.testimonials-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Initialiser
    updateCarousel();
    startAutoPlay();
}

function showTestimonial(index) {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const carouselDots = document.querySelectorAll('.dot');
    
    // Masquer tous les témoignages
    testimonialCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // Désactiver tous les dots
    carouselDots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Afficher le témoignage sélectionné
    if (testimonialCards[index]) {
        testimonialCards[index].classList.add('active');
    }
    
    if (carouselDots[index]) {
        carouselDots[index].classList.add('active');
    }
    
    currentTestimonial = index;
}

// ===== BARRE DE RECHERCHE =====
function initSearchBar() {
    const searchBtn = document.querySelector('.search-btn');
    const searchFields = document.querySelectorAll('.search-field input, .search-field select');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleSearch();
        });
    }
    
    // Animation des champs de recherche
    searchFields.forEach(field => {
        field.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.boxShadow = '0 4px 20px rgba(0, 123, 255, 0.2)';
        });
        
        field.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
            this.parentElement.style.boxShadow = 'none';
        });
    });
}

function handleSearch() {
    const destination = document.querySelector('.search-field input[placeholder="Destination"]').value;
    const date = document.querySelector('.search-field input[type="date"]').value;
    const travelers = document.querySelector('.search-field select').value;
    
    // Animation du bouton de recherche
    const searchBtn = document.querySelector('.search-btn');
    searchBtn.style.transform = 'scale(0.95)';
    searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Recherche...';
    
    setTimeout(() => {
        searchBtn.style.transform = 'scale(1)';
        searchBtn.innerHTML = '<i class="fas fa-search"></i> Trouver mon voyage';
        
        // Simuler une recherche
        showSearchResults(destination, date, travelers);
    }, 1500);
}

function showSearchResults(destination, date, travelers) {
    // Créer une notification de résultat
    const notification = document.createElement('div');
    notification.className = 'search-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <p>Recherche effectuée pour <strong>${destination || 'toutes destinations'}</strong></p>
            <p>Date: ${date || 'flexible'} • Voyageurs: ${travelers}</p>
        </div>
    `;
    
    // Styles pour la notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #007BFF, #0056B3);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 123, 255, 0.3);
        z-index: 1001;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Suppression automatique
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// ===== NEWSLETTER =====
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleNewsletterSubmit(this);
        });
    }
}

function handleNewsletterSubmit(form) {
    const email = form.querySelector('input[type="email"]').value;
    const button = form.querySelector('button');
    
    // Animation du bouton
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Inscription...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-check"></i> Inscrit !';
        button.style.background = '#28a745';
        
        // Notification de succès
        showNotification('Merci ! Vous êtes maintenant inscrit à notre newsletter.', 'success');
        
        // Reset du formulaire
        setTimeout(() => {
            form.reset();
            button.innerHTML = 'S\'abonner';
            button.style.background = '';
            button.disabled = false;
        }, 3000);
    }, 1500);
}

// ===== INTERACTIONS DES CARDS =====
document.addEventListener('DOMContentLoaded', function() {
    // Animation des cards de destination
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Clic sur les cards
        card.addEventListener('click', function() {
            const destination = this.dataset.destination;
            showDestinationDetails(destination);
        });
    });
    
    // Animation des cards d'expérience
    const experienceCards = document.querySelectorAll('.experience-card');
    experienceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotate(1deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });
});

function showDestinationDetails(destination) {
    const destinations = {
        'bali': {
            name: 'Bali',
            description: 'Découvrez la magie de l\'île des dieux avec ses temples ancestraux, ses rizières en terrasses et ses plages paradisiaques.',
            price: 'À partir de 1 299€',
            duration: '8 jours / 7 nuits'
        },
        'santorini': {
            name: 'Santorin',
            description: 'Explorez les villages blancs perchés sur les falaises, admirez les couchers de soleil légendaires et savourez la gastronomie grecque.',
            price: 'À partir de 899€',
            duration: '5 jours / 4 nuits'
        },
        'newyork': {
            name: 'New York',
            description: 'Plongez dans l\'effervescence de la Big Apple, de Times Square à Central Park, en passant par les musées emblématiques.',
            price: 'À partir de 1 599€',
            duration: '6 jours / 5 nuits'
        },
        'tokyo': {
            name: 'Tokyo',
            description: 'Vivez l\'harmonie parfaite entre tradition et modernité dans la capitale japonaise, entre temples zen et gratte-ciels futuristes.',
            price: 'À partir de 1 799€',
            duration: '10 jours / 9 nuits'
        },
        'marrakech': {
            name: 'Marrakech',
            description: 'Laissez-vous envoûter par les couleurs et les parfums de la ville rouge, entre souks animés et palais somptueux.',
            price: 'À partir de 699€',
            duration: '4 jours / 3 nuits'
        },
        'borabora': {
            name: 'Bora Bora',
            description: 'Évadez-vous dans ce paradis polynésien aux eaux turquoise cristallines et aux bungalows sur pilotis.',
            price: 'À partir de 2 999€',
            duration: '7 jours / 6 nuits'
        }
    };
    
    const dest = destinations[destination];
    if (!dest) return;
    
    // Créer la modal
    const modal = document.createElement('div');
    modal.className = 'destination-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <h2>${dest.name}</h2>
            <p>${dest.description}</p>
            <div class="modal-details">
                <div class="detail-item">
                    <i class="fas fa-euro-sign"></i>
                    <span>${dest.price}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span>${dest.duration}</span>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-primary">Réserver maintenant</button>
                <button class="btn-secondary">Plus d'infos</button>
            </div>
        </div>
    `;
    
    // Styles pour la modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Animation d'entrée
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
        modal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
    
    // Fermeture de la modal
    const closeModal = () => {
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        modal.querySelector('.modal-content').style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.style.overflow = '';
        }, 300);
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    
    // Actions des boutons
    modal.querySelector('.btn-primary').addEventListener('click', () => {
        closeModal();
        showNotification(`Redirection vers la réservation pour ${dest.name}...`, 'info');
    });
    
    modal.querySelector('.btn-secondary').addEventListener('click', () => {
        closeModal();
        showNotification(`Plus d'informations sur ${dest.name} bientôt disponibles.`, 'info');
    });
}

// ===== SYSTÈME DE NOTIFICATIONS =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Styles
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#007BFF',
        warning: '#ffc107'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Fermeture
    const closeNotification = () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    };
    
    notification.querySelector('.notification-close').addEventListener('click', closeNotification);
    
    // Auto-fermeture
    setTimeout(closeNotification, 5000);
}

// ===== EFFETS PARALLAX =====
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-video, .cta-background');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== LAZY LOADING DES IMAGES =====
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// ===== PERFORMANCE & OPTIMISATION =====
// Debounce function pour optimiser les événements de scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimisation du scroll
const optimizedScroll = debounce(handleScrollAnimations, 10);
window.addEventListener('scroll', optimizedScroll);

// ===== ACCESSIBILITÉ =====
document.addEventListener('keydown', function(e) {
    // Navigation au clavier pour les modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.destination-modal');
        modals.forEach(modal => {
            if (document.body.contains(modal)) {
                modal.querySelector('.modal-close').click();
            }
        });
    }
});

// Focus management pour l'accessibilité
document.addEventListener('DOMContentLoaded', function() {
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    document.querySelectorAll('.modal-content').forEach(modal => {
        const focusableContent = modal.querySelectorAll(focusableElements);
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];
        
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    });
});

// ===== STYLES DYNAMIQUES POUR LES MODALS =====
const modalStyles = `
    .destination-modal .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
    }
    
    .destination-modal .modal-content {
        background: white;
        border-radius: 20px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        position: relative;
        transform: scale(0.8);
        opacity: 0;
        transition: all 0.3s ease;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }
    
    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6C757D;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.3s ease;
    }
    
    .modal-close:hover {
        background: #f8f9fa;
        color: #dc3545;
    }
    
    .modal-details {
        display: flex;
        gap: 2rem;
        margin: 1.5rem 0;
    }
    
    .detail-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #007BFF;
        font-weight: 600;
    }
    
    .modal-actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    .btn-primary, .btn-secondary {
        padding: 0.8rem 1.5rem;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        flex: 1;
    }
    
    .btn-primary {
        background: linear-gradient(135deg, #D4AF37, #B8941F);
        color: white;
    }
    
    .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
    }
    
    .btn-secondary {
        background: transparent;
        color: #007BFF;
        border: 2px solid #007BFF;
    }
    
    .btn-secondary:hover {
        background: #007BFF;
        color: white;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
        opacity: 0.8;
        transition: opacity 0.3s ease;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
`;

// ===== ANIMATION DES STATISTIQUES =====
function initStatisticsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const animateStats = () => {
        if (hasAnimated) {
            return;
        }
        
        const statsSection = document.querySelector('.statistics');
        if (!statsSection) {
            return;
        }
        
        const rect = statsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            hasAnimated = true;
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // 2 secondes
                const startTime = performance.now();
                
                const updateCounter = (currentTime) => {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing function pour une animation plus fluide
                    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                    const current = Math.floor(target * easeOutQuart);
                    
                    stat.textContent = current.toLocaleString();
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target.toLocaleString();
                    }
                };
                
                requestAnimationFrame(updateCounter);
            });
        }
    };
    
    window.addEventListener('scroll', animateStats);
    animateStats(); // Vérifier au chargement
}

// Ajouter les styles au document
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);
