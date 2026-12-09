document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header on Scroll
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
     2. Scroll Reveal Animations (below-the-fold progressive enhancement)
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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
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
     3. Cursor-Tracking Glass Spotlight on Cards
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
     4. Category Filter Pills (Portfolio & Showcases pages)
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('[data-page-filter]');
  const filterTargets = document.querySelectorAll('[data-filter-tags]');

  if (filterPills.length && filterTargets.length) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const selected = pill.dataset.pageFilter;
        filterPills.forEach((btn) => {
          const active = btn === pill;
          btn.classList.toggle('filter-pill--active', active);
          btn.setAttribute('aria-selected', String(active));
        });

        filterTargets.forEach((item) => {
          const tags = (item.dataset.filterTags || '').split(',');
          const matches = selected === 'all' || tags.includes(selected);
          item.classList.remove('is-filtering-in');
          if (matches) {
            item.classList.remove('is-filtered-out', 'will-reveal');
            item.classList.add('is-visible');
            void item.offsetWidth;
            item.classList.add('is-filtering-in');
          } else {
            item.classList.add('is-filtered-out');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Interactive Highlight Carousel (VC Cards & MJRB App Screenshots)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-carousel-group]').forEach((group) => {
    const items = Array.from(group.querySelectorAll('[data-carousel-item]'));
    const prevBtn = group.querySelector('[data-carousel-prev]');
    const nextBtn = group.querySelector('[data-carousel-next]');
    if (!items.length || !prevBtn || !nextBtn) return;

    let activeIdx = 0;
    const highlight = (idx) => {
      items.forEach((item, i) => {
        item.classList.toggle('is-highlighted', i === idx);
      });
    };

    prevBtn.addEventListener('click', () => {
      activeIdx = (activeIdx - 1 + items.length) % items.length;
      highlight(activeIdx);
    });

    nextBtn.addEventListener('click', () => {
      activeIdx = (activeIdx + 1) % items.length;
      highlight(activeIdx);
    });
  });

  /* ------------------------------------------------------------------------
     6. Animated Count-Up for Bento Metrics (venture-project.html)
     ------------------------------------------------------------------------ */
  const metricEls = document.querySelectorAll('[data-metric-target]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && metricEls.length) {
    const animateMetric = (el) => {
      const target = parseFloat(el.dataset.metricTarget);
      const decimals = Number(el.dataset.metricDecimals || 0);
      const suffix = el.dataset.metricSuffix || '';
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = (target * eased).toFixed(decimals);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${target.toFixed(decimals)}${suffix}`;
        }
      };

      requestAnimationFrame(tick);
    };

    const bentoGrid = document.querySelector('.bento-grid');
    if (bentoGrid) {
      let ran = false;
      const metricObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !ran) {
              ran = true;
              metricEls.forEach(animateMetric);
              metricObs.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      metricObs.observe(bentoGrid);
    }
  }
});
