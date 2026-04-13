/* ============================================================
   VOE RJ — Main JavaScript
   Vanilla ES6+ · No frameworks
   ============================================================ */

'use strict';

/* ─── Data: Flights ─────────────────────────────────────── */
const FLIGHTS = [
  {
    id: 'errejota',
    name: 'Voo #Errejota',
    subtitle: 'Extraordinário',
    duration: '35 min',
    priceOld: 1399,
    priceNew: 999,
    badge: '⚡ Entrada Perfeita',
    badgeClass: 'badge-express',
    description: 'Perfeito para conhecer as principais maravilhas do Rio em um trajeto extraordinário pela cidade maravilhosa.',
    features: ['Orla de Copacabana', 'Praias Zona Sul', 'Maravilhas'],
    rating: 4.9,
    reviews: 1240,
    image: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=600&q=80',
    href: 'flight-errejota.html',
    featured: false,
    category: 'rapido'
  },
  {
    id: 'rio-40-graus',
    name: 'Voo Rio 40 Graus',
    subtitle: 'Voo Completo',
    duration: '45 min',
    priceOld: 1999,
    priceNew: 1599,
    badge: '🏆 Mais Vendido',
    badgeClass: 'badge-classic',
    description: 'Conheça todas as maravilhas do Rio de Janeiro em um voo completo pelos principais pontos da cidade.',
    features: ['Cristo Redentor', 'Pão de Açúcar', 'Baía de Guanabara'],
    rating: 4.9,
    reviews: 3870,
    image: 'https://images.unsplash.com/photo-1544989164-31e7e08c1793?w=600&q=80',
    href: 'flight-rio-40-graus.html',
    featured: true,
    category: 'premium'
  },
  {
    id: 'doors-off',
    name: 'Voo Doors OFF',
    subtitle: 'Adrenalina',
    duration: '35 min',
    priceOld: 1799,
    priceNew: 1399,
    badge: '📸 Aventura',
    badgeClass: 'badge-doorsoff',
    description: 'Voo repleto de emoção e adrenalina com helicóptero sem portas num passeio perfeito para quem quer fotografar a cidade maravilhosa de um angulo inesquecível com todo conforto e segurança.',
    features: ['Portas Removidas', 'Ideal para Fotos', 'Adrenalina Total'],
    rating: 4.9,
    reviews: 620,
    image: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=600&q=80',
    href: 'flight-doors-off.html',
    featured: false,
    category: 'premium'
  },
  {
    id: 'cidade-maravilhosa',
    name: 'Voo Cidade Maravilhosa',
    subtitle: 'Melhor do Rio',
    duration: '60 min',
    priceOld: 2499,
    priceNew: 1999,
    badge: '👑 Experiência Completa',
    badgeClass: 'badge-vip',
    description: 'Passeio de Helicóptero perfeito para você conhecer tudo o que há de melhor na cidade maravilhosa.',
    features: ['Niterói + MAC', 'Prainha + Grumari', '60 min de voo'],
    rating: 5.0,
    reviews: 410,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
    href: 'flight-cidade-maravilhosa.html',
    featured: false,
    category: 'premium'
  },
  {
    id: 'exclusivo-vip',
    name: 'Voo Exclusivo VIP',
    subtitle: 'Para 2 pessoas',
    duration: '35 min',
    priceOld: 2999,
    priceNew: 2499,
    badge: '❤️ Exclusivo',
    badgeClass: 'badge-romantic',
    description: 'Voo privativo para apenas 2 pessoas mais o piloto. Perfeito para você viver uma experiência inesquecível com privacidade.',
    features: ['Aeronave Privativa', 'Para Casais', 'Privacidade Total'],
    rating: 5.0,
    reviews: 184,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    href: 'flight-exclusivo-vip.html',
    featured: true,
    category: 'premium'
  }
];

