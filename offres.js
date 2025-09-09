// ===== OFFERS PAGE FUNCTIONALITY =====

document.addEventListener('DOMContentLoaded', function() {
    initOffersFilters();
    initQuickViewModal();
    initLoadMore();
    initBookingButtons();
});

// ===== FILTERS FUNCTIONALITY =====
function initOffersFilters() {
    const destinationFilter = document.getElementById('destination-filter');
    const budgetFilter = document.getElementById('budget-filter');
    const durationFilter = document.getElementById('duration-filter');
    const typeFilter = document.getElementById('type-filter');
    const resetButton = document.getElementById('reset-filters');
    const offersGrid = document.getElementById('offers-grid');
    
    if (!offersGrid) return;
    
    const allOffers = Array.from(offersGrid.querySelectorAll('.offer-card'));
    
    function filterOffers() {
        const destinationValue = destinationFilter?.value || '';
        const budgetValue = budgetFilter?.value || '';
        const durationValue = durationFilter?.value || '';
        const typeValue = typeFilter?.value || '';
        
        let visibleCount = 0;
        
        allOffers.forEach(offer => {
            const destination = offer.dataset.destination || '';
            const budget = offer.dataset.budget || '';
            const duration = offer.dataset.duration || '';
            const type = offer.dataset.type || '';
            
            let shouldShow = true;
            
            // Filter by destination
            if (destinationValue && destination !== destinationValue) {
                shouldShow = false;
            }
            
            // Filter by budget
            if (budgetValue && budget !== budgetValue) {
                shouldShow = false;
            }
            
            // Filter by duration
            if (durationValue && duration !== durationValue) {
                shouldShow = false;
            }
            
            // Filter by type
            if (typeValue && type !== typeValue) {
                shouldShow = false;
            }
            
            if (shouldShow) {
                offer.style.display = 'block';
                offer.style.animation = 'fadeInUp 0.6s ease forwards';
                offer.style.animationDelay = `${visibleCount * 0.1}s`;
                visibleCount++;
            } else {
                offer.style.display = 'none';
            }
        });
        
        // Show no results message if needed
        showNoResultsMessage(visibleCount === 0);
    }
    
    function showNoResultsMessage(show) {
        let noResultsMsg = document.querySelector('.no-results-message');
        
        if (show && !noResultsMsg) {
            noResultsMsg = document.createElement('div');
            noResultsMsg.className = 'no-results-message';
            noResultsMsg.innerHTML = `
                <div style="text-align: center; padding: 60px 20px; color: var(--text-light);">
                    <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                    <h3 style="margin-bottom: 1rem; color: var(--text-dark);">Aucune offre trouvée</h3>
                    <p>Essayez de modifier vos critères de recherche pour voir plus d'offres.</p>
                </div>
            `;
            offersGrid.appendChild(noResultsMsg);
        } else if (!show && noResultsMsg) {
            noResultsMsg.remove();
        }
    }
    
    // Event listeners for filters
    if (destinationFilter) destinationFilter.addEventListener('change', filterOffers);
    if (budgetFilter) budgetFilter.addEventListener('change', filterOffers);
    if (durationFilter) durationFilter.addEventListener('change', filterOffers);
    if (typeFilter) typeFilter.addEventListener('change', filterOffers);
    
    // Reset filters
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            if (destinationFilter) destinationFilter.value = '';
            if (budgetFilter) budgetFilter.value = '';
            if (durationFilter) durationFilter.value = '';
            if (typeFilter) typeFilter.value = '';
            
            filterOffers();
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
}

