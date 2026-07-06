document.addEventListener('DOMContentLoaded', () => {

  // ── Cursor ──
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX - 6 + 'px';
    cursor.style.top  = e.clientY - 6 + 'px';
  });
  document.querySelectorAll('a, button, .badge, .q-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
  });

  // ── Pluie ──
  const rainCanvas = document.getElementById('rain-canvas');
  const rCtx = rainCanvas.getContext('2d');
  function resizeRain() {
    rainCanvas.width  = window.innerWidth;
    rainCanvas.height = window.innerHeight;
  }
  resizeRain();
  window.addEventListener('resize', resizeRain);

  const drops = Array.from({ length: 100 }, () => ({
    x:       Math.random() * window.innerWidth,
    y:       Math.random() * window.innerHeight,
    len:     Math.random() * 12 + 5,
    speed:   Math.random() * 3 + 3,
    opacity: Math.random() * .4 + .2,
    width:   Math.random() * .4 + .3,
  }));

  function drawRain() {
    rCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
    drops.forEach(d => {
      rCtx.beginPath();
      rCtx.moveTo(d.x, d.y);
      rCtx.lineTo(d.x - .8, d.y + d.len);
      rCtx.strokeStyle = `rgba(0,36,125,${d.opacity})`;
      rCtx.lineWidth = d.width;
      rCtx.stroke();
      d.y += d.speed;
      if (d.y > rainCanvas.height) {
        d.y = -20;
        d.x = Math.random() * rainCanvas.width;
      }
    });
    requestAnimationFrame(drawRain);
  }
  drawRain();

  // ── GSAP ──
  gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({ delay: .2 });

  tl.to('#pretitle',   { opacity: 1, y: 0, duration: .7, ease: 'power3.out' });
  tl.to('#w1',         { opacity: 1, y: 0, rotateX: 0, duration: .65, ease: 'back.out(1.4)' }, '-=.2');
  tl.to('#w2',         { opacity: 1, y: 0, rotateX: 0, duration: .65, ease: 'back.out(1.4)' }, '-=.45');
  tl.to('#subtitle',   { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=.2');
  tl.to('#badges',     { opacity: 1, y: 0, duration: .55, ease: 'power3.out' }, '-=.35');
  tl.to('#hero-cta',   { opacity: 1, y: 0, duration: .55, ease: 'power3.out' }, '-=.3');
  tl.to('#bigben',     { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' }, '-=.7');
  tl.to('#phonebox',   { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' }, '-=1');
  tl.to('#scroll-ind', { opacity: 1, duration: .5, ease: 'power2.out' }, '+=.4');

  // ── Avion — entrée depuis la droite ──
  gsap.to('.hero-plane', {
    opacity: 1,
    x: 0,
    rotate: -3,
    duration: 2.6,
    ease: 'power3.out',
    delay: .6,
    onComplete: () => {
      gsap.to('.hero-plane', {
        y: '-=14',
        rotate: '-=1',
        duration: 3.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      });
    }
  });

  // Parallax souris avion
  let planeReady = false;
  setTimeout(() => { planeReady = true; }, 3200);
  document.addEventListener('mousemove', e => {
    if (!planeReady) return;
    const mx = (e.clientX / window.innerWidth  - .5) * 20;
    const my = (e.clientY / window.innerHeight - .5) * 10;
    gsap.to('.hero-plane', {
      x: mx, y: my,
      duration: 1.8, ease: 'power2.out', overwrite: false
    });
  });

  // CTA pulse
  gsap.to('#hero-cta', {
    boxShadow: '0 0 28px rgba(207,20,43,.5)',
    duration: 1.4, yoyo: true, repeat: -1,
    ease: 'sine.inOut', delay: 2.5
  });

  // Scroll parallax
  gsap.to('.hero-bg', {
    yPercent: 18, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero-content', {
    yPercent: 22, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: '55% top', scrub: true }
  });

});