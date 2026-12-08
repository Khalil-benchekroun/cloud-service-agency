/* ══════════════════════════════════════
   TRANSITIONS.JS — Parallax & Cinématique
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // ══════════════════════════════════════
  // 1. LIGNE ROUGE ENTRE SECTIONS
  // ══════════════════════════════════════
  const sections = document.querySelectorAll('section');

  sections.forEach(section => {
    section.classList.add('section-transition');

    ScrollTrigger.create({
      trigger: section,
      start: 'top 90%',
      once: false,
      onEnter: () => {
        section.classList.remove('line-active');
        void section.offsetWidth; // force reflow
        section.classList.add('line-active');
        setTimeout(() => section.classList.remove('line-active'), 900);
      }
    });
  });

  // ══════════════════════════════════════
  // 2. ÉLÉMENTS DÉCORATIFS PARALLAX
  // ══════════════════════════════════════

  // ── Section Programme ──
  const progSection = document.getElementById('programme');
  if (progSection) {
    // Grand cercle bleu fond gauche
    const c1 = document.createElement('div');
    c1.className = 'deco-circle deco-circle-blue';
    c1.style.cssText = 'width:500px;height:500px;top:-100px;left:-200px;';
    progSection.appendChild(c1);

    // Petit cercle rouge fond droite
    const c2 = document.createElement('div');
    c2.className = 'deco-circle deco-circle-red';
    c2.style.cssText = 'width:300px;height:300px;bottom:50px;right:-100px;';
    progSection.appendChild(c2);

    // Mot décoratif
    const w1 = document.createElement('div');
    w1.className = 'deco-word';
    w1.textContent = 'LONDON';
    w1.style.cssText = 'font-size:12rem;top:20%;right:-2%;';
    progSection.appendChild(w1);

    // Ligne verticale
    const lv1 = document.createElement('div');
    lv1.className = 'deco-line-v';
    lv1.style.cssText = 'height:60%;top:20%;left:8%;';
    progSection.appendChild(lv1);

    // Parallax GSAP
    gsap.to(c1, {
      y: -80,
      scrollTrigger: { trigger: progSection, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
    });
    gsap.to(c2, {
      y: -120,
      scrollTrigger: { trigger: progSection, start: 'top bottom', end: 'bottom top', scrub: 2 }
    });
    gsap.to(w1, {
      y: -60, x: 20,
      scrollTrigger: { trigger: progSection, start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
    gsap.to(lv1, {
      y: -100,
      scrollTrigger: { trigger: progSection, start: 'top bottom', end: 'bottom top', scrub: 2.5 }
    });
  }

  // ── Section Témoignages ──
  const temoSection = document.getElementById('temoignages');
  if (temoSection) {
    const c3 = document.createElement('div');
    c3.className = 'deco-circle deco-circle-red';
    c3.style.cssText = 'width:400px;height:400px;top:-80px;right:-100px;opacity:.05;';
    temoSection.appendChild(c3);

    const n1 = document.createElement('div');
    n1.className = 'deco-number';
    n1.textContent = '04';
    n1.style.cssText = 'font-size:20rem;bottom:-40px;left:-20px;';
    temoSection.appendChild(n1);

    gsap.to(c3, {
      y: -100, rotate: 45,
      scrollTrigger: { trigger: temoSection, start: 'top bottom', end: 'bottom top', scrub: 1.8 }
    });
    gsap.to(n1, {
      y: -60,
      scrollTrigger: { trigger: temoSection, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
    });
  }

  // ── Section Pratique ──
  const pratSection = document.getElementById('pratique');
  if (pratSection) {
    const c4 = document.createElement('div');
    c4.className = 'deco-circle deco-circle-blue';
    c4.style.cssText = 'width:600px;height:600px;top:50%;left:-250px;transform:translateY(-50%);';
    pratSection.appendChild(c4);

    const lh1 = document.createElement('div');
    lh1.className = 'deco-line-h';
    lh1.style.cssText = 'width:80%;top:25%;left:10%;';
    pratSection.appendChild(lh1);

    const lh2 = document.createElement('div');
    lh2.className = 'deco-line-h';
    lh2.style.cssText = 'width:60%;top:75%;left:20%;';
    pratSection.appendChild(lh2);

    const w2 = document.createElement('div');
    w2.className = 'deco-word';
    w2.textContent = 'HEATHROW';
    w2.style.cssText = 'font-size:8rem;top:10%;left:-3%;';
    pratSection.appendChild(w2);

    gsap.to(c4, {
      y: -80,
      scrollTrigger: { trigger: pratSection, start: 'top bottom', end: 'bottom top', scrub: 2 }
    });
    gsap.to(lh1, {
      x: 40,
      scrollTrigger: { trigger: pratSection, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
    });
    gsap.to(lh2, {
      x: -40,
      scrollTrigger: { trigger: pratSection, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
    });
    gsap.to(w2, {
      y: -50, x: -20,
      scrollTrigger: { trigger: pratSection, start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
  }

  // ── Section CTA ──
  const ctaSection = document.getElementById('cta');
  if (ctaSection) {
    const c5 = document.createElement('div');
    c5.className = 'deco-circle deco-circle-red';
    c5.style.cssText = 'width:700px;height:700px;top:-200px;right:-300px;opacity:.04;';
    ctaSection.appendChild(c5);

    const n2 = document.createElement('div');
    n2.className = 'deco-number';
    n2.textContent = '06';
    n2.style.cssText = 'font-size:22rem;top:-60px;right:-20px;';
    ctaSection.appendChild(n2);

    gsap.to(c5, {
      y: -120, rotate: -30,
      scrollTrigger: { trigger: ctaSection, start: 'top bottom', end: 'bottom top', scrub: 2 }
    });
    gsap.to(n2, {
      y: -80,
      scrollTrigger: { trigger: ctaSection, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
    });
  }

  // ══════════════════════════════════════
  // 3. PARALLAX AVANCÉ — Éléments internes
  // ══════════════════════════════════════

  // Cartes cours — vitesses différentes
  gsap.utils.toArray('.cours-card').forEach((card, i) => {
    gsap.to(card, {
      y: i % 2 === 0 ? -20 : -40,
      scrollTrigger: {
        trigger: '#programme',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1 + i * .2
      }
    });
  });

  // Timeline items — décalage progressif
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item, {
      opacity: 0,
      x: -30
    }, {
      opacity: 1,
      x: 0,
      duration: .7,
      ease: 'power3.out',
      delay: i * .1,
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Cartes hébergement — vitesses différentes
  gsap.utils.toArray('.heb-card').forEach((card, i) => {
    gsap.to(card, {
      y: i === 1 ? -30 : -15,
      scrollTrigger: {
        trigger: '#programme',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2 + i * .3
      }
    });
  });

  // Stats pratique — révélation décalée
  gsap.utils.toArray('.pratique-stat').forEach((stat, i) => {
    gsap.fromTo(stat, {
      opacity: 0,
      y: 40,
      scale: .9
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: .7,
      ease: 'back.out(1.4)',
      delay: i * .12,
      scrollTrigger: {
        trigger: '.pratique-stats',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Certif badges — rebond décalé
  gsap.utils.toArray('.certif-badge').forEach((badge, i) => {
    gsap.fromTo(badge, {
      opacity: 0,
      y: 30,
      scale: .85
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: .6,
      ease: 'back.out(1.6)',
      delay: i * .1,
      scrollTrigger: {
        trigger: '.certif-row',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Passeport — parallax léger
  gsap.to('.passport-book', {
    y: -30,
    scrollTrigger: {
      trigger: '#cta',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.5
    }
  });

  // ══════════════════════════════════════
  // 4. PARALLAX SOURIS GLOBAL
  // ══════════════════════════════════════
  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth  - .5) * 2;
    mouseY = (e.clientY / window.innerHeight - .5) * 2;

    // Cercles décoratifs suivent la souris légèrement
    document.querySelectorAll('.deco-circle').forEach((c, i) => {
      const factor = (i + 1) * 8;
      gsap.to(c, {
        x: mouseX * factor,
        y: mouseY * factor,
        duration: 2,
        ease: 'power2.out',
        overwrite: false
      });
    });

    // Mots décoratifs — mouvement inverse
    document.querySelectorAll('.deco-word').forEach(w => {
      gsap.to(w, {
        x: mouseX * -12,
        y: mouseY * -8,
        duration: 2.5,
        ease: 'power2.out',
        overwrite: false
      });
    });
  });

  // ══════════════════════════════════════
  // 5. FADE IN SECTIONS AU SCROLL
  // ══════════════════════════════════════
  document.querySelectorAll('.section-header').forEach(header => {
    gsap.fromTo(header, {
      opacity: 0,
      y: 50
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ══════════════════════════════════════
  // 6. PARALLAX HERO — sections blanches
  // ══════════════════════════════════════

  // Section programme bg parallax
  gsap.to('#programme', {
    backgroundPositionY: '30%',
    ease: 'none',
    scrollTrigger: {
      trigger: '#programme',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  // Méteo banner
  gsap.fromTo('.meteo-banner', {
    opacity: 0,
    y: 40,
    scale: .96
  }, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: .9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.meteo-banner',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });

  // Carte vol
  gsap.fromTo('.flight-map-container', {
    opacity: 0,
    y: 50
  }, {
    opacity: 1,
    y: 0,
    duration: .9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.flight-map-container',
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });

  // FAQ items
  gsap.utils.toArray('.faq-item').forEach((item, i) => {
    gsap.fromTo(item, {
      opacity: 0,
      x: -20
    }, {
      opacity: 1,
      x: 0,
      duration: .6,
      ease: 'power3.out',
      delay: i * .08,
      scrollTrigger: {
        trigger: item,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

});