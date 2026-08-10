/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   AMJ DANCE & FITNESS STUDIO
   Navigation JavaScript
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initWhatsApp();
});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MOBILE MENU
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const body = document.body;

  if (!menuToggle || !nav) return;

  // Toggle menu
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
    body.classList.toggle('no-scroll');
  });

  // Close menu when clicking nav links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      body.classList.remove('no-scroll');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('active') && 
        !nav.contains(e.target) && 
        !menuToggle.contains(e.target)) {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      body.classList.remove('no-scroll');
    }
  });

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      body.classList.remove('no-scroll');
    }
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   WHATSAPP INTEGRATION
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initWhatsApp() {
  const whatsappPhone = '919356427462'; // +91 93564 27462
  
  // Get contextual message based on current page
  function getContextualMessage() {
    const page = window.location.pathname.split('/').pop().replace('.html', '');
    
    const messages = {
      'index': 'Hi AMJ Dance & Fitness Studio, I would like to know more about your classes.',
      'about': 'Hi AMJ, I would like to know more about your studio.',
      'classes': 'Hi AMJ, I am interested in your classes.',
      'dance': 'Hi AMJ, I am interested in your dance classes.',
      'fitness': 'Hi AMJ, I am interested in your fitness programs.',
      'choreography': 'Hi AMJ, I am interested in wedding/event choreography.',
      'gallery': 'Hi AMJ, I saw your gallery and would like to know more.',
      'team': 'Hi AMJ, I would like to know more about your training programs.',
      'contact': 'Hi AMJ, I would like to get in touch with you.'
    };
    
    return messages[page] || messages['index'];
  }

  // Create WhatsApp floating button
  createWhatsAppButton();

  // Add click handlers to all WhatsApp links/buttons
  const whatsappButtons = document.querySelectorAll('[data-whatsapp], .whatsapp-btn, .btn-whatsapp');
  
  whatsappButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Get custom message from data attribute or use contextual
      const customMessage = button.getAttribute('data-message');
      const message = customMessage || getContextualMessage();
      
      openWhatsApp(whatsappPhone, message);
    });
  });
}

function createWhatsAppButton() {
  // Check if button already exists
  if (document.querySelector('.whatsapp-float')) return;

  const whatsappFloat = document.createElement('a');
  whatsappFloat.className = 'whatsapp-float';
  whatsappFloat.setAttribute('href', '#');
  whatsappFloat.setAttribute('aria-label', 'Contact us on WhatsApp');
  whatsappFloat.innerHTML = `
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-5.203 1.393 1.405-5.233-0.321-0.526c-1.362-2.22-2.078-4.787-2.078-7.423 0-7.51 6.11-13.617 13.617-13.617s13.617 6.107 13.617 13.617c0 7.51-6.11 13.617-13.617 13.617zM21.567 18.303c-0.307-0.153-1.813-0.893-2.093-0.997-0.28-0.103-0.483-0.153-0.687 0.153s-0.79 0.997-0.969 1.2c-0.177 0.203-0.357 0.227-0.663 0.073-0.307-0.153-1.295-0.477-2.467-1.52-0.913-0.813-1.53-1.82-1.707-2.127s-0.020-0.473 0.133-0.627c0.14-0.133 0.307-0.35 0.46-0.523 0.153-0.177 0.203-0.3 0.307-0.5 0.103-0.203 0.050-0.377-0.023-0.53-0.077-0.153-0.687-1.653-0.94-2.267-0.247-0.597-0.497-0.517-0.687-0.527-0.177-0.007-0.38-0.010-0.583-0.010s-0.533 0.073-0.813 0.377c-0.28 0.303-1.070 1.043-1.070 2.547s1.093 2.953 1.247 3.157c0.153 0.203 2.143 3.273 5.193 4.587 0.727 0.313 1.293 0.5 1.733 0.64 0.73 0.23 1.393 0.197 1.92 0.12 0.587-0.087 1.813-0.74 2.067-1.453 0.253-0.717 0.253-1.33 0.177-1.453-0.073-0.127-0.277-0.203-0.583-0.357z"/>
    </svg>
  `;

  // Add click handler
  whatsappFloat.addEventListener('click', (e) => {
    e.preventDefault();
    const message = 'Hi AMJ Dance & Fitness Studio, I would like to know more about your classes.';
    openWhatsApp('919356427462', message);
  });

  document.body.appendChild(whatsappFloat);
}

function openWhatsApp(phone, message) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${phone}?text=${encodedMessage}`;
  window.open(whatsappURL, '_blank');
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   CALL FUNCTIONALITY
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initCallButtons() {
  const callButtons = document.querySelectorAll('[data-call], .call-btn, .btn-call');
  const phoneNumber = '+919356427462';

  callButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = `tel:${phoneNumber}`;
    });
  });
}

// Initialize call buttons if they exist
document.addEventListener('DOMContentLoaded', initCallButtons);
