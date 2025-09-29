// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    //loadStores();
    //updateCartCount();
    
    // Add smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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
    
    // Add scroll animations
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
    
    // Observe elements for animations
    setTimeout(() => {
        document.querySelectorAll('.store-card, .section-header').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease-out';
            observer.observe(el);
        });
    }, 100);
});

// Load stores into the grid
function loadStores() {
    const storesGrid = document.getElementById('storesGrid');
    if (!storesGrid) return;
    
    storesGrid.innerHTML = '';

    storesData.forEach((store, index) => {
        const storeCard = document.createElement('div');
        storeCard.className = 'store-card';
        storeCard.style.animationDelay = `${index * 0.1}s`;
        
        storeCard.innerHTML = `
            <img src="${store.image}" alt="${store.name}" class="store-image" />
            <div class="store-content">
                <div class="store-header">
                    <div>
                        <h3 class="store-title">${store.name}</h3>
                        <div class="store-rating">
                            <span>⭐</span>
                            <span>${store.rating}</span>
                        </div>
                    </div>
                </div>
                <p class="store-description">${store.description}</p>
                <div class="store-meta">
                    <div class="store-delivery">
                        <span>🚚</span>
                        <span>${store.deliveryTime}</span>
                    </div>
                    <div class="store-time">
                        <span>🕒</span>
                        <span>Open</span>
                    </div>
                </div>
            </div>
        `;
        
        storeCard.addEventListener('click', () => {
            window.location.href = `/store?storeId=${store.id}`;
        });
        
        storesGrid.appendChild(storeCard);
    });
}

// Smooth scroll to stores section
function scrollToStores() {
    const storesSection = document.getElementById('stores');
    if (storesSection) {
        storesSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navLinks = document.querySelector('.nav-links');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (navLinks && navLinks.classList.contains('mobile-open')) {
        if (!navLinks.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            navLinks.classList.remove('mobile-open');
        }
    }
});

// Add navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
       // navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        //navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Handle escape key for cart
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeCart();
    }
});

// Add loading animation for images
function addImageLoadingEffect() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease-in-out';
        }
    });
}

// Call image loading effect
setTimeout(addImageLoadingEffect, 100);