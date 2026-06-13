/* ============================================
   DELTA COSTRUZIONI - SCRIPT.JS
   Script globale del sito
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initFadeIn();
  initFAQ();
  initGalleryFilters();
  initLightbox();
  initContactForm();
  initCookieBanner();
  initStatsCounter();
  setActiveNavLink();
  setCurrentYear();
});

/* ---------- NAVBAR STICKY ---------- */
function initNavbar() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- MOBILE MENU ---------- */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const body = document.body;
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Chiusura su click su link
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      body.style.overflow = '';
    });
  });
}

/* ---------- ACTIVE NAV LINK ---------- */
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---------- FADE-IN ON SCROLL ---------- */
function initFadeIn() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ---------- STATS COUNTER ---------- */
function initStatsCounter() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.counter, 10);
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
}

/* ---------- FAQ ACCORDION ---------- */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      // Chiudi tutti gli altri
      faqItems.forEach(other => other.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
}

/* ---------- GALLERY FILTERS ---------- */
function initGalleryFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.full-gallery-grid .gallery-item');
  if (!buttons.length || !items.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach(item => {
        const matches = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hide', !matches);
      });
    });
  });
}

/* ---------- LIGHTBOX ---------- */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.full-gallery-grid .gallery-item');
  const lightbox = document.getElementById('lightbox');
  if (!galleryItems.length || !lightbox) return;

  const lightboxTitle = lightbox.querySelector('.lightbox-title');
  const lightboxCategory = lightbox.querySelector('.lightbox-category');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const title = item.dataset.title || 'Progetto';
      const category = item.dataset.categoryLabel || 'Lavoro Realizzato';
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxCategory) lightboxCategory.textContent = category;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
}

/* ---------- CONTACT FORM VALIDATION ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const showError = (input, message) => {
    input.classList.add('error');
    let err = input.parentElement.querySelector('.error-message');
    if (err) err.textContent = message;
  };

  const clearError = (input) => {
    input.classList.remove('error');
  };

  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', () => clearError(input));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector('#nome');
    const surname = form.querySelector('#cognome');
    const phone = form.querySelector('#telefono');
    const email = form.querySelector('#email');
    const tipo = form.querySelector('#tipo');
    const message = form.querySelector('#messaggio');
    const privacy = form.querySelector('#privacy');

    if (name && !name.value.trim()) {
      showError(name, 'Inserisci il tuo nome');
      valid = false;
    }
    if (surname && !surname.value.trim()) {
      showError(surname, 'Inserisci il tuo cognome');
      valid = false;
    }
    if (phone && !phone.value.trim()) {
      showError(phone, 'Inserisci il tuo numero di telefono');
      valid = false;
    } else if (phone && !/^[+\d\s\-()]{6,20}$/.test(phone.value.trim())) {
      showError(phone, 'Numero di telefono non valido');
      valid = false;
    }
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError(email, 'Inserisci la tua email');
        valid = false;
      } else if (!emailRegex.test(email.value.trim())) {
        showError(email, 'Email non valida');
        valid = false;
      }
    }
    if (tipo && !tipo.value) {
      showError(tipo, 'Seleziona il tipo di lavoro');
      valid = false;
    }
    if (message && message.value.trim().length < 10) {
      showError(message, 'Il messaggio deve contenere almeno 10 caratteri');
      valid = false;
    }
    if (privacy && !privacy.checked) {
      const errEl = privacy.parentElement.querySelector('.error-message');
      if (errEl) {
        errEl.textContent = 'Devi accettare la privacy policy';
        errEl.style.display = 'block';
      }
      valid = false;
    } else if (privacy) {
      const errEl = privacy.parentElement.querySelector('.error-message');
      if (errEl) errEl.style.display = 'none';
    }

    if (valid) {
      const success = form.querySelector('.form-success');
      if (success) {
        success.classList.add('visible');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
      setTimeout(() => {
        if (success) success.classList.remove('visible');
      }, 6000);
    }
  });
}

/* ---------- COOKIE BANNER ---------- */
function initCookieBanner() {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const consent = localStorage.getItem('delta_cookie_consent');

  if (!consent) {
    setTimeout(() => banner.classList.add('visible'), 1000);
  }

  const acceptAll = banner.querySelector('[data-cookie="accept-all"]');
  const acceptNecessary = banner.querySelector('[data-cookie="accept-necessary"]');
  const manage = banner.querySelector('[data-cookie="manage"]');

  const closeBanner = (value) => {
    localStorage.setItem('delta_cookie_consent', value);
    banner.classList.remove('visible');
  };

  if (acceptAll) acceptAll.addEventListener('click', () => closeBanner('all'));
  if (acceptNecessary) acceptNecessary.addEventListener('click', () => closeBanner('necessary'));
  if (manage) manage.addEventListener('click', () => {
    window.location.href = 'privacy.html#cookie';
  });
}

/* ---------- ANNO CORRENTE FOOTER ---------- */
function setCurrentYear() {
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}
