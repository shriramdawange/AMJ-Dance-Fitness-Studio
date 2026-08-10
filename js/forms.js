/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   AMJ DANCE & FITNESS STUDIO
   Form Validation & Handling
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initEnquiryForms();
});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   CONTACT FORM
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', handleFormSubmit);

  // Real-time validation
  const inputs = contactForm.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateField(input);
      }
    });
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ENQUIRY FORMS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initEnquiryForms() {
  const enquiryForms = document.querySelectorAll('.enquiry-form');
  
  enquiryForms.forEach(form => {
    form.addEventListener('submit', handleFormSubmit);
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FORM SUBMISSION HANDLER
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  
  // Validate all fields
  let isValid = true;
  const inputs = form.querySelectorAll('input, textarea, select');
  
  inputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  if (!isValid) {
    showNotification('Please fill in all required fields correctly', 'error');
    return;
  }

  // Disable submit button
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'SENDING...';

  // Collect form data
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Here you would normally send to a backend
  // For static deployment, we'll redirect to WhatsApp or show success
  
  // Simulate API call
  setTimeout(() => {
    // Success
    showNotification('Thank you! We will contact you soon.', 'success');
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;

    // Optional: Open WhatsApp with form details
    const message = createWhatsAppMessage(data);
    // Uncomment to auto-open WhatsApp:
    // openWhatsApp('919356427462', message);
  }, 1500);
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FIELD VALIDATION
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.name;
  const required = field.hasAttribute('required');

  // Remove previous error
  removeError(field);

  // Check if required and empty
  if (required && !value) {
    showError(field, 'This field is required');
    return false;
  }

  // Validate based on field type
  switch(fieldName) {
    case 'name':
      if (value && value.length < 2) {
        showError(field, 'Name must be at least 2 characters');
        return false;
      }
      break;

    case 'email':
      if (value && !isValidEmail(value)) {
        showError(field, 'Please enter a valid email address');
        return false;
      }
      break;

    case 'phone':
      if (value && !isValidPhone(value)) {
        showError(field, 'Please enter a valid phone number');
        return false;
      }
      break;

    case 'message':
      if (value && value.length < 10) {
        showError(field, 'Message must be at least 10 characters');
        return false;
      }
      break;
  }

  return true;
}

function showError(field, message) {
  field.classList.add('error');
  
  const errorElement = document.createElement('span');
  errorElement.className = 'error-message';
  errorElement.textContent = message;
  
  field.parentElement.appendChild(errorElement);
}

function removeError(field) {
  field.classList.remove('error');
  
  const errorMessage = field.parentElement.querySelector('.error-message');
  if (errorMessage) {
    errorMessage.remove();
  }
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   VALIDATION HELPERS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  // Indian phone number format (10 digits)
  const phoneRegex = /^[6-9]\d{9}$/;
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  return phoneRegex.test(cleanPhone);
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   NOTIFICATION SYSTEM
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add to page
  document.body.appendChild(notification);

  // Trigger animation
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);

  // Remove after 5 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
}

// Add notification styles
const notificationStyles = `
  <style>
    .notification {
      position: fixed;
      top: 2rem;
      right: 2rem;
      padding: 1rem 1.5rem;
      background: var(--color-dark-2, #111);
      color: white;
      border-left: 4px solid var(--color-orange, #FF6B35);
      border-radius: 4px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      z-index: 10000;
      opacity: 0;
      transform: translateX(400px);
      transition: all 0.3s ease;
      max-width: 400px;
      font-size: 0.9375rem;
    }

    .notification.show {
      opacity: 1;
      transform: translateX(0);
    }

    .notification-success {
      border-left-color: #4CAF50;
    }

    .notification-error {
      border-left-color: #f44336;
    }

    .notification-info {
      border-left-color: var(--color-orange, #FF6B35);
    }

    @media (max-width: 767px) {
      .notification {
        top: 1rem;
        right: 1rem;
        left: 1rem;
        max-width: none;
      }
    }

    .error-message {
      display: block;
      color: #f44336;
      font-size: 0.8125rem;
      margin-top: 0.5rem;
    }

    input.error,
    textarea.error,
    select.error {
      border-color: #f44336 !important;
    }
  </style>
`;

document.head.insertAdjacentHTML('beforeend', notificationStyles);

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   WHATSAPP MESSAGE CREATOR
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function createWhatsAppMessage(formData) {
  let message = `Hi AMJ Dance & Fitness Studio,\n\n`;
  message += `New enquiry from website:\n\n`;
  
  if (formData.name) message += `Name: ${formData.name}\n`;
  if (formData.phone) message += `Phone: ${formData.phone}\n`;
  if (formData.email) message += `Email: ${formData.email}\n`;
  if (formData.interest) message += `Interested In: ${formData.interest}\n`;
  if (formData.message) message += `\nMessage: ${formData.message}`;

  return message;
}

function openWhatsApp(phone, message) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${phone}?text=${encodedMessage}`;
  window.open(whatsappURL, '_blank');
}
