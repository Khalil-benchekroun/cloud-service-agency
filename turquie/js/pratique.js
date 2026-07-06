/* ══════════════════════════════════════
   PRATIQUE.JS — Météo, FAQ, Vol, Stats Istanbul
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const section = document.getElementById('pratique');
  if (!section) return;

  // ══ MÉTÉO ══
  const meteo = {
    casa:     { temp: '24°C', desc: 'Ensoleillé',              icon: '☀️' },
    istanbul: { temp: '28°C', desc: 'Ensoleillé · Brise du Bosphore', icon: '🌤' }
  };

  const casaTemp     = document.getElementById('casa-temp');
  const casaDesc     = document.getElementById('casa-desc');
  const casaIcon     = document.getElementById('casa-icon');
  const istanbulTemp = document.getElementById('istanbul-temp');
  const istanbulDesc = document.getElementById('istanbul-desc');
  const istanbulIcon = document.getElementById('istanbul-icon');

  if (casaTemp)     casaTemp.textContent     = meteo.casa.temp;
  if (casaDesc)     casaDesc.textContent     = meteo.casa.desc;
  if (casaIcon)     casaIcon.textContent     = meteo.casa.icon;
  if (istanbulTemp) istanbulTemp.textContent = meteo.istanbul.temp;
  if (istanbulDesc) istanbulDesc.textContent = meteo.istanbul.desc;
  if (istanbulIcon) istanbulIcon.textContent = meteo.istanbul.icon;

  // ══ FAQ ══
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

  // ══ COMPTEURS ══
  function countUp(el, target, suffix = '', duration = 1600) {
    if (!el) return;
    let start = 0;
    const step = Math.max(0.1, target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = (Number.isInteger(step) ? Math.floor(start) : start.toFixed(1)) + suffix;
      }
    }, 16);
  }

  // ══ ANIMATION AVION ══
  function animateFlightPath() {
    const path  = document.getElementById('flight-path');
    const plane = document.getElementById('flight-plane');
    if (!path || !plane) return;

    const len = path.getTotalLength();
    path.style.strokeDasharray  = len;
    path.style.strokeDashoffset = len;

    gsap.to(path, { strokeDashoffset: 0, duration: 2.6, ease: 'power1.inOut', delay: .3 });

    const proxy = { t: 0 };
    gsap.to(proxy, {
      t: 1, duration: 2.6, ease: 'power1.inOut', delay: .3,
      onUpdate: () => {
        const pt     = path.getPointAtLength(proxy.t * len);
        const ptAhead = path.getPointAtLength(Math.min(proxy.t * len + 1, len));
        const angle  = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * 180 / Math.PI;
        plane.setAttribute('x', pt.x - 8);
        plane.setAttribute('y', pt.y + 4);
        plane.setAttribute('transform', `rotate(\${angle + 90} \${pt.x} \${pt.y})`);
      }
    });
  }

  // ══ SCROLL TRIGGERS ══
  ScrollTrigger.create({
    trigger: '#pratique',
    start: 'top 75%',
    once: true,
    onEnter: () => {
      countUp(document.getElementById('stat-vol'),    3.5, 'h30');
      countUp(document.getElementById('stat-budget'), 12,  'k MAD');
      countUp(document.getElementById('stat-ecoles'), 10,  '+');
      countUp(document.getElementById('stat-visa'),   1,   ' e-Visa');
    }
  });

  ScrollTrigger.create({
    trigger: '.flight-map-container',
    start: 'top 80%',
    once: true,
    onEnter: () => setTimeout(animateFlightPath, 300)
  });

});
