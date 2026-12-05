document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header--home');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 120);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal Animations (only hide below-the-fold elements initially)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-section');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('will-reveal');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.96) {
        el.classList.add('will-reveal');
        observer.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Animated Count-Up Metrics
     ------------------------------------------------------------------------ */
  const countEls = document.querySelectorAll('[data-count-to]');
  const runCountUp = (el) => {
    const target = Number(el.dataset.countTo);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  if (!prefersReducedMotion && 'IntersectionObserver' in window && countEls.length) {
    const statsCard = document.querySelector('.stats-card');
    if (statsCard) {
      let hasAnimatedStats = false;
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimatedStats) {
              hasAnimatedStats = true;
              countEls.forEach((el) => runCountUp(el));
              statsObserver.disconnect();
            }
          });
        },
        { threshold: 0.35 }
      );
      statsObserver.observe(statsCard);
    }
  }

  /* ------------------------------------------------------------------------
     4. Cursor-Tracking Glass Spotlight on Cards
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Services Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-pill');
  const serviceCards = document.querySelectorAll('.service-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('filter-pill--active', active);
        b.setAttribute('aria-selected', String(active));
      });

      serviceCards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.classList.remove('is-filtering-in');
        if (matches) {
          card.classList.remove('is-filtered-out', 'will-reveal');
          card.classList.add('is-visible');
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
        } else {
          card.classList.add('is-filtered-out');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. "Request for quotation" Buttons -> Scroll & Pre-select Service
     ------------------------------------------------------------------------ */
  const serviceSelect = document.getElementById('contact-service');
  const contactSection = document.getElementById('contact');
  document.querySelectorAll('[data-quote-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetService = btn.dataset.quoteService;
      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      const nameInput = document.getElementById('contact-name');
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 550);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Interactive Testimonials Carousel
     ------------------------------------------------------------------------ */
  const testimonials = [
    {
      quote:
        '"EPTECH transformed our legacy systems into a high-performance cloud architecture. Their attention to detail and technical depth is unmatched in the industry."',
      name: 'Sarah Jenkins',
      role: 'CTO, VERTEX DYNAMICS',
      avatar: 'assets/home/avatar-sarah.png',
    },
    {
      quote:
        '"Building DaleelFM with EPTECH unified clinical protocols and exam preparation for thousands of family medicine practitioners across the Kingdom with remarkable speed."',
      name: 'Dr. Khalid Al-Mansour',
      role: 'DIGITAL HEALTH DIRECTOR, SSFCM',
      avatar: 'assets/home/avatar-sarah.png',
    },
    {
      quote:
        '"From brand identity to live event orchestration for Storm 26, EPTECH delivered seamless engineering and a truly world-class digital attendee experience."',
      name: 'Noura Al-Harbi',
      role: 'HEAD OF EXPERIENCES, STORM EVENTS',
      avatar: 'assets/home/avatar-sarah.png',
    },
  ];

  let currentTestimonial = 0;
  const cardEl = document.getElementById('testimonial-card');
  const quoteEl = document.getElementById('testimonial-quote');
  const nameEl = document.getElementById('testimonial-name');
  const roleEl = document.getElementById('testimonial-role');
  const avatarEl = document.getElementById('testimonial-avatar');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');

  const renderTestimonial = (index) => {
    if (!cardEl || !quoteEl || !nameEl || !roleEl || !avatarEl) return;
    cardEl.classList.add('is-switching');
    setTimeout(() => {
      const item = testimonials[index];
      quoteEl.textContent = item.quote;
      nameEl.textContent = item.name;
      roleEl.textContent = item.role;
      avatarEl.src = item.avatar;
      avatarEl.alt = item.name;
      cardEl.classList.remove('is-switching');
    }, 220);
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
      renderTestimonial(currentTestimonial);
    });

    nextBtn.addEventListener('click', () => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    });
  }

  /* ------------------------------------------------------------------------
     8. Ready to Build Your Future Form
     ------------------------------------------------------------------------ */
  const callForm = document.getElementById('call-request-form');
  const workEmailInput = document.getElementById('work-email');
  const callStatus = document.getElementById('call-request-status');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (callForm && workEmailInput && callStatus) {
    callForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = workEmailInput.value.trim();
      if (!emailPattern.test(email)) {
        callStatus.textContent = 'Please enter a valid work email address.';
        callStatus.classList.add('form-feedback--error');
        workEmailInput.focus();
        return;
      }
      callStatus.textContent = 'Request received! Our strategy team will reach out shortly.';
      callStatus.classList.remove('form-feedback--error');
      workEmailInput.value = '';
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Mode Tabs (General Inquiry vs Schedule a Meeting)
     ------------------------------------------------------------------------ */
  const inquiryTabs = document.querySelectorAll('.inquiry-tab');
  const meetingFields = document.getElementById('meeting-fields');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');

  inquiryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const isMeeting = tab.dataset.inquiryMode === 'meeting';
      inquiryTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('inquiry-tab--active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (meetingFields) {
        meetingFields.hidden = !isMeeting;
      }
      if (contactSubmitBtn) {
        contactSubmitBtn.textContent = isMeeting ? 'SCHEDULE MEETING NOW' : 'GET STARTED NOW';
      }
    });
  });

  /* ------------------------------------------------------------------------
     10. Main Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-form-status');

  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value.trim();
      const phone = document.getElementById('contact-phone')?.value.trim();
      const message = document.getElementById('contact-message')?.value.trim();

      if (!name || !phone || !message) {
        contactStatus.textContent = 'Please complete your name, phone number, and project details.';
        contactStatus.classList.add('form-feedback--error');
        return;
      }

      const isMeeting = meetingFields && !meetingFields.hidden;
      contactStatus.textContent = isMeeting
        ? `Thank you, ${name}! Your meeting request has been submitted.`
        : `Thank you, ${name}! Your inquiry has been received — we will be in touch soon.`;
      contactStatus.classList.remove('form-feedback--error');
      contactForm.reset();
    });
  }
});
