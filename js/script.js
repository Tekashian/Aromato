// ========================
// Navigation Scroll Effect
// ========================
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================
// Mobile Menu Toggle
// ========================
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========================
// Parallax Effect
// ========================
function parallaxEffect() {
    const scrolled = window.pageYOffset;
    
    // Hero parallax background
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        parallaxBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    // Parallax divider
    const parallaxDivider = document.querySelector('.parallax-divider');
    if (parallaxDivider) {
        const dividerOffset = parallaxDivider.offsetTop;
        const dividerHeight = parallaxDivider.offsetHeight;
        
        if (scrolled > dividerOffset - window.innerHeight && 
            scrolled < dividerOffset + dividerHeight) {
            const yPos = -(scrolled - dividerOffset) * 0.3;
            parallaxDivider.style.backgroundPosition = `center ${yPos}px`;
        }
    }
    
    // Gallery items parallax
    const galleryItems = document.querySelectorAll('.gallery-item[data-parallax="true"]');
    galleryItems.forEach((item, index) => {
        const itemOffset = item.offsetTop;
        const itemHeight = item.offsetHeight;
        
        if (scrolled > itemOffset - window.innerHeight && 
            scrolled < itemOffset + itemHeight) {
            const speed = (index % 2 === 0) ? 0.1 : -0.1;
            const yPos = (scrolled - itemOffset) * speed;
            item.style.transform = `translateY(${yPos}px)`;
        }
    });
}

// ========================
// Smooth Scroll
// ========================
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

// ========================
// Scroll Reveal Animation
// ========================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// ========================
// Animated Counter (for stats if needed)
// ========================
function animateCounter(element, target, duration) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.floor(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========================
// Form Submission
// ========================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Here you would typically send the data to a server
        // For now, we'll just show an alert
        alert(`Dziękujemy ${name}! Twoja wiadomość została wysłana.`);
        
        // Reset form
        contactForm.reset();
    });
}

// ========================
// Gallery Lightbox (Simple Implementation)
// ========================
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="close-lightbox">&times;</span>
                <img src="${img.src}" alt="${img.alt}">
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Close lightbox
        const closeLightbox = () => {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        };
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('close-lightbox')) {
                closeLightbox();
            }
        });
        
        // Add lightbox styles dynamically
        if (!document.getElementById('lightbox-styles')) {
            const style = document.createElement('style');
            style.id = 'lightbox-styles';
            style.textContent = `
                .lightbox {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.95);
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: fadeIn 0.3s ease;
                }
                
                .lightbox-content {
                    position: relative;
                    max-width: 90%;
                    max-height: 90%;
                }
                
                .lightbox-content img {
                    max-width: 100%;
                    max-height: 90vh;
                    border-radius: 10px;
                    box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
                }
                
                .close-lightbox {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    font-size: 40px;
                    color: white;
                    cursor: pointer;
                    font-weight: 300;
                    transition: all 0.3s ease;
                }
                
                .close-lightbox:hover {
                    transform: rotate(90deg);
                    color: var(--secondary-color);
                }
            `;
            document.head.appendChild(style);
        }
    });
});

// ========================
// Cursor Effect (Optional Enhancement)
// ========================
function createCursorEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.1;
        cursorY += dy * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Add cursor styles
    const style = document.createElement('style');
    style.textContent = `
        .custom-cursor {
            width: 20px;
            height: 20px;
            border: 2px solid var(--secondary-color);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            transition: width 0.3s, height 0.3s;
        }
        
        .custom-cursor.hover {
            width: 40px;
            height: 40px;
        }
    `;
    document.head.appendChild(style);
    
    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .menu-item, .gallery-item');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        element.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// ========================
// Initialize on Load
// ========================
window.addEventListener('load', () => {
    // Trigger initial reveal check
    revealOnScroll();
    
    // Optional: Enable custom cursor on desktop
    if (window.innerWidth > 768) {
        // Uncomment to enable custom cursor
        // createCursorEffect();
    }
});

// ========================
// Event Listeners
// ========================
window.addEventListener('scroll', () => {
    parallaxEffect();
    revealOnScroll();
});

// Recalculate on resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        revealOnScroll();
    }, 250);
});

// ========================
// Performance Optimization
// ========================
// Use requestAnimationFrame for smooth animations
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            parallaxEffect();
            ticking = false;
        });
        ticking = true;
    }
});

// ========================
// Page Load Animation
// ========================
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ========================
// Console Welcome Message
// ========================
console.log('%c🖤 Kawiarnia Aromato 🖤', 
    'font-size: 20px; font-weight: bold; color: #8B4513;');
console.log('%cStrona stworzona z pasją do kawy i kodowania!', 
    'font-size: 12px; color: #666;');
