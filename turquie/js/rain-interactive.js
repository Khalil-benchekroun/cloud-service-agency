/* ══════════════════════════════════════
   RAIN-INTERACTIVE.JS — Brume de chaleur dorée interactive
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Canvas dédié ──
  const canvas = document.createElement('canvas');
  canvas.id = 'rain-interactive-canvas';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  // ══ PARAMÈTRES ══
  const MOTES_COUNT  = 110;

  // ── Particules dorées (sable / chaleur) ──
  let motes = Array.from({ length: MOTES_COUNT }, () => createMote());

  function createMote(x = null) {
    return {
      x:       x ?? Math.random() * W,
      y:       Math.random() * H,
      r:       Math.random() * 2 + .6,
      speed:   Math.random() * 1.2 + .4,
      drift:   Math.random() * .6 - .3,
      opacity: Math.random() * .4 + .12,
      phase:   Math.random() * Math.PI * 2
    };
  }

  // ── Halos de chaleur (remplacent les ripples) ──
  let halos = [];

  function createHalo(x, y, force = 1) {
    halos.push({
      x, y,
      radius:  0,
      maxR:    30 + Math.random() * 40 * force,
      opacity: .6 * force,
      speed:   2 + Math.random() * 2 * force
    });
    if (halos.length > 40) halos.splice(0, halos.length - 40);
  }

  // ── Interaction souris — souffle de chaleur ──
  let mouseX = -1000, mouseY = -1000;
  let lastHaloTime = 0;
  let isMouseOnCanvas = false;

  canvas.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isMouseOnCanvas = true;

    const now = Date.now();
    if (now - lastHaloTime > 90) {
      lastHaloTime = now;
      createHalo(mouseX, mouseY, .6);

      motes.forEach(m => {
        const dx = m.x - mouseX;
        const dy = m.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const force = (80 - dist) / 80;
          m.x += (dx / dist) * force * 6;
          m.y += (dy / dist) * force * 3;
          m.opacity = Math.min(m.opacity + force * .3, .8);
        }
      });
    }
  });

  canvas.addEventListener('mouseleave', () => {
    isMouseOnCanvas = false;
    mouseX = -1000;
    mouseY = -1000;
  });

  // Clic — éclat doré
  canvas.addEventListener('click', e => {
    const x = e.clientX;
    const y = e.clientY;

    createHalo(x, y, 2);
    [60, 120, 200].forEach(delay => {
      setTimeout(() => {
        createHalo(
          x + (Math.random() - .5) * 30,
          y + (Math.random() - .5) * 30,
          1.1
        );
      }, delay);
    });

    motes.forEach(m => {
      const dx = m.x - x;
      const dy = m.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        m.opacity = Math.min(m.opacity + force * .5, 1);
        m.r       = Math.min(m.r + force * 1.5, 4);
      }
    });
  });

  // ── Rendu ──
  function draw() {
    ctx.clearRect(0, 0, W, H);

    // ── Particules dorées ──
    motes.forEach(m => {
      m.phase += .015;
      const x = m.x + Math.sin(m.phase) * 4;

      ctx.beginPath();
      ctx.arc(x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,162,39,${m.opacity})`;
      ctx.fill();

      m.y -= m.speed;
      m.x += m.drift * .3;
      m.opacity = Math.max(m.opacity - .0006, .12);

      if (m.y < -10 || m.x < -10 || m.x > W + 10) {
        m.y = H + 10;
        m.x = Math.random() * W;
        m.speed   = Math.random() * 1.2 + .4;
        m.opacity = Math.random() * .4 + .12;
        m.r       = Math.random() * 2 + .6;
      }
    });

    // ── Halos de chaleur ──
    halos = halos.filter(h => h.opacity > .01);
    halos.forEach(h => {
      ctx.beginPath();
      ctx.ellipse(h.x, h.y, h.radius, h.radius * .6, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(201,162,39,${h.opacity})`;
      ctx.lineWidth   = 1;
      ctx.stroke();

      h.radius  += h.speed;
      h.opacity -= h.opacity / 22;
    });

    // ── Effet souris — halo doré ──
    if (isMouseOnCanvas && mouseX > 0) {
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 60);
      grad.addColorStop(0, 'rgba(201,162,39,.07)');
      grad.addColorStop(1, 'rgba(201,162,39,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(mouseX - 60, mouseY - 60, 120, 120);
    }

    requestAnimationFrame(draw);
  }

  draw();

  // ══ ACTIVATION PAR SECTION ══
  function checkSection() {
    const heroH = document.getElementById('hero')?.offsetHeight || window.innerHeight;
    const scrollY = window.scrollY;

    if (scrollY < heroH) {
      canvas.classList.add('visible');
    } else {
      canvas.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', checkSection);
  checkSection();

  // ── Hint interactif ──
  const hint = document.createElement('div');
  hint.className = 'rain-hint';
  hint.textContent = '☀️ Bougez votre souris dans la chaleur dorée';
  document.body.appendChild(hint);

  setTimeout(() => {
    if (window.scrollY < window.innerHeight) {
      hint.classList.add('visible');
      setTimeout(() => hint.classList.remove('visible'), 4000);
    }
  }, 2000);

  canvas.addEventListener('mousemove', () => hint.classList.remove('visible'));

});
