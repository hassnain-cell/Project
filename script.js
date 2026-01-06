(function () {
  'use strict';

  // Run after DOM is ready
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    handleNavbar();
    handleForms();
    smoothLinks();
  }

  /* Navbar (future‑proof) */
  function handleNavbar() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    // Sticky shadow on scroll
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  /* Form Validation & Submit */
  function handleForms() {
    const forms = document.querySelectorAll('form');
    if (!forms.length) return;

    forms.forEach(form => {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        const inputs = form.querySelectorAll('input, select, textarea');
        let valid = true;

        inputs.forEach(input => {
          if (input.hasAttribute('required') && !input.value.trim()) {
            valid = false;
            showError(input, 'This field is required');
          } else {
            clearError(input);
          }
        });

        if (valid) {
          showSuccess(form);
          form.reset();
        }
      });
    });
  }

  function showError(input, message) {
    input.style.borderColor = '#ff4d4d';

    let msg = input.nextElementSibling;
    if (!msg || !msg.classList.contains('error-msg')) {
      msg = document.createElement('small');
      msg.className = 'error-msg';
      input.after(msg);
    }
    msg.textContent = message;
  }

  function clearError(input) {
    input.style.borderColor = '#0ee6b7';
    const msg = input.nextElementSibling;
    if (msg && msg.classList.contains('error-msg')) msg.remove();
  }

  function showSuccess(form) {
    const alert = document.createElement('div');
    alert.textContent = 'Form submitted successfully!';
    alert.style.background = '#0ee6b7';
    alert.style.color = '#000';
    alert.style.padding = '12px';
    alert.style.marginTop = '10px';
    alert.style.borderRadius = '6px';

    form.appendChild(alert);
    setTimeout(() => alert.remove(), 3000);
  }

  /* Smooth Anchor Scrolling */
  function smoothLinks() {
    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
