/* ══════════════════════════════════════
   NIGHT-MODE.JS — Toggle Jour / Nuit
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Création du bouton toggle ──
  const toggle = document.createElement('button');
  toggle.id = 'night-toggle';
  toggle.setAttribute('aria-label', 'Mode nuit');
  toggle.innerHTML = '<div class="night-toggle-knob"></div>';
  document.body.appendChild(toggle);

  // ── Étoiles de nuit ──
  const starsEl = document.createElement('div');
  starsEl.className = 'night-stars';
  document.body.appendChild(starsEl);

  // Génère les étoiles
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'night-star';
    star.style.cssText = `
      left:   ${Math.random() * 100}%;
      top:    ${Math.random() * 60}%;
      width:  ${Math.random() * 2 + 1}px;
      height: ${Math.random() * 2 + 1}px;
      animation-duration:  ${Math.random() * 3 + 1.5}s;
      animation-delay:     ${Math.random() * 3}s;
      opacity: ${Math.random() * .5 + .2};
    `;
    starsEl.appendChild(star);
  }

  // ── Lumières de la ville ──
  const cityLights = document.createElement('canvas');
  cityLights.className = 'city-lights';
  cityLights.id        = 'city-lights-canvas';
  document.getElementById('hero')?.appendChild(cityLights);

  function drawCityLights() {
    const hero = document.getElementById('hero');
    if (!hero) return;
    cityLights.width  = hero.offsetWidth;
    cityLights.height = hero.offsetHeight * .4;
    const ctx = cityLights.getContext('2d');

    const lights = Array.from({ length: 120 }, () => ({
      x:    Math.random() * cityLights.width,
      y:    Math.random() * cityLights.height,
      r:    Math.random() * 3 + 1,
      color: Math.random() > .5
        ? `rgba(255, ${180 + Math.random()*75}, 50, ${Math.random()*.6+.3})`
        : `rgba(200, 220, 255, ${Math.random()*.4+.2})`
    }));

    lights.forEach(l => {
      const grad = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r * 4);
      grad.addColorStop(0, l.color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r * 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  drawCityLights();
  window.addEventListener('resize', drawCityLights);

  // ── État ──
  let isNight = localStorage.getItem('londonNightMode') === 'true';

  function applyNightMode(night, animate = true) {
    isNight = night;

    if (night) {
      document.body.classList.add('night-mode');
      localStorage.setItem('londonNightMode', 'true');

      // Animation GSAP entrée nuit
      if (animate && typeof gsap !== 'undefined') {
        gsap.fromTo(starsEl,
          { opacity: 0 },
          { opacity: 1, duration: 1.5, ease: 'power2.out' }
        );
        gsap.fromTo(cityLights,
          { opacity: 0 },
          { opacity: 1, duration: 1.2, ease: 'power2.out', delay: .3 }
        );
      }

      // Son Big Ben si disponible
      const bigBen = document.querySelector('audio[src*="big ben"]') ||
                     new Audio('assets/images/sounds/big ben.wav');
      bigBen.volume = .3;
      bigBen.play().catch(() => {});

    } else {
      document.body.classList.remove('night-mode');
      localStorage.setItem('londonNightMode', 'false');

      if (animate && typeof gsap !== 'undefined') {
        gsap.to(starsEl,    { opacity: 0, duration: .8 });
        gsap.to(cityLights, { opacity: 0, duration: .8 });
      }
    }
  }

  // ── Toggle click ──
  toggle.addEventListener('click', () => {
    applyNightMode(!isNight);

    // Feedback visuel
    gsap.fromTo(toggle, {
      scale: .9
    }, {
      scale: 1, duration: .3, ease: 'back.out(2)'
    });
  });

  // ── Applique au chargement ──
  applyNightMode(isNight, false);

  // ── Mode nuit automatique selon l'heure de Londres ──
  function checkLondonTime() {
    const londonTime = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/London' }));
    const hour = londonTime.getHours();

    // Si nuit à Londres (21h → 6h) et pas de préférence sauvegardée
    if (!localStorage.getItem('londonNightMode')) {
      if (hour >= 21 || hour < 6) {
        applyNightMode(true, false);
      }
    }
  }
  checkLondonTime();

  // ── Tooltip ──
  toggle.title = 'Mode Jour / Nuit Londres';

});