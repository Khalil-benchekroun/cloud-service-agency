/* ══════════════════════════════════════
   PHONEBOX3D.JS — Vraie K2 Londres SVG
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ══ SVG CABINE K2 RÉALISTE ══
  // Dimensions : 80x180px — fidèle à la K2 de Londres
  function createCabineSVG(width, height, lightOn = false) {
    const w = width;
    const h = height;
    const red = '#DC0A1E';
    const redDark = '#A00010';
    const redLight = '#FF1A2E';
    const gold = '#C8A84B';
    const glassColor = lightOn
      ? 'rgba(255,240,180,.55)'
      : 'rgba(180,220,255,.45)';
    const glassStroke = lightOn
      ? 'rgba(255,220,100,.4)'
      : 'rgba(180,220,255,.3)';

    return `
<svg width="${w}" height="${h}" viewBox="0 0 80 180"
     xmlns="http://www.w3.org/2000/svg" class="pb3d-svg">
  <defs>
    <linearGradient id="redGrad${width}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="${redDark}"/>
      <stop offset="30%"  stop-color="${redLight}"/>
      <stop offset="70%"  stop-color="${red}"/>
      <stop offset="100%" stop-color="${redDark}"/>
    </linearGradient>
    <linearGradient id="roofGrad${width}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%"   stop-color="${redLight}"/>
      <stop offset="60%"  stop-color="${red}"/>
      <stop offset="100%" stop-color="${redDark}"/>
    </linearGradient>
    <linearGradient id="sideGrad${width}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="${redDark}"/>
      <stop offset="100%" stop-color="#880010"/>
    </linearGradient>
    <filter id="glow${width}">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- ── PERSPECTIVE 3D CÔTÉ DROIT ── -->
  <!-- Face droite (perspective) -->
  <polygon points="68,8 80,14 80,172 68,168"
           fill="url(#sideGrad${width})"/>
  <!-- Toit côté droit -->
  <polygon points="40,2 80,8 80,14 40,8"
           fill="#880010"/>

  <!-- ── CORPS PRINCIPAL ── -->

  <!-- Base en marches -->
  <rect x="4"  y="168" width="64" height="6"  fill="${redDark}" rx="1"/>
  <rect x="2"  y="172" width="68" height="5"  fill="#880010" rx="1"/>
  <rect x="0"  y="175" width="72" height="5"  fill="#660008" rx="1"/>
  <!-- Ombre base -->
  <ellipse cx="36" cy="180" rx="36" ry="2" fill="rgba(0,0,0,.3)"/>

  <!-- Corps principal -->
  <rect x="4" y="8" width="64" height="160" fill="url(#redGrad${width})" rx="2"/>

  <!-- ── TOIT DÔME ── -->
  <!-- Corps du toit -->
  <rect x="4" y="4" width="64" height="10" fill="url(#roofGrad${width})" rx="2"/>
  <!-- Courbe dôme -->
  <path d="M 4 8 Q 36 -2 68 8" fill="${red}" stroke="${redDark}" stroke-width="1"/>
  <path d="M 8 7 Q 36 0 64 7" fill="${redLight}" opacity=".4"/>
  <!-- Rebord toit -->
  <rect x="2" y="8" width="68" height="3" fill="${redDark}" rx="1"/>
  <!-- Boule dorée sommet -->
  <circle cx="36" cy="2" r="4" fill="${gold}" stroke="#A07030" stroke-width=".8"/>
  <circle cx="35" cy="1" r="1.5" fill="rgba(255,255,255,.5)"/>
  <!-- Tige -->
  <rect x="35" y="5" width="2" height="4" fill="${gold}"/>

  <!-- ── PANNEAU TELEPHONE EN HAUT ── -->
  <rect x="8" y="12" width="56" height="10" fill="rgba(0,0,0,.75)" rx="1"/>
  <text x="36" y="20" text-anchor="middle"
        font-family="Arial, sans-serif" font-size="5.5" font-weight="900"
        fill="white" letter-spacing="1.5">TELEPHONE</text>

  <!-- ── COURONNE ROYALE ── -->
  <g transform="translate(26, 23)" opacity=".9">
    <!-- Base couronne -->
    <rect x="0" y="6" width="28" height="3" fill="${gold}" rx=".5"/>
    <!-- Arches couronne -->
    <path d="M 2 6 Q 7 0 14 3 Q 21 0 26 6" fill="none" stroke="${gold}" stroke-width="1.5"/>
    <!-- Boules couronne -->
    <circle cx="2"  cy="6" r="1.5" fill="${gold}"/>
    <circle cx="14" cy="3" r="2"   fill="${gold}"/>
    <circle cx="26" cy="6" r="1.5" fill="${gold}"/>
    <!-- Croix centrale -->
    <rect x="13" y="0" width="2" height="4" fill="${gold}"/>
    <rect x="11" y="1" width="6" height="1.5" fill="${gold}"/>
  </g>

  <!-- ── FENÊTRES HAUTE GAUCHE ── -->
  <!-- Cadre fenêtre gauche -->
  <rect x="8" y="32" width="24" height="38" fill="${redDark}" rx="1"/>
  <!-- Vitres 2x4 -->
  <rect x="10" y="34" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="21" y="34" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="10" y="43" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="21" y="43" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="10" y="52" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="21" y="52" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="10" y="61" width="10" height="7"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="21" y="61" width="10" height="7"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <!-- Croisillons horizontaux -->
  <line x1="8"  y1="42"  x2="32" y2="42"  stroke="${red}" stroke-width=".8"/>
  <line x1="8"  y1="51"  x2="32" y2="51"  stroke="${red}" stroke-width=".8"/>
  <line x1="8"  y1="60"  x2="32" y2="60"  stroke="${red}" stroke-width=".8"/>
  <!-- Croisillon vertical -->
  <line x1="20" y1="32"  x2="20" y2="70"  stroke="${red}" stroke-width=".8"/>

  <!-- ── FENÊTRES HAUTE DROITE ── -->
  <rect x="40" y="32" width="24" height="38" fill="${redDark}" rx="1"/>
  <rect x="42" y="34" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="53" y="34" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="42" y="43" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="53" y="43" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="42" y="52" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="53" y="52" width="10" height="8"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="42" y="61" width="10" height="7"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="53" y="61" width="10" height="7"  fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <line x1="40" y1="42"  x2="64" y2="42"  stroke="${red}" stroke-width=".8"/>
  <line x1="40" y1="51"  x2="64" y2="51"  stroke="${red}" stroke-width=".8"/>
  <line x1="40" y1="60"  x2="64" y2="60"  stroke="${red}" stroke-width=".8"/>
  <line x1="52" y1="32"  x2="52" y2="70"  stroke="${red}" stroke-width=".8"/>

  <!-- Séparateur central entre fenêtres -->
  <rect x="32" y="32" width="8" height="38" fill="url(#redGrad${width})"/>
  <!-- Relief central -->
  <rect x="35" y="32" width="2" height="38" fill="rgba(255,255,255,.08)"/>

  <!-- ── PORTE ── -->
  <rect x="14" y="72" width="40" height="90" fill="${redDark}" rx="2"/>
  <!-- Fenêtre porte haut -->
  <rect x="16" y="74" width="17" height="22" fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="34" y="74" width="18" height="22" fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <!-- Croisillons porte haut -->
  <line x1="14" y1="84"  x2="54" y2="84"  stroke="${red}" stroke-width=".8"/>
  <line x1="14" y1="93"  x2="54" y2="93"  stroke="${red}" stroke-width=".8"/>
  <line x1="33" y1="72"  x2="33" y2="96"  stroke="${red}" stroke-width=".8"/>
  <!-- Fenêtre porte bas -->
  <rect x="16" y="98"  width="17" height="22" fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <rect x="34" y="98"  width="18" height="22" fill="${glassColor}" stroke="${glassStroke}" stroke-width=".5" rx=".5"/>
  <!-- Croisillons porte bas -->
  <line x1="14" y1="108" x2="54" y2="108" stroke="${red}" stroke-width=".8"/>
  <line x1="14" y1="117" x2="54" y2="117" stroke="${red}" stroke-width=".8"/>
  <line x1="33" y1="96"  x2="33" y2="120" stroke="${red}" stroke-width=".8"/>
  <!-- Partie basse porte (opaque) -->
  <rect x="16" y="122" width="36" height="38" fill="${red}" rx="1"/>
  <!-- Reflet porte -->
  <rect x="16" y="74" width="5" height="86" fill="rgba(255,255,255,.06)" rx="1"/>
  <!-- Poignée dorée -->
  <rect x="47" y="118" width="3.5" height="12" fill="${gold}" rx="1.5"/>
  <circle cx="48.5" cy="118" r="2.5" fill="${gold}" stroke="#A07030" stroke-width=".5"/>
  <!-- Encadrement porte -->
  <rect x="13" y="71" width="42" height="2" fill="${gold}" opacity=".6"/>

  <!-- ── REFLETS GLOBAUX ── -->
  <!-- Reflet lumineux face avant -->
  <rect x="6" y="10" width="8" height="155" fill="rgba(255,255,255,.06)" rx="1"/>
  <!-- Ombre droite interne -->
  <rect x="60" y="10" width="6" height="155" fill="rgba(0,0,0,.15)" rx="1"/>

  <!-- ── LUMIÈRE INTÉRIEURE (nuit) ── -->
  ${lightOn ? `
  <rect x="14" y="72" width="40" height="90" fill="rgba(255,240,180,.12)"
        rx="2" class="pb3d-interior"/>
  ` : ''}

  <!-- ── REFLETS VITRES ── -->
  <rect x="10" y="34" width="3" height="35" fill="rgba(255,255,255,.15)" rx="1"/>
  <rect x="42" y="34" width="3" height="35" fill="rgba(255,255,255,.15)" rx="1"/>
  <rect x="16" y="74" width="2" height="45" fill="rgba(255,255,255,.12)" rx="1"/>

</svg>`;
  }

  // ══ CRÉATION DU WRAPPER ══
  const wrapper = document.createElement('div');
  wrapper.id = 'phonebox3d-wrapper';
  wrapper.innerHTML = `
    <div class="phonebox3d-hint">📞 Appelez-nous depuis Londres !</div>
    <div class="pb3d-scene" id="pb3d-scene">
      ${createCabineSVG(80, 180, false)}
    </div>
  `;
  document.body.appendChild(wrapper);

  // ══ MODAL ══
  const modal = document.createElement('div');
  modal.id = 'phonebox3d-modal';
  modal.innerHTML = `
    <div class="phone-modal-inner">
      ${createCabineSVG(50, 110, true).replace('class="pb3d-svg"', 'class="phone-modal-cabin-svg"')}
      <div class="phone-modal-title">Cloud Service Agency</div>
      <div class="phone-modal-sub">📍 Mohammedia · Séjours Londres</div>
      <div class="phone-signal">
        <div class="phone-signal-bar"></div>
        <div class="phone-signal-bar"></div>
        <div class="phone-signal-bar"></div>
        <div class="phone-signal-bar"></div>
        <div class="phone-signal-bar"></div>
        <div class="phone-signal-bar"></div>
        <div class="phone-signal-bar"></div>
      </div>
      <div class="phone-modal-info">
        <div class="phone-modal-number">+212 669 621 713</div>
        <div class="phone-modal-label">WhatsApp · Réponse sous 24h</div>
      </div>
      <div class="phone-modal-btns">
        
          href="https://wa.me/212669621713?text=Bonjour%2C%20je%20vous%20contacte%20depuis%20votre%20site%20London%20%E2%9C%88%20Je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20un%20s%C3%A9jour%20linguistique%20%C3%A0%20Londres."
          target="_blank"
          class="phone-btn-call"
        >💬 WhatsApp</a>
        <button class="phone-btn-close" id="phone-close-btn">✕</button>
      </div>
      <div class="phone-modal-footer">Cliquez WhatsApp pour démarrer</div>
    </div>
  `;
  document.body.appendChild(modal);

  // ══ INTERACTIONS ══
  const scene = document.getElementById('pb3d-scene');
  let isOpen = false;
  let isDragging = false;
  let startX = 0;
  let rotY = -18;

  // ── Clic → ouvre modal ──
  wrapper.addEventListener('click', (e) => {
    if (isDragging) return;
    if (!isOpen) openCabin();
  });

  function openCabin() {
    isOpen = true;

    // Rotation pour montrer la porte
    gsap.to(scene, {
      rotateY: -55, rotateX: 6, scale: 1.12,
      duration: .7, ease: 'power3.out'
    });

    // Lumière intérieure
    gsap.to(wrapper, { filter: 'drop-shadow(0 0 12px rgba(220,10,30,.5))', duration: .4 });

    setTimeout(() => {
      modal.classList.add('active');
    }, 500);

    // Son
    try {
      const s = new Audio('assets/images/sounds/big ben.wav');
      s.volume = .15;
      s.play().catch(() => {});
    } catch(e) {}
  }

  function closeCabin() {
    isOpen = false;
    modal.classList.remove('active');
    setTimeout(() => {
      gsap.to(scene, {
        rotateY: rotY, rotateX: 3, scale: 1,
        duration: .5, ease: 'power3.out'
      });
      gsap.to(wrapper, { filter: 'none', duration: .3 });
    }, 200);
  }

  // ── Fermer ──
  document.getElementById('phone-close-btn').addEventListener('click', closeCabin);
  modal.addEventListener('click', e => { if (e.target === modal) closeCabin(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) closeCabin(); });

  // ── Drag rotation ──
  wrapper.addEventListener('mousedown', e => {
    if (isOpen) return;
    isDragging = false;
    startX = e.clientX;
  });
  document.addEventListener('mousemove', e => {
    if (isOpen || !(e.buttons & 1) || !wrapper.matches(':hover')) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 3) isDragging = true;
    const newRot = Math.max(-60, Math.min(10, rotY + dx * .4));
    gsap.to(scene, { rotateY: newRot, duration: .1, ease: 'none' });
  });
  document.addEventListener('mouseup', () => {
    if (!isOpen) {
      gsap.to(scene, { rotateY: rotY, duration: .6, ease: 'elastic.out(1,.5)' });
    }
    setTimeout(() => { isDragging = false; }, 50);
  });

  // ── Hover ──
  wrapper.addEventListener('mouseenter', () => {
    if (isOpen) return;
    gsap.to(scene, { rotateY: -32, rotateX: 5, duration: .4, ease: 'power2.out' });
  });
  wrapper.addEventListener('mouseleave', () => {
    if (isOpen) return;
    isDragging = false;
    gsap.to(scene, { rotateY: rotY, rotateX: 3, duration: .5, ease: 'power3.out' });
  });

  // ── Animation idle oscillation ──
  function idleAnim() {
    if (isOpen) { setTimeout(idleAnim, 200); return; }
    gsap.to(scene, {
      rotateY: -20, duration: 3, ease: 'sine.inOut',
      onComplete: () => {
        if (isOpen) { setTimeout(idleAnim, 200); return; }
        gsap.to(scene, {
          rotateY: -16, duration: 3, ease: 'sine.inOut',
          onComplete: idleAnim
        });
      }
    });
  }
  setTimeout(idleAnim, 2500);

  // ── Apparition ──
  gsap.from(wrapper, {
    opacity: 0, y: 40, scale: .7,
    duration: 1, ease: 'back.out(1.6)',
    delay: 3.5
  });

  // ── Mode nuit → lumière intérieure ──
  const observer = new MutationObserver(() => {
    const isNight = document.body.classList.contains('night-mode');
    const svgEl   = scene.querySelector('svg');
    if (svgEl) {
      const interior = svgEl.querySelector('.pb3d-interior');
      if (isNight && !interior) {
        scene.innerHTML = createCabineSVG(80, 180, true);
      } else if (!isNight && interior) {
        scene.innerHTML = createCabineSVG(80, 180, false);
      }
    }
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

});