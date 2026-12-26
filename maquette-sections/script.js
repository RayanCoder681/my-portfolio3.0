/**
 * Maquette interactive — Vie associative & Certifications
 * - filtres timeline
 * - modales détail (événements + certifications)
 * - animation d'apparition au scroll
 */
(() => {
  // -------- Filters (Community) --------
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const items = Array.from(document.querySelectorAll('.timeline-item'));

  function applyFilter(type) {
    items.forEach((item) => {
      const match = type === 'all' || item.dataset.type === type;
      item.classList.toggle('hidden', !match);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // -------- Modals --------
  const modals = Array.from(document.querySelectorAll('.modal'));
  let lastFocus = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const close = modal.querySelector('.modal-close');
    if (close) close.focus();
  }

  function closeModal(modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal.open')) {
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-modal]');
    if (opener) {
      e.preventDefault();
      openModal(opener.getAttribute('data-modal'));
      return;
    }
    if (e.target.closest('[data-close]')) {
      const modal = e.target.closest('.modal');
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach((m) => m.classList.contains('open') && closeModal(m));
    }
  });

  // -------- Scroll reveal --------
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const show = (el) => el.classList.add('visible');

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(show);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        show(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el) => io.observe(el));

  // -------- Smooth active nav hint (small touch) --------
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav a'));

  function syncNav() {
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach((a) => {
      const on = a.getAttribute('href') === `#${current}`;
      a.style.color = on ? '#00EFFF' : '';
    });
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();
})();
