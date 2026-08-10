/* ==========================================
   ATELIER ARCHITECTURE STUDIO
   Interactive Functionality
   ========================================== */

/* ==========================================
   CONFIG - Easy Customization
   ========================================== */
const CONFIG = {
    WHATSAPP_NUMBER: '917038944085', // Format: country code + number (no + or spaces)
    STUDIO_NAME: 'Atelier Architecture Studio',
    PRIMARY_ACCENT_COLOR: '#B08D57',
    DEFAULT_MESSAGE: 'Hi! I would like to discuss a potential architecture project with your team.',
};

/* ==========================================
   NAVIGATION - Sticky Scroll & Mobile Menu
   ========================================== */
const nav = document.getElementById('mainNav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav__link');

// Sticky nav with shrink effect on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile hamburger menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

/* ==========================================
   SMOOTH SCROLL for Anchor Links
   ========================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if href is just "#" (WhatsApp buttons)
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const navHeight = nav.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ==========================================
   SCROLL REVEAL ANIMATIONS
   ========================================== */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Unobserve after revealing to improve performance
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

/* ==========================================
   STATS COUNTER ANIMATION
   ========================================== */
const stats = document.querySelectorAll('.stat');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            animateStats();
        }
    });
}, {
    threshold: 0.5
});

// Observe the stats container
const statsContainer = document.querySelector('.stats__container');
if (statsContainer) {
    statsObserver.observe(statsContainer);
}

function animateStats() {
    stats.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const numberElement = stat.querySelector('.stat__number');
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const isDecimal = target % 1 !== 0;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                if (isDecimal) {
                    numberElement.textContent = current.toFixed(1);
                } else {
                    numberElement.textContent = Math.floor(current);
                }
                requestAnimationFrame(updateCounter);
            } else {
                if (isDecimal) {
                    numberElement.textContent = target.toFixed(1);
                } else {
                    numberElement.textContent = target;
                }
            }
        };
        
        updateCounter();
    });
}

/* ==========================================
   WHATSAPP INTEGRATION - Lead Capture
   ========================================== */

/**
 * Creates a WhatsApp deep link with pre-filled message
 * @param {string} message - The message to pre-fill
 * @returns {string} - WhatsApp URL
 */
function createWhatsAppLink(message) {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

/**
 * Opens WhatsApp with the provided message
 * @param {string} message - The message to send
 */
function openWhatsApp(message) {
    const url = createWhatsAppLink(message);
    window.open(url, '_blank');
}

// Nav CTA Button
const navCTA = document.getElementById('navCTA');
if (navCTA) {
    navCTA.addEventListener('click', (e) => {
        e.preventDefault();
        openWhatsApp(`Hi ${CONFIG.STUDIO_NAME}, I would like to book a consultation to discuss my architecture project. Please let me know your availability.`);
    });
}

// Hero CTA Buttons
const heroCTAs = document.querySelectorAll('.hero-cta');
heroCTAs.forEach(cta => {
    cta.addEventListener('click', (e) => {
        e.preventDefault();
        openWhatsApp(CONFIG.DEFAULT_MESSAGE);
    });
});

// Lead Capture Form Submission
const leadForm = document.getElementById('leadForm');
if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const projectType = document.getElementById('projectType').value;
        const message = document.getElementById('message').value.trim();
        
        // Validate form (basic check - HTML5 handles required fields)
        if (!name || !phone || !projectType || !message) {
            alert('Please fill in all fields before submitting.');
            return;
        }
        
        // Construct WhatsApp message
        const whatsappMessage = `
🏛️ *New Project Inquiry - ${CONFIG.STUDIO_NAME}*

👤 *Name:* ${name}
📱 *Phone:* ${phone}
🏗️ *Project Type:* ${projectType}

💬 *Message:*
${message}

---
Sent via ${CONFIG.STUDIO_NAME} website
        `.trim();
        
        // Visual feedback: Change button text
        const submitButton = leadForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Opening WhatsApp...';
        submitButton.style.opacity = '0.7';
        
        // Open WhatsApp with the message
        setTimeout(() => {
            openWhatsApp(whatsappMessage);
            
            // Reset button after a moment
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.style.opacity = '1';
                
                // Optional: Reset form after successful submission
                // leadForm.reset();
            }, 1000);
        }, 500);
    });
}

/* ==========================================
   PROJECT CARD INTERACTIONS
   ========================================== */
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const link = card.querySelector('.project-card__link');
    
    if (link) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get project details
            const title = card.querySelector('.project-card__title').textContent;
            const meta = card.querySelector('.project-card__meta').textContent;
            
            // Create WhatsApp message for project inquiry
            const projectMessage = `Hi ${CONFIG.STUDIO_NAME}, I'm interested in learning more about the "${title}" project (${meta}). Could you share more details about this work?`;
            
            openWhatsApp(projectMessage);
        });
    }
});

/* ==========================================
   PERFORMANCE OPTIMIZATIONS
   ========================================== */

// Lazy load images (for better performance on mobile)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    // Note: To enable lazy loading, change img src to data-src in HTML
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ==========================================
   ACCESSIBILITY ENHANCEMENTS
   ========================================== */

// Keyboard navigation for mobile menu
navToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navToggle.click();
    }
});

// Focus trap in mobile menu when open
document.addEventListener('keydown', (e) => {
    if (!navMenu.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.focus();
    }
});

// Announce page section changes to screen readers
const sections = document.querySelectorAll('section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            if (sectionId) {
                // Update URL hash without scrolling
                history.replaceState(null, null, `#${sectionId}`);
            }
        }
    });
}, {
    threshold: 0.5
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

/* ==========================================
   INITIALIZATION
   ========================================== */
console.log(`%c${CONFIG.STUDIO_NAME}`, `color: ${CONFIG.PRIMARY_ACCENT_COLOR}; font-size: 24px; font-weight: bold;`);
console.log('Website loaded successfully. WhatsApp integration active.');
console.log('Built by Quanta - Premium Web Solutions');
