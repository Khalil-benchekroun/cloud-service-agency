/* ══════════════════════════════════════
   RAIN-INTERACTIVE.JS — Pluie avec Ripple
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
  const DROPS_COUNT  = 150;
  const RIPPLE_MAX   = 12;
  const BASE_OPACITY = 0.18;

  // ── Gouttes ──
  let drops = Array.from({ length: DROPS_COUNT }, () => createDrop());

  function createDrop(x = null) {
    return {
      x:       x ?? Math.random() * W,
      y:       Math.random() * H,
      len:     Math.random() * 16 + 6,
      speed:   Math.random() * 5 + 4,
      opacity: Math.random() * .35 + .1,
      width:   Math.random() * .6 + .2,
      angle:   Math.PI / 2 + (Math.random() - .5) * .2
    };
  }

  // ── Ripples (ondulations) ──
  let ripples = [];

  function createRipple(x, y, force = 1) {
    ripples.push({
      x, y,
      radius:  0,
      maxR:    30 + Math.random() * 40 * force,
      opacity: .8 * force,
      speed:   2 + Math.random() * 2 * force,
      width:   1.5 * force,
      // Ripples secondaires
      children: Math.random() > .5 ? [
        { delay: 80,  r: 0, maxR: 15 * force, opacity: .5 * force },
        { delay: 160, r: 0, maxR: 8  * force, opacity: .3 * force }
      ] : []
    });

    // Limite le nombre de ripples
    if (ripples.length > 40) ripples.splice(0, ripples.length - 40);
  }

  // Ripples automatiques quand les gouttes touchent le sol
  function autoRipple() {
    drops.forEach(drop => {
      if (drop.y > H) {
        if (Math.random() < .15) {
          createRipple(drop.x, H - 2, .4);
        }
        // Reset la goutte
        drop.y = -20;
        drop.x = Math.random() * W;
      }
    });
  }

  // ── Interaction souris ──
  let mouseX = -1000, mouseY = -1000;
  let lastRippleTime = 0;
  let isMouseOnCanvas = false;

  canvas.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isMouseOnCanvas = true;

    const now = Date.now();
    if (now - lastRippleTime > 80) {
      lastRippleTime = now;
      // Ondulation sous la souris
      createRipple(mouseX, mouseY, .7);

      // Dévie les gouttes proches
      drops.forEach(drop => {
        const dx = drop.x - mouseX;
        const dy = drop.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const force = (80 - dist) / 80;
          drop.x += (dx / dist) * force * 8;
          drop.speed += force * 2;
          drop.opacity = Math.min(drop.opacity + force * .3, .8);
        }
      });
    }
  });

  canvas.addEventListener('mouseleave', () => {
    isMouseOnCanvas = false;
    mouseX = -1000;
    mouseY = -1000;
  });

  // Clic — grosse explosion de ripples
  canvas.addEventListener('click', e => {
    const x = e.clientX;
    const y = e.clientY;

    // Ripple principal fort
    createRipple(x, y, 2);

    // 4 ripples secondaires décalés
    [60, 120, 200, 300].forEach(delay => {
      setTimeout(() => {
        createRipple(
          x + (Math.random() - .5) * 30,
          y + (Math.random() - .5) * 30,
          1.2
        );
      }, delay);
    });

    // Accélère les gouttes proches
    drops.forEach(drop => {
      const dx = drop.x - x;
      const dy = drop.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        drop.speed  += force * 8;
        drop.opacity = Math.min(drop.opacity + force * .5, 1);
        drop.len    += force * 10;
      }
    });

    // Remet les gouttes à la normale progressivement
    setTimeout(() => {
      drops = drops.map(d => ({
        ...d,
        speed:   Math.min(d.speed, 9),
        opacity: Math.max(d.opacity - .2, .1),
        len:     Math.max(d.len - 5, 6)
      }));
    }, 500);
  });

  // ── Rendu ──
  function draw() {
    ctx.clearRect(0, 0, W, H);

    // ── Gouttes ──
    drops.forEach(drop => {
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(
        drop.x - Math.cos(drop.angle) * drop.len,
        drop.y - Math.sin(drop.angle) * drop.len
      );
      ctx.strokeStyle = `rgba(0, 36, 125, ${drop.opacity})`;
      ctx.lineWidth   = drop.width;
      ctx.stroke();

      // Mouvement
      drop.y += drop.speed * Math.sin(drop.angle);
      drop.x += drop.speed * Math.cos(drop.angle) * .3;

      // Reset si hors écran
      if (drop.y > H + 20 || drop.x < -10 || drop.x > W + 10) {
        drop.y = -20;
        drop.x = Math.random() * W;
        drop.speed   = Math.random() * 5 + 4;
        drop.opacity = Math.random() * .35 + .1;
        drop.len     = Math.random() * 16 + 6;
      }
    });

    // ── Ripples ──
    ripples = ripples.filter(r => r.opacity > .01);
    ripples.forEach(r => {
      // Ripple principal
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.radius, r.radius * .3, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 36, 125, ${r.opacity})`;
      ctx.lineWidth   = r.width;
      ctx.stroke();

      r.radius  += r.speed;
      r.opacity -= r.opacity / 25;
      r.width   = Math.max(r.width - .02, .3);

      // Ripples enfants
      r.children.forEach(child => {
        if (child.delay > 0) {
          child.delay -= 16;
          return;
        }
        child.r += r.speed * .8;
        child.opacity -= child.opacity / 30;

        ctx.beginPath();
        ctx.ellipse(r.x, r.y, child.r, child.r * .25, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 36, 125, ${child.opacity})`;
        ctx.lineWidth   = .8;
        ctx.stroke();
      });
    });

    // ── Effet souris — halo ──
    if (isMouseOnCanvas && mouseX > 0) {
      const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 60);
      grad.addColorStop(0, 'rgba(0, 36, 125, .06)');
      grad.addColorStop(1, 'rgba(0, 36, 125, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(mouseX - 60, mouseY - 60, 120, 120);
    }

    autoRipple();
    requestAnimationFrame(draw);
  }

  draw();

  // ══ ACTIVATION PAR SECTION ══
  // Active sur le hero seulement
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
  hint.textContent = '🌧 Bougez votre souris dans la pluie';
  document.body.appendChild(hint);

  // Montre le hint après 2s sur le hero
  setTimeout(() => {
    if (window.scrollY < window.innerHeight) {
      hint.classList.add('visible');
      setTimeout(() => hint.classList.remove('visible'), 4000);
    }
  }, 2000);

  // Cache le hint quand l'utilisateur interagit
  canvas.addEventListener('mousemove', () => hint.classList.remove('visible'));

});