// ===== QUICK VIEW MODAL =====
function initQuickViewModal() {
    const modal = document.getElementById('quick-view-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const quickViewButtons = document.querySelectorAll('.btn-quick-view');
    
    if (!modal || !modalBody) return;
    
    // Offer details data
    const offerDetails = {
        santorin: {
            title: 'Santorin Romantique',
            image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=400&fit=crop',
            description: 'Découvrez la magie de Santorin avec ses couchers de soleil légendaires, ses villages blancs perchés sur les falaises et ses vues imprenables sur la mer Égée.',
            highlights: [
                'Hébergement en suite avec vue sur la caldeira',
                'Dîner romantique au coucher du soleil',
                'Visite privée des villages d\'Oia et Fira',
                'Dégustation de vins locaux',
                'Excursion en bateau traditionnel'
            ],
            included: ['Vol aller-retour', 'Transferts privés', 'Hébergement 5*', 'Petit-déjeuner', 'Guide francophone'],
            price: '2 299€',
            duration: '5 jours / 4 nuits'
        },
        tokyo: {
            title: 'Tokyo Traditionnel',
            image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=400&fit=crop',
            description: 'Immergez-vous dans la culture japonaise authentique entre temples millénaires, jardins zen et quartiers ultra-modernes de la capitale nippone.',
            highlights: [
                'Cérémonie du thé traditionnelle',
                'Visite du temple Senso-ji et du sanctuaire Meiji',
                'Expérience culinaire avec chef étoilé',
                'Nuit en ryokan traditionnel',
                'Excursion au mont Fuji'
            ],
            included: ['Vol aller-retour', 'JR Pass 7 jours', 'Hébergements variés', 'Demi-pension', 'Guide expert'],
            price: '2 799€',
            duration: '10 jours / 9 nuits'
        },
        bali: {
            title: 'Bali Zen & Détente',
            image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=400&fit=crop',
            description: 'Retraite spirituelle dans l\'île des dieux avec spas de luxe, rizières verdoyantes et plages paradisiaques pour une reconnexion totale.',
            highlights: [
                'Séances de yoga quotidiennes',
                'Soins spa balinais authentiques',
                'Visite des rizières de Jatiluwih',
                'Cérémonie de purification',
                'Cours de cuisine balinaise'
            ],
            included: ['Vol aller-retour', 'Transferts privés', 'Resort spa 5*', 'Pension complète', 'Activités wellness'],
            price: '1 599€',
            duration: '7 jours / 6 nuits'
        },
        newyork: {
            title: 'New York VIP Experience',
            image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=400&fit=crop',
            description: 'Découvrez Manhattan comme jamais avec des expériences VIP exclusives, des restaurants étoilés et un accès privilégié aux sites emblématiques.',
            highlights: [
                'Hôtel 5* en plein Manhattan',
                'Dîner dans un restaurant étoilé Michelin',
                'Accès VIP à l\'Empire State Building',
                'Shopping privé sur la 5e Avenue',
                'Spectacle Broadway avec places premium'
            ],
            included: ['Vol business', 'Hôtel de luxe', 'Transferts en limousine', 'Conciergerie 24h/7', 'Expériences VIP'],
            price: '3 999€',
            duration: '8 jours / 7 nuits'
        },
        marrakech: {
            title: 'Marrakech Impérial',
            image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800&h=400&fit=crop',
            description: 'Plongez dans l\'authenticité marocaine avec des riads de charme, des souks colorés et une excursion magique dans les montagnes de l\'Atlas.',
            highlights: [
                'Riad authentique dans la médina',
                'Visite guidée des souks et palais',
                'Excursion dans l\'Atlas avec déjeuner berbère',
                'Hammam et massage traditionnel',
                'Dîner spectacle dans le désert d\'Agafay'
            ],
            included: ['Vol aller-retour', 'Riad de charme', 'Demi-pension', 'Excursions incluses', 'Guide local'],
            price: '2 199€',
            duration: '6 jours / 5 nuits'
        },
        borabora: {
            title: 'Bora Bora Lune de Miel',
            image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=400&fit=crop',
            description: 'Lune de miel de rêve en Polynésie française avec bungalows sur pilotis, lagons turquoise et expériences romantiques inoubliables.',
            highlights: [
                'Bungalow sur pilotis avec terrasse privée',
                'Excursion en pirogue traditionnelle',
                'Plongée avec les raies manta',
                'Dîner romantique sur la plage',
                'Massage en duo face au lagon'
            ],
            included: ['Vol long-courrier', 'Bungalow de luxe', 'Pension complète', 'Activités nautiques', 'Package romantique'],
            price: '4 599€',
            duration: '12 jours / 11 nuits'
        }
    };
    
    // Open modal
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const offerId = this.dataset.offer;
            const offer = offerDetails[offerId];
            
            if (offer) {
                modalBody.innerHTML = createModalContent(offer);
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    function createModalContent(offer) {
        return `
            <div class="modal-header">
                <img src="${offer.image}" alt="${offer.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 12px;">
                <h2 style="margin: 20px 0 10px; color: var(--text-dark); font-size: 2rem;">${offer.title}</h2>
                <div style="display: flex; gap: 20px; margin-bottom: 20px; color: var(--text-light);">
                    <span><i class="fas fa-clock"></i> ${offer.duration}</span>
                    <span><i class="fas fa-tag"></i> À partir de ${offer.price}</span>
                </div>
            </div>
            
            <div class="modal-description" style="margin-bottom: 30px;">
                <p style="line-height: 1.7; color: var(--text-light); font-size: 1.1rem;">${offer.description}</p>
            </div>
            
            <div class="modal-highlights" style="margin-bottom: 30px;">
                <h3 style="color: var(--text-dark); margin-bottom: 15px;">Points forts du voyage</h3>
                <ul style="list-style: none; padding: 0;">
                    ${offer.highlights.map(highlight => `
                        <li style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px; color: var(--text-dark);">
                            <i class="fas fa-check" style="color: var(--accent-color); font-size: 0.9rem;"></i>
                            ${highlight}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="modal-included" style="margin-bottom: 30px;">
                <h3 style="color: var(--text-dark); margin-bottom: 15px;">Inclus dans le prix</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 10px;">
                    ${offer.included.map(item => `
                        <span style="background: var(--neutral-100); color: var(--text-dark); padding: 5px 12px; border-radius: 20px; font-size: 0.9rem;">
                            ${item}
                        </span>
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center; padding-top: 20px; border-top: 1px solid var(--neutral-200);">
                <div>
                    <div style="font-size: 0.9rem; color: var(--text-light);">À partir de</div>
                    <div style="font-size: 2rem; font-weight: 700; color: var(--primary-color);">${offer.price}</div>
                    <div style="font-size: 0.9rem; color: var(--text-light);">par personne</div>
                </div>
                <button class="btn-book" style="padding: 15px 30px; font-size: 1.1rem;">
                    Réserver maintenant
                </button>
            </div>
        `;
    }
}

// ===== LOAD MORE FUNCTIONALITY =====
function initLoadMore() {
    const loadMoreBtn = document.getElementById('load-more');
    
    if (!loadMoreBtn) return;
    
    loadMoreBtn.addEventListener('click', function() {
        // Simulate loading more offers
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Chargement...';
        this.disabled = true;
        
        setTimeout(() => {
            // Add more offers here (in a real app, this would be an API call)
            showNotification('Toutes les offres ont été chargées !', 'info');
            this.style.display = 'none';
        }, 1500);
    });
}

// ===== BOOKING BUTTONS =====
function initBookingButtons() {
    const bookButtons = document.querySelectorAll('.btn-book');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add booking animation
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Réservation...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                showNotification('Demande de réservation envoyée ! Nous vous contacterons sous 24h.', 'success');
            }, 2000);
        });
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    };
    
    const colors = {
        success: 'var(--accent-color)',
        error: '#dc3545',
        info: 'var(--primary-color)',
        warning: 'var(--secondary-color)'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        z-index: 1002;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
        font-weight: 500;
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

// ===== SCROLL ANIMATIONS FOR OFFERS =====
function initOffersScrollAnimations() {
    const offers = document.querySelectorAll('.offer-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    offers.forEach(offer => {
        offer.style.opacity = '0';
        offer.style.transform = 'translateY(30px)';
        offer.style.transition = 'all 0.6s ease';
        observer.observe(offer);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', initOffersScrollAnimations);
