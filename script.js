document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.getElementById('primary-nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Language switcher active state
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      langButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('lang-btn--active', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
  });

  // Newsletter form validation & confirmation
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const statusEl = document.getElementById('newsletter-status');

  if (form && emailInput && statusEl) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        statusEl.textContent = 'Please enter a valid email address.';
        statusEl.classList.add('newsletter-status--error');
        emailInput.focus();
        return;
      }

      statusEl.textContent = 'Subscribed! Thank you for joining EPTECH insights.';
      statusEl.classList.remove('newsletter-status--error');
      emailInput.value = '';
    });
  }
});
