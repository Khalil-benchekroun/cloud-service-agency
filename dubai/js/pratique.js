/* ══════════════════════════════════════
   PRATIQUE.JS — Météo, FAQ, Vol, Stats Dubaï
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const section = document.getElementById('pratique');
  if (!section) return;

  // ══ MÉTÉO — Casablanca vs Dubaï ══
  // Valeurs représentatives saisonnières, mises à jour manuellement.
  const meteo = {
    casa:  { temp: '24°C', desc: 'Ensoleillé',         icon: '☀️' },
    dubai: { temp: '38°C', desc: 'Ensoleillé · Ciel dégagé', icon: '☀️' }
  };

  const casaTemp  = document.getElementById('casa-temp');
  const casaDesc  = document.getElementById('casa-desc');
  const casaIcon  = document.getElementById('casa-icon');
  const dubaiTemp = document.getElementById('dubai-temp');
  const dubaiDesc = document.getElementById('dubai-desc');
  const dubaiIcon = document.getElementById('dubai-icon');

  if (casaTemp)  casaTemp.textContent  = meteo.casa.temp;
  if (casaDesc)  casaDesc.textContent  = meteo.casa.desc;
  if (casaIcon)  casaIcon.textContent  = meteo.casa.icon;
  if (dubaiTemp) dubaiTemp.textContent = meteo.dubai.temp;
  if (dubaiDesc) dubaiDesc.textContent = meteo.dubai.desc;
  if (dubaiIcon) dubaiIcon.textContent = meteo.dubai.icon;

  // ══ FAQ ACCORDÉON ══
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(open => {
        if (open !== item) open.classList.remove('open');
      });
      item.classList.toggle('open', !isOpen);
    });
  });

  // ══ COMPTEURS STATS PRATIQUES ══
  function countUp(el, target, suffix = '', duration = 1600) {
    if (!el) return;
    let start = 0;
    const step = Math.max(1, target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start) + suffix;
      }
    }, 16);
  }

  // ══ ANIMATION AVION SUR LA CARTE DE VOL ══
  function animateFlightPath() {
    const path  = document.getElementById('flight-path');
    const plane = document.getElementById('flight-plane');
    if (!path || !plane) return;

    const len = path.getTotalLength();
    path.style.strokeDasharray  = len;
    path.style.strokeDashoffset = len;

    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2.6,
      ease: 'power1.inOut',
      delay: .3
    });

    const planeProxy = { t: 0 };
    gsap.to(planeProxy, {
      t: 1,
      duration: 2.6,
      ease: 'power1.inOut',
      delay: .3,
      onUpdate: () => {
        const pt = path.getPointAtLength(planeProxy.t * len);
        const ptAhead = path.getPointAtLength(Math.min(planeProxy.t * len + 1, len));
        const angle = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * 180 / Math.PI;
        plane.setAttribute('x', pt.x - 8);
        plane.setAttribute('y', pt.y + 4);
        plane.setAttribute('transform', `rotate(${angle + 90} ${pt.x} ${pt.y})`);
      }
    });
  }

  // ══ APPARITION AU SCROLL ══
  ScrollTrigger.create({
    trigger: '#pratique',
    start: 'top 75%',
    once: true,
    onEnter: () => {
      countUp(document.getElementById('stat-vol'), 7.5, 'h30');
      countUp(document.getElementById('stat-budget'), 18, 'k MAD');
      countUp(document.getElementById('stat-ecoles'), 14, '+');
      countUp(document.getElementById('stat-visa'), 1, ' e-Visa');
    }
  });

  ScrollTrigger.create({
    trigger: '.flight-map-container',
    start: 'top 80%',
    once: true,
    onEnter: () => setTimeout(animateFlightPath, 300)
  });

});