/* ─── Data: Blog Posts ──────────────────────────────────── */
const BLOG_POSTS = [
  { title: '30 Passeios no Rio de Janeiro para Fazer com a Família', category: 'Turismo', img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c71e?w=400&q=75', href: 'blog-passeios-rio.html' },
  { title: 'Sobrevoando Copacabana: Dicas para um Passeio Inesquecível', category: 'Helicóptero', img: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=400&q=75', href: 'blog-copacabana.html' },
  { title: 'Conheça o Rio de Cima: Guia para Passeios de Helicóptero', category: 'Guia', img: 'https://images.unsplash.com/photo-1544989164-31e7e08c1793?w=400&q=75', href: 'blog-guia-helicoptero.html' },
  { title: 'Melhores Passeios de Helicóptero no Brasil', category: 'Brasil', img: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=400&q=75', href: 'blog-melhores-brasil.html' },
  { title: 'Quanto Custa um Passeio de Helicóptero no Rio?', category: 'Dicas', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=75', href: 'blog-quanto-custa.html' },
  { title: '19 Curiosidades Incríveis sobre o Rio de Janeiro', category: 'Curiosidades', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=75', href: 'blog-curiosidades-rio.html' },
  { title: 'Passeios com Crianças no Rio de Janeiro', category: 'Família', img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c71e?w=400&q=75', href: 'blog-criancas-rio.html' },
  { title: 'Melhores Passeios no Rio em Outubro', category: 'Temporada', img: 'https://images.unsplash.com/photo-1544989164-31e7e08c1793?w=400&q=75', href: 'blog-outubro-rio.html' },
  { title: '10 Erros para Não Cometer numa Viagem ao Rio', category: 'Dicas', img: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=400&q=75', href: 'blog-erros-viagem.html' },
  { title: '14 Curiosidades sobre o Cristo Redentor + Bônus', category: 'Curiosidades', img: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c71e?w=400&q=75', href: 'blog-cristo-redentor.html' }
];

/* ─── Utils ─────────────────────────────────────────────── */
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
const fmt = (n) => n.toLocaleString('pt-BR');

/* ─── Render Flight Cards ───────────────────────────────── */
function renderFlightCards(container, flights) {
  if (!container) return;
  container.innerHTML = flights.map(f => `
    <div class="flight-card ${f.featured ? 'featured' : ''} reveal" data-category="${f.category}">
      <div class="flight-card-img">
        <img src="${f.image}" alt="${f.name} — VOE RJ" loading="lazy" />
        <div class="flight-card-img-overlay"></div>
        <span class="flight-card-badge ${f.badgeClass}">${f.badge}</span>
        <div class="flight-card-duration">
          <i class="fa-regular fa-clock"></i> ${f.duration}
        </div>
      </div>
      <div class="flight-card-body">
        <div>
          <div class="flight-card-title">${f.name}</div>
          <div class="flight-card-subtitle">${f.subtitle}</div>
        </div>
        <p class="flight-card-desc">${f.description}</p>
        <div class="flight-features">
          ${f.features.map(ft => `<span class="flight-feature-pill"><i class="fa-solid fa-check" style="color:var(--primary);font-size:.6rem;"></i>${ft}</span>`).join('')}
        </div>
        <div class="flight-rating">
          <span class="flight-stars">${'★'.repeat(Math.floor(f.rating))}</span>
          <strong style="font-family:var(--font-mono);font-size:.8125rem;">${f.rating}</strong>
          <span class="flight-reviews">(${fmt(f.reviews)} avaliações)</span>
        </div>
        <div class="flight-pricing">
          <div class="flight-price-old">De R$ ${fmt(f.priceOld)}</div>
          <div class="flight-price-row">
            <span class="flight-price-new">R$ ${fmt(f.priceNew)}</span>
            <span class="flight-price-note">no PIX · por pessoa</span>
          </div>
        </div>
        <div class="flight-card-cta">
          <a href="${f.href}" class="btn btn-primary w-full">
            <i class="fa-solid fa-helicopter"></i> Ver Detalhes
          </a>
        </div>
      </div>
    </div>
  `).join('');

  // Re-init tilt after render
  if (window.VanillaTilt) initTilt();
}

/* ─── Render Blog Swiper ────────────────────────────────── */
function renderBlogCards() {
  const wrapper = $('#blogSwiperWrapper');
  if (!wrapper) return;
  wrapper.innerHTML = BLOG_POSTS.map(p => `
    <div class="swiper-slide" style="height:auto;">
      <div class="blog-card">
        <div class="blog-card-img">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="blog-card-body">
          <span class="blog-card-category">${p.category}</span>
          <h3 class="blog-card-title">${p.title}</h3>
          <a href="${p.href}" class="blog-card-link">Ler artigo <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  `).join('');
}

/* ─── Hero Carousel ─────────────────────────────────────── */
function initHeroCarousel() {
  const slides = $$('.hero-slide');
  const contents = $$('[id^="hero-content-"]');
  const dots = $$('.hero-dot');
  let current = 0;
  let timer = null;

  function goTo(idx) {
    slides[current].classList.remove('active');
    contents[current].style.display = 'none';
    dots[current].classList.remove('active');

    current = idx;

    slides[current].classList.add('active');
    // Show content and restart CSS animations (badge, title, CTAs)
    const content = contents[current];
    content.style.display = 'block';
    content.querySelectorAll('.hero-badge, .hero-title, .hero-ctas').forEach(el => {
      el.style.animation = 'none';
      void el.offsetWidth; // force reflow
      el.style.animation = '';
    });
    dots[current].classList.add('active');
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.slide);
      goTo(idx);
      startTimer();
    });
  });

  startTimer();
}

/* ─── Sparkles ──────────────────────────────────────────── */
function initSparkles() {
  const container = $('#sparkles');
  if (!container) return;
  for (let i = 0; i < 24; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${2 + Math.random() * 4}px;
      height: ${2 + Math.random() * 4}px;
      animation-delay: ${Math.random() * 4}s;
      animation-duration: ${2 + Math.random() * 3}s;
      opacity: ${0.3 + Math.random() * 0.7};
    `;
    container.appendChild(s);
  }
}

/* ─── Navbar Behavior ───────────────────────────────────── */
function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  let lastScroll = 0;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Scrolled state
        if (scrollY > 60) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        // Hide on scroll down, show on scroll up
        if (scrollY > lastScroll && scrollY > 200) {
          navbar.classList.add('hidden');
        } else {
          navbar.classList.remove('hidden');
        }

        lastScroll = scrollY;
        ticking = false;
      });
      ticking = true;
    }
  });

  // Active nav link on section enter
  const sections = $$('section[id], footer[id]');
  const navLinks = $$('.nav-link');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        navLinks.forEach(l => l.classList.remove('active'));
        const active = navLinks.find(l => l.getAttribute('href') === id);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
}

/* ─── Mobile Menu ───────────────────────────────────────── */
function initMobileMenu() {
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
}

window.closeMobileMenu = function () {
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  if (!hamburger || !mobileMenu) return;
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
};

/* ─── Scroll Reveal ─────────────────────────────────────── */
function initScrollReveal() {
  const elements = $$('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ─── Counter Animation ─────────────────────────────────── */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const isDecimal = el.dataset.decimal === 'true';
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = target * ease;

    if (isDecimal) {
      el.textContent = current.toFixed(1) + suffix;
    } else {
      el.textContent = Math.floor(current).toLocaleString('pt-BR') + suffix;
    }

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counters = $$('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ─── FAQ Accordion ─────────────────────────────────────── */
function initFAQ() {
  const items = $$('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ─── Flights Carousel ──────────────────────────────────── */
function initFlightsCarousel() {
  const section = document.querySelector('.flights-section');
  if (!section) return;

  // Premium light redesign: keep flight cards in a stable editorial grid.
  // A moving carousel made the products feel less curated.
  const grid = section.querySelector('.flights-grid');
  if (!grid) return;
  grid.querySelectorAll('.flight-card').forEach(c => c.classList.add('visible'));
}

/* ─── Vanilla Tilt ──────────────────────────────────────── */
function initTilt() {
  if (!window.VanillaTilt) return;
  // Exclude cards inside the carousel track (they're moving — tilt looks odd)
  const cards = $$('.flight-card').filter(c => !c.closest('.flights-carousel-track'));
  VanillaTilt.init(cards, {
    max: 2,
    speed: 400,
    glare: false,
    scale: 1.005,
    perspective: 1000
  });
}

/* ─── Reviews Swiper ────────────────────────────────────── */
function initReviewsSwiper() {
  if (!window.Swiper || !document.querySelector('#reviewsSwiper')) return;
  new Swiper('#reviewsSwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    speed: 6000,
    freeMode: true,
    autoplay: { delay: 0, disableOnInteraction: false },
    pagination: false,
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 30 },
      1024: { slidesPerView: 3, spaceBetween: 40 }
    }
  });
}

/* ─── Blog Swiper ───────────────────────────────────────── */
function initBlogSwiper() {
  if (!window.Swiper) return;
  const swiper = new Swiper('#blogSwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    breakpoints: {
      640:  { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });

  const prev = $('#blogPrev');
  const next = $('#blogNext');
  if (prev) prev.addEventListener('click', () => swiper.slidePrev());
  if (next) next.addEventListener('click', () => swiper.slideNext());
}

/* ─── Flight Filter (flights.html) ─────────────────────── */
function initFlightFilter() {
  const pills = $$('.filter-pill');
  if (!pills.length) return;

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.filter;
      const cards = $$('.flight-card');

      cards.forEach(card => {
        if (filter === 'todos' || card.dataset.category === filter) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => { card.style.display = 'none'; }, 350);
        }
      });
    });
  });
}

/* ─── Booking Calculator (flight detail pages) ──────────── */
function initBookingCalculator() {
  const paxSelect = $('#paxSelect');
  const basePriceEl = document.querySelector('[data-base-price]');
  if (!paxSelect || !basePriceEl) return;

  const base = parseFloat(basePriceEl.dataset.basePrice);

  const pixTotal  = $('#pixTotal');
  const cardTotal = $('#cardTotal');
  const pixPerPax = $('#pixPerPax');

  function updateCalc() {
    const pax = parseInt(paxSelect.value) || 1;
    const totalPix  = base * pax;
    const totalCard = totalPix * 1.1;

    if (pixTotal)  pixTotal.textContent  = `R$ ${totalPix.toLocaleString('pt-BR')}`;
    if (cardTotal) cardTotal.textContent = `R$ ${totalCard.toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2})}`;
    if (pixPerPax) pixPerPax.textContent = `${pax}x R$ ${base.toLocaleString('pt-BR')}`;
  }

  paxSelect.addEventListener('change', updateCalc);
  updateCalc();
}

/* ─── Route Path Animation ──────────────────────────────── */
function initRoutePath() {
  const paths = $$('.route-path');
  if (!paths.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  paths.forEach(p => observer.observe(p));
}

/* ─── Language Switcher ─────────────────────────────────── */
function ensureFlagIconStyles() {
  if (document.querySelector('link[href*="flag-icons"]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/css/flag-icons.min.css';
  document.head.appendChild(link);
}

function ensureGoogleTranslateElement() {
  let el = document.querySelector('#google_translate_element');
  if (!el) {
    el = document.createElement('div');
    el.id = 'google_translate_element';
    document.body.appendChild(el);
  }
  el.style.cssText = 'position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;';
  return el;
}

window.googleTranslateElementInit = function () {
  ensureGoogleTranslateElement();
  if (!window.google || !google.translate || !google.translate.TranslateElement) return;
  if (document.querySelector('#google_translate_element select')) return;
  new google.translate.TranslateElement({
    pageLanguage: 'pt',
    includedLanguages: 'en,es,pt',
    layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
    autoDisplay: false
  }, 'google_translate_element');
};

function loadGoogleTranslateScript() {
  if (window.google && google.translate && google.translate.TranslateElement) {
    window.googleTranslateElementInit();
    return;
  }
  const existing = document.querySelector('script[src*="translate.google.com/translate_a/element.js"]');
  if (existing) {
    existing.addEventListener('load', () => window.googleTranslateElementInit(), { once: true });
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.defer = true;
  document.head.appendChild(script);
}

function setTranslateCookie(lang) {
  const value = lang === 'pt' ? '/pt/pt' : `/pt/${lang}`;
  const expires = 'expires=Fri, 31 Dec 9999 23:59:59 GMT';
  document.cookie = `googtrans=${value}; ${expires}; path=/`;
  if (location.hostname) {
    document.cookie = `googtrans=${value}; ${expires}; path=/; domain=${location.hostname}`;
    if (location.hostname.includes('.')) {
      document.cookie = `googtrans=${value}; ${expires}; path=/; domain=.${location.hostname}`;
    }
  }
}

function clearTranslateCookie() {
  document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  if (location.hostname) {
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${location.hostname}`;
    if (location.hostname.includes('.')) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${location.hostname}`;
    }
  }
}

function ensureLanguageSwitcher() {
  ensureFlagIconStyles();
  ensureGoogleTranslateElement();

  const actions = document.querySelector('.navbar-actions');
  if (actions && !document.querySelector('.lang-switcher')) {
    const switcher = document.createElement('div');
    switcher.className = 'lang-switcher';
    switcher.innerHTML = `
      <button class="lang-btn" type="button" onclick="switchLang('pt')" data-lang="pt" data-tooltip="Brasil" aria-label="Traduzir para portugues">
        <span class="fi fi-br"></span>
      </button>
      <button class="lang-btn" type="button" onclick="switchLang('en')" data-lang="en" data-tooltip="Estados Unidos" aria-label="Translate to English">
        <span class="fi fi-us"></span>
      </button>
      <button class="lang-btn" type="button" onclick="switchLang('es')" data-lang="es" data-tooltip="Espanha" aria-label="Traducir al espanol">
        <span class="fi fi-es"></span>
      </button>
    `;
    actions.insertBefore(switcher, actions.firstChild);
  }

  $$('.lang-btn').forEach(btn => {
    if (btn.dataset.lang) return;
    const attr = btn.getAttribute('onclick') || '';
    const match = attr.match(/switchLang\('([a-z]{2})'\)/);
    if (match) btn.dataset.lang = match[1];
  });

  const stored = localStorage.getItem('voerj-lang') || 'pt';
  $$('.lang-btn').forEach(b => b.classList.toggle('active', (b.dataset.lang || '').toLowerCase() === stored));
  loadGoogleTranslateScript();
  if (stored !== 'pt') {
    setTimeout(() => triggerGoogleTranslate(stored), 250);
  }
}

function triggerGoogleTranslate(lang, attempt = 0) {
  ensureGoogleTranslateElement();
  const select = document.querySelector('#google_translate_element select');
  if (select && select.options.length > 1) {
    const target = { pt: 'pt', en: 'en', es: 'es' }[lang] || 'pt';
    if (lang === 'pt') clearTranslateCookie();
    else setTranslateCookie(lang);

    select.value = target;

    const modernEvent = new Event('change', { bubbles: true });
    select.dispatchEvent(modernEvent);

    const legacyEvent = document.createEvent('HTMLEvents');
    legacyEvent.initEvent('change', true, true);
    select.dispatchEvent(legacyEvent);

    if (typeof select.onchange === 'function') {
      select.onchange.call(select);
    }
    return;
  }
  loadGoogleTranslateScript();
  if (attempt < 30) {
    setTimeout(() => triggerGoogleTranslate(lang, attempt + 1), 200);
  }
}

window.switchLang = function (lang) {
  ensureLanguageSwitcher();
  localStorage.setItem('voerj-lang', lang);
  if (lang === 'pt') clearTranslateCookie();
  else setTranslateCookie(lang);

  // Activate button
  $$('.lang-btn').forEach(b => b.classList.remove('active'));
  const btn = document.querySelector(`.lang-btn[data-lang="${lang}"], .lang-btn[onclick="switchLang('${lang}')"]`);
  if (btn) btn.classList.add('active');

  // Update flag tooltips in the active language
  const tooltips = {
    pt: { pt: 'Brasil',         en: 'Estados Unidos', es: 'Espanha'        },
    en: { pt: 'Brazil',         en: 'United States',  es: 'Spain'          },
    es: { pt: 'Brasil',         en: 'Estados Unidos', es: 'España'         }
  };
  const t = tooltips[lang] || tooltips.pt;
  const q = (l) => document.querySelector(`.lang-btn[data-lang="${l}"], .lang-btn[onclick="switchLang('${l}')"]`);
  const ptBtn = q('pt'), enBtn = q('en'), esBtn = q('es');
  if (ptBtn) ptBtn.dataset.tooltip = t.pt;
  if (enBtn) enBtn.dataset.tooltip = t.en;
  if (esBtn) esBtn.dataset.tooltip = t.es;

  triggerGoogleTranslate(lang);
};

/* ─── Smooth Anchor Scroll ──────────────────────────────── */
function initSmoothAnchors() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ─── Parallax (subtle) ─────────────────────────────────── */
function initParallax() {
  const heroes = $$('.hero-slide img, .page-hero img');
  if (!heroes.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    heroes.forEach(img => {
      img.style.transform = `scale(1.05) translateY(${scrollY * 0.03}px)`;
    });
  }, { passive: true });
}

/* ─── Custom Cursor ─────────────────────────────────────── */
function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  // Don't init on touch devices
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  }, { passive: true });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const interactives = 'a, button, .btn, .flight-card, .review-card, .blog-card, .faq-question, .hero-dot, .lang-btn, .blog-nav-btn, .social-btn';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactives)) ring.classList.add('hovering');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactives)) ring.classList.remove('hovering');
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
}

/* ─── Scroll Progress Bar ───────────────────────────────── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    const pct      = total > 0 ? (scrolled / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ─── Magnetic Buttons ──────────────────────────────────── */
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const btns = document.querySelectorAll('.btn-primary, .btn-lg');
  btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect   = btn.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) * 0.22;
      const dy     = (e.clientY - cy) * 0.22;
      btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-3px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ─── Init All ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic content (only if grid is empty — static HTML takes priority)
  const flightsGrid = $('#flightsGrid');
  if (flightsGrid && flightsGrid.children.length === 0) {
    renderFlightCards(flightsGrid, FLIGHTS);
  }
  renderBlogCards();

  // Premium UX
  ensureLanguageSwitcher();
  initCursor();
  initScrollProgress();

  // UI Behaviors
  initHeroCarousel();
  initSparkles();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initCounters();
  initFAQ();
  initFlightFilter();
  initBookingCalculator();
  initRoutePath();
  initSmoothAnchors();
  initParallax();
});

// Wait for external libs
window.addEventListener('load', () => {
  initFlightsCarousel();
  initTilt();
  initBlogSwiper();
  initReviewsSwiper();
  initMagneticButtons();
});

/* Export for flight pages */
window.VOERJ = { FLIGHTS, renderFlightCards };
