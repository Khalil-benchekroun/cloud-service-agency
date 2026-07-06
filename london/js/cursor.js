/* ══════════════════════════════════════
   CURSOR.JS — Curseur dynamique
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Création du curseur ──
  const cursor = document.querySelector('.custom-cursor');
  if (!cursor) return;

  // Curseur secondaire (anneau)
  const cursorRing = document.createElement('div');
  cursorRing.id = 'cursor-ring';
  document.body.appendChild(cursorRing);

  // Position curseur
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX - 6 + 'px';
    cursor.style.top  = mouseY - 6 + 'px';
  });

  // Anneau avec lag
  function animRing() {
    ringX += (mouseX - ringX) * .12;
    ringY += (mouseY - ringY) * .12;
    cursorRing.style.left = ringX - 20 + 'px';
    cursorRing.style.top  = ringY - 20 + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  // ── Sections et leurs curseurs ──
  const sectionCursors = {
    'hero':        { icon: '✈', label: 'Décoller', color: '#CF142B' },
    'quartiers':   { icon: '🔍', label: 'Explorer', color: '#00247D' },
    'programme':   { icon: '📚', label: 'Découvrir', color: '#00247D' },
    'temoignages': { icon: '💬', label: 'Lire', color: '#CF142B' },
    'pratique':    { icon: '🗺', label: 'Planifier', color: '#00247D' },
    'cta':         { icon: '✒', label: 'Réserver', color: '#CF142B' },
  };

  let currentSection = 'hero';

  // Détection section active au scroll
  function detectSection() {
    const scrollY = window.scrollY + window.innerHeight / 2;
    Object.keys(sectionCursors).forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
        if (currentSection !== id) {
          currentSection = id;
          updateCursor(sectionCursors[id]);
        }
      }
    });
  }

  function updateCursor(config) {
    // Point rouge
    cursor.style.background = config.color;
    cursor.style.boxShadow  = `0 0 12px ${config.color}88`;

    // Anneau
    cursorRing.style.borderColor = config.color;

    // Icône dans l'anneau
    cursorRing.setAttribute('data-icon', config.icon);
    cursorRing.setAttribute('data-label', config.label);

    // Animation changement
    gsap.fromTo(cursorRing,
      { scale: 1.5, opacity: .5 },
      { scale: 1, opacity: 1, duration: .4, ease: 'back.out(1.4)' }
    );
  }

  window.addEventListener('scroll', detectSection);
  detectSection();

  // ── Hover éléments cliquables ──
  function addHoverEffect(selector, config) {
    document.querySelectorAll(selector).forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('expand');
        cursor.style.background = config.color || 'var(--red)';
        cursorRing.classList.add('hover');
        cursorRing.setAttribute('data-icon', config.icon);
        if (config.scale) {
          gsap.to(cursorRing, { scale: config.scale, duration: .3, ease: 'back.out(1.4)' });
        }
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('expand');
        cursorRing.classList.remove('hover');
        gsap.to(cursorRing, { scale: 1, duration: .3, ease: 'power2.out' });
        updateCursor(sectionCursors[currentSection]);
      });
    });
  }

  // Hero CTA
  addHoverEffect('.hero-cta',     { icon: '✈', color: '#CF142B', scale: 1.8 });
  // Portes quartiers
  addHoverEffect('.porte',        { icon: '🚪', color: '#00247D', scale: 2 });
  // Cartes postales
  addHoverEffect('.postcard-wrap',{ icon: '↩', color: '#CF142B', scale: 1.6 });
  // Badges
  addHoverEffect('.badge',        { icon: '✓', color: '#00247D', scale: 1.5 });
  // Onglets programme
  addHoverEffect('.prog-tab',     { icon: '📖', color: '#00247D', scale: 1.5 });
  // FAQ
  addHoverEffect('.faq-question', { icon: '?', color: '#CF142B', scale: 1.5 });
  // Bouton WhatsApp
  addHoverEffect('.success-whatsapp', { icon: '💬', color: '#25D366', scale: 1.8 });
  // CTA passeport
  addHoverEffect('.portail-cta',  { icon: '✈', color: '#CF142B', scale: 1.8 });
  // Liens footer
  addHoverEffect('.cta-footer-links a', { icon: '→', color: '#CF142B', scale: 1.4 });
  // Bouton son
  addHoverEffect('#sound-toggle', { icon: '🎵', color: '#00247D', scale: 1.5 });
  // Nav dots
  addHoverEffect('.global-dot',   { icon: '●', color: '#CF142B', scale: 1.5 });
  // Boutons form
  addHoverEffect('.form-btn-next',{ icon: '→', color: '#CF142B', scale: 1.6 });
  addHoverEffect('.form-btn-back',{ icon: '←', color: '#555', scale: 1.4 });
  // Flèches portail
  addHoverEffect('.portail-arrow',{ icon: '→', color: '#CF142B', scale: 1.5 });
  addHoverEffect('.portail-close',{ icon: '✕', color: '#CF142B', scale: 1.5 });
  // Certif badges
  addHoverEffect('.certif-badge', { icon: '🏆', color: '#00247D', scale: 1.5 });
  // Heb cards
  addHoverEffect('.heb-card',     { icon: '🏠', color: '#00247D', scale: 1.5 });

  // ── Curseur disparaît quand souris quitte la fenêtre ──
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity    = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity    = '1';
    cursorRing.style.opacity = '1';
  });

  // ── Click effect ──
  document.addEventListener('mousedown', () => {
    gsap.to(cursorRing, { scale: .7, duration: .1, ease: 'power2.in' });
    gsap.to(cursor,     { scale: .6, duration: .1 });
  });
  document.addEventListener('mouseup', () => {
    gsap.to(cursorRing, { scale: 1, duration: .3, ease: 'back.out(2)' });
    gsap.to(cursor,     { scale: 1, duration: .3, ease: 'back.out(2)' });
  });

});