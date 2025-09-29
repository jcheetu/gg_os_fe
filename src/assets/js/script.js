// Enhanced interactivity and animations for Pieba Stores landing page

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add active class animation
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Add ripple effect
            createRipple(e, this);
        });
    });
    
    // Enhanced shop now button interactions
    const shopNowBtn = document.querySelector('.shop-now-btn');
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Add success message simulation
            showNotification('Redirecting to shop...', 'success');
        });
        
        // Add hover sound effect simulation
        shopNowBtn.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 30px rgba(0, 196, 212, 0.5)';
        });
        
        shopNowBtn.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 15px rgba(0, 196, 212, 0.3)';
        });
    }
    
    // App icons interactive effects
    const appIcons = document.querySelectorAll('.app-icon');
    appIcons.forEach((icon, index) => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(10deg)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.boxShadow = 'none';
        });
        
        // Staggered animation on load
        setTimeout(() => {
            icon.style.animation = `fadeInUp 0.6s ease forwards`;
        }, index * 100);
    });
    
    // Parallax effect for floating elements
    window.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        // Move floating elements based on mouse position
        const floatingItems = document.querySelectorAll('.floating-item, .sparkle');
        floatingItems.forEach((item, index) => {
            const speed = (index % 3 + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 20;
            const y = (mouseY - 0.5) * speed * 20;
            
            item.style.transform = `translate(${x}px, ${y}px)`;
        });
        
        // Parallax for stars
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, index) => {
            const speed = (index % 2 + 1) * 0.3;
            const x = (mouseX - 0.5) * speed * 15;
            const y = (mouseY - 0.5) * speed * 15;
            
            star.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special animation for luxury section
                if (entry.target.classList.contains('luxury-section')) {
                    animateLuxurySection();
                }
            }
        });
    }, observerOptions);
    
    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Cart icon interaction
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            this.style.animation = 'bounce 0.6s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
            
            showNotification('Cart opened!', 'info');
        });
    }
    
    // Auto-typing effect for luxury subtitle (optional enhancement)
    const luxurySubtitle = document.querySelector('.luxury-subtitle');
    if (luxurySubtitle) {
        const originalText = luxurySubtitle.textContent;
        luxurySubtitle.textContent = '';
        
        setTimeout(() => {
            typeWriter(luxurySubtitle, originalText, 50);
        }, 1000);
    }
    
    // Add dynamic color theme switching based on time
    setDynamicTheme();
    
    // Performance optimization: Reduce animations on low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduced-motion');
    }
});

// Utility Functions

function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function typeWriter(element, text, speed) {
    let i = 0;
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

function animateLuxurySection() {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        setTimeout(() => {
            star.style.animation = `starTwinkle 4s ease-in-out infinite`;
            star.style.animationDelay = `${index * 0.2}s`;
        }, index * 100);
    });
    
    const bags = document.querySelectorAll('.bag-silhouette');
    bags.forEach((bag, index) => {
        setTimeout(() => {
            bag.style.animation = `bagFloat 6s ease-in-out infinite`;
            bag.style.animationDelay = `${index * 2}s`;
        }, 500 + index * 200);
    });
}

function setDynamicTheme() {
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 20;
    
    if (isNight) {
        document.body.classList.add('night-theme');
        
        // Slightly adjust colors for night viewing
        const luxurySection = document.querySelector('.luxury-section');
        if (luxurySection) {
            luxurySection.style.background = 'linear-gradient(135deg, #5A0F24 0%, #4A0E1C 50%, #2A0810 100%)';
        }
    }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes bounce {
        0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
        }
        40%, 43% {
            transform: translate3d(0,-15px,0);
        }
        70% {
            transform: translate3d(0,-7px,0);
        }
        90% {
            transform: translate3d(0,-2px,0);
        }
    }
    
    .reduced-motion * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease forwards;
    }
    
    .night-theme .hero-section {
        background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
    }
    
    .night-theme .hero-title,
    .night-theme .logo-text h1 {
        color: #ecf0f1;
    }
    
    .night-theme .logo-text p {
        color: #bdc3c7;
    }
`;

document.head.appendChild(style);

// Page loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Error handling for animations
window.addEventListener('error', function(e) {
    console.warn('Animation error caught:', e.message);
    // Fallback: disable complex animations on error
    document.body.classList.add('reduced-motion');
});
