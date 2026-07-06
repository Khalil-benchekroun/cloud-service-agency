/* ══════════════════════════════════════
   PLANE-PARALLAX.JS — Avion global
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ══ CRÉATION ══
  const container = document.createElement('div');
  container.id = 'plane-parallax';
  document.body.appendChild(container);

  const plane = document.createElement('img');
  plane.className = 'pp-plane';
  plane.src = 'assets/images/135256-airplane-plane.png';
  plane.alt = '';
  container.appendChild(plane);

  const trail = document.createElement('div');
  trail.className = 'pp-trail';
  container.appendChild(trail);

  // ══ ÉTAT ══
  let x       = -100;
  let y       = 15;
  let dirX    = 1; // 1 = droite, -1 = gauche
  let speed   = .3;
  let targetY = 15;
  let phase   = 'flying'; // flying | waiting
  let waitTime = 0;
  let visible = true;
  const W = () => window.innerWidth;
  const H = () => window.innerHeight;

  // ══ TRAJECTOIRE SINUSOÏDALE ══
  let tick = 0;
  let trailLength = 0;

  function update() {
    tick++;

    // Cache sur le hero — l'avion du hero prend le relais
    const heroH = document.getElementById('hero')?.offsetHeight || H();
    const scrollY = window.scrollY;

    if (scrollY < heroH * .3) {
      plane.style.opacity = '0';
      trail.style.opacity = '0';
      visible = false;
    } else {
      if (!visible) {
        plane.style.opacity = '.85';
        trail.style.opacity = '.6';
        visible = true;
      }
    }

    if (!visible) {
      requestAnimationFrame(update);
      return;
    }

    if (phase === 'flying') {

      // Mouvement horizontal
      x += speed * dirX;

      // Mouvement sinusoïdal vertical
      y = targetY + Math.sin(tick * .012) * 4;

      // Variation de vitesse douce
      speed = .28 + Math.abs(Math.sin(tick * .008)) * .15;

      // Mise à jour position avion
      const planeW = plane.offsetWidth || 50;

      plane.style.left = x + 'px';
      plane.style.top  = y + '%';
      plane.style.transform = `
        scaleX(${dirX === -1 ? -1 : 1})
        rotate(${Math.sin(tick * .012) * 3}deg)
      `;

      // Trainée
      trailLength = Math.min(trailLength + 2, 80);
      trail.style.width  = trailLength + 'px';
      trail.style.left   = (dirX === 1 ? x - trailLength : x + planeW) + 'px';
      trail.style.top    = `calc(${y}% + ${(plane.offsetHeight || 20) / 2}px)`;

      // Changement direction aux bords
      if (x > W() + 60) {
        phase   = 'waiting';
        waitTime = 60 + Math.random() * 80;
        dirX    = -1;
        x       = W() + 60;
        targetY = 8 + Math.random() * 20;
        trailLength = 0;
        plane.style.opacity = '0';
        trail.style.opacity = '0';
      } else if (x < -60 - (plane.offsetWidth || 50)) {
        phase   = 'waiting';
        waitTime = 60 + Math.random() * 80;
        dirX    = 1;
        x       = -60;
        targetY = 8 + Math.random() * 20;
        trailLength = 0;
        plane.style.opacity = '0';
        trail.style.opacity = '0';
      }

    } else if (phase === 'waiting') {
      waitTime--;
      if (waitTime <= 0) {
        phase = 'flying';
        // Réapparition côté opposé
        if (dirX === 1) {
          x = -60;
        } else {
          x = W() + 60;
        }
        plane.style.opacity = '.85';
        trail.style.opacity = '.6';
      }
    }

    requestAnimationFrame(update);
  }

  // ══ APPARITION INITIALE ══
  setTimeout(() => {
    x = -80;
    y = 12 + Math.random() * 15;
    targetY = y;
    plane.style.opacity = '0';
    trail.style.opacity = '0';
    update();
  }, 4000);

  // ══ SCROLL — hauteur cible change selon section ══
  const sections = ['quartiers', 'carte3d', 'metro', 'programme', 'temoignages', 'pratique', 'cta'];
  const yPositions = [12, 18, 8, 22, 14, 10, 16];

  window.addEventListener('scroll', () => {
    const scrollMid = window.scrollY + window.innerHeight / 2;

    sections.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (scrollMid >= el.offsetTop && scrollMid < el.offsetTop + el.offsetHeight) {
        // Transition douce vers nouvelle hauteur
        if (Math.abs(targetY - yPositions[i]) > 2) {
          targetY = yPositions[i];
        }
      }
    });
  });

});