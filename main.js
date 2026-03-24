/* ============================================
   MAIN.JS — RE-NACE presentation logic
   GSAP + ScrollTrigger (loaded via CDN)
   ============================================ */

/* ── Helpers from shared core (inlined for static deploy) ── */
function initProgressBar() {
  const bar = document.querySelector('.progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  }, { passive: true });
}

function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

function animateCounter(el, target, duration = 1800, suffix = '') {
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ── Hero entrance ── */
function initHeroAnimations() {
  const tl = gsap.timeline({ delay: 0.2 });

  tl.to('.hero-pre',      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to('.hero-title',    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
    .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
    .to('.hero-tagline',  { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .to('.hero-cta',      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .to('.hero-visual',   { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, '-=0.8');

  // Float tags
  gsap.to('.hero-float-tag--1', {
    y: -10, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1
  });
  gsap.to('.hero-float-tag--2', {
    y: 10, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5
  });
}

/* ── Generic fade-up on scroll ── */
function initFadeUps() {
  const els = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

/* ── Resultado items staggered reveal ── */
function initResultados() {
  const items = document.querySelectorAll('.resultado-item');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.classList.add('visible');
        }, i * 100);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(item => obs.observe(item));
}

/* ── Counter animation ── */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseFloat(e.target.dataset.counter);
        const suffix = e.target.dataset.suffix || '';
        animateCounter(e.target, target, 1800, suffix);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

/* ── Etapas interactive list ── */
function initEtapas() {
  const items = document.querySelectorAll('.etapa-item');
  const circleLetterEl = document.querySelector('.etapas-circle-letter');
  const circleNameEl   = document.querySelector('.etapas-circle-name');
  if (!items.length || !circleLetterEl) return;

  // Activate first by default
  items[0].classList.add('active');

  items.forEach((item, i) => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          items.forEach(it => it.classList.remove('active'));
          item.classList.add('active');

          const letter = item.dataset.letter;
          const name   = item.dataset.name;
          if (circleLetterEl) {
            gsap.to(circleLetterEl, { opacity: 0, y: -10, duration: 0.2, onComplete: () => {
              circleLetterEl.textContent = letter;
              gsap.to(circleLetterEl, { opacity: 1, y: 0, duration: 0.3 });
            }});
          }
          if (circleNameEl) {
            gsap.to(circleNameEl, { opacity: 0, duration: 0.2, onComplete: () => {
              circleNameEl.textContent = name;
              gsap.to(circleNameEl, { opacity: 1, duration: 0.3 });
            }});
          }
        }
      });
    }, { threshold: 0.7, rootMargin: '-20% 0px -50% 0px' });
    obs.observe(item);
  });
}

/* ── GSAP ScrollTrigger animations ── */
function initScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // REMA cards stagger
  gsap.from('.rema-card', {
    opacity: 0,
    y: 50,
    stagger: 0.12,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#rema',
      start: 'top 70%',
    }
  });

  // Herramientas cards stagger
  gsap.from('.herramienta-card', {
    opacity: 0,
    y: 40,
    stagger: 0.08,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#herramientas',
      start: 'top 70%',
    }
  });

  // Ciclo cards
  gsap.from('.bloque-card', {
    opacity: 0,
    y: 40,
    stagger: 0.2,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#ciclo',
      start: 'top 70%',
    }
  });

  // Cierre entrance
  const cierreTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#cierre',
      start: 'top 60%',
    }
  });
  cierreTl
    .to('.cierre-star',  { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
    .to('.cierre-title', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
    .to('.cierre-sub',   { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .to('.cierre-cta',   { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .to('.cierre-contact',{ opacity: 1, duration: 0.6 }, '-=0.2');

  // Sesion visual
  gsap.from('.sesion-visual', {
    opacity: 0,
    x: 60,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#sesion',
      start: 'top 65%',
    }
  });

  // Para quien cards
  gsap.from('.si-card', {
    opacity: 0, x: -40, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '#para-quien', start: 'top 70%' }
  });
  gsap.from('.no-card', {
    opacity: 0, x: 40, duration: 0.7, ease: 'power3.out', delay: 0.15,
    scrollTrigger: { trigger: '#para-quien', start: 'top 70%' }
  });
}

/* ── Set initial GSAP states ── */
function setInitialStates() {
  gsap.set('.hero-pre, .hero-title, .hero-subtitle, .hero-tagline, .hero-cta', { y: 30 });
  gsap.set('.hero-visual', { x: 40 });
  gsap.set('.cierre-star, .cierre-title, .cierre-sub, .cierre-cta', { y: 30 });
}

/* ── Init all ── */
document.addEventListener('DOMContentLoaded', () => {
  initProgressBar();
  initNav();
  setInitialStates();
  initHeroAnimations();
  initFadeUps();
  initResultados();
  initCounters();
  initEtapas();
  initScrollAnimations();
});
