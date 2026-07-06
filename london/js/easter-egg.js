/* ══════════════════════════════════════
   EASTER-EGG.JS — Big Ben après 3 min
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ══ CRÉATION EASTER EGG ══
  const ee = document.createElement('div');
  ee.id = 'easter-egg';
  ee.innerHTML = `
    <div class="ee-backdrop"></div>
    <div class="ee-timer-bar"></div>

    <div class="ee-content">

      <!-- Big Ben animé -->
      <div class="ee-bigben">
        <div class="ee-sound-waves">
          <div class="ee-wave"></div>
          <div class="ee-wave"></div>
          <div class="ee-wave"></div>
        </div>
        <div class="ee-bb-spire"></div>
        <div class="ee-bb-clock">
          <div class="ee-hand ee-hand-h" id="ee-hand-h"></div>
          <div class="ee-hand ee-hand-m" id="ee-hand-m"></div>
          <div class="ee-hand ee-hand-s" id="ee-hand-s"></div>
          <div class="ee-clock-center"></div>
        </div>
        <div class="ee-bb-tower"></div>
        <div class="ee-bb-base"></div>
      </div>

      <!-- Badge -->
      <div class="ee-stamp">🔔 Big Ben sonne</div>

      <!-- Titre -->
      <div class="ee-title">
        Vous avez passé<br/>
        <span>3 minutes à Londres</span> !
      </div>

      <!-- Texte -->
      <div class="ee-subtitle">
        Imaginez <strong style="color:#C8A84B">4 semaines</strong> à vivre cette ville,
        apprendre l'anglais dans ses rues, ses cafés et ses parcs.
        Cloud Service Agency transforme ce rêve en réalité. ✈
      </div>

      <!-- Boutons -->
      <div class="ee-btns">
        
          href="#cta"
          class="ee-btn-cta"
          id="ee-btn-cta"
          onclick="document.getElementById('easter-egg').classList.remove('active')"
        >
          ✈ Réserver mon séjour
        </a>
        <button class="ee-btn-close" id="ee-close">
          Continuer à explorer
        </button>
      </div>

    </div>
  `;
  document.body.appendChild(ee);

  // ── DONG texte ──
  const dong = document.createElement('div');
  dong.className = 'ee-dong';
  dong.textContent = 'DONG';
  document.body.appendChild(dong);

  // ══ MINUTERIE 3 MINUTES ══
  let triggered = false;
  const TRIGGER_TIME = 3 * 60 * 1000; // 3 minutes

  const timer = setTimeout(() => {
    if (!triggered) {
      triggered = true;
      triggerEasterEgg();
    }
  }, TRIGGER_TIME);

  // ══ DÉCLENCHEMENT ══
  function triggerEasterEgg() {

    // 1. Sons Big Ben
    try {
      const sound = new Audio('assets/images/sounds/big ben.wav');
      sound.volume = .6;
      sound.play().catch(() => {});

      // Rejoue 2 fois
      setTimeout(() => {
        sound.currentTime = 0;
        sound.play().catch(() => {});
      }, 2000);
      setTimeout(() => {
        sound.currentTime = 0;
        sound.play().catch(() => {});
      }, 4000);
    } catch(e) {}

    // 2. Animations DONG
    [0, 1800, 3600].forEach((delay, i) => {
      setTimeout(() => {
        dong.classList.remove('ring');
        void dong.offsetWidth;
        dong.classList.add('ring');
      }, delay);
    });

    // 3. Active le modal après les DONGs
    setTimeout(() => {
      ee.classList.add('active');
      ee.style.opacity = '1';

      // Aiguilles horloge avec l'heure de Londres
      setClockHands();

      // Confettis
      spawnConfetti();

      // Particules
      spawnParticles();

      // GSAP entrance
      if (typeof gsap !== 'undefined') {
        gsap.from('.ee-bigben', {
          scale: 0, rotation: -10,
          duration: .8, ease: 'back.out(1.4)',
          delay: .2
        });
        gsap.from('.ee-stamp', {
          opacity: 0, y: -20,
          duration: .5, ease: 'power3.out',
          delay: .5
        });
        gsap.from('.ee-title', {
          opacity: 0, y: 30,
          duration: .7, ease: 'power3.out',
          delay: .7
        });
        gsap.from('.ee-subtitle', {
          opacity: 0, x: -20,
          duration: .6, ease: 'power3.out',
          delay: .9
        });
        gsap.from('.ee-btns', {
          opacity: 0, y: 20,
          duration: .5, ease: 'power3.out',
          delay: 1.1
        });
      }
    }, 1000);
  }

  // ── Aiguilles horloge ──
  function setClockHands() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/London' }));
    const h = now.getHours() % 12;
    const m = now.getMinutes();
    const s = now.getSeconds();

    const secDeg  = s * 6;
    const minDeg  = m * 6 + s * .1;
    const hourDeg = h * 30 + m * .5;

    const handH = document.getElementById('ee-hand-h');
    const handM = document.getElementById('ee-hand-m');
    const handS = document.getElementById('ee-hand-s');

    if (handH) handH.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
    if (handM) handM.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
    if (handS) handS.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
  }

  // ── Confettis ──
  function spawnConfetti() {
    const colors = ['#CF142B', '#C8A84B', '#00247D', '#fff', '#FF6B6B'];
    for (let i = 0; i < 60; i++) {
      setTimeout(() => {
        const c = document.createElement('div');
        c.className = 'ee-confetti';
        c.style.cssText = `
          left:             ${Math.random() * 100}vw;
          top:              -10px;
          background:       ${colors[Math.floor(Math.random() * colors.length)]};
          animation-duration: ${Math.random() * 2 + 2}s;
          animation-delay:    0s;
          transform:          rotate(${Math.random() * 360}deg);
          width:              ${Math.random() * 8 + 4}px;
          height:             ${Math.random() * 8 + 4}px;
          border-radius:      ${Math.random() > .5 ? '50%' : '2px'};
        `;
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 4000);
      }, i * 50);
    }
  }

  // ── Particules dorées ──
  function spawnParticles() {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;

    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'ee-particle';
      const angle = (i / 20) * Math.PI * 2;
      const dist  = 100 + Math.random() * 150;
      p.style.cssText = `
        left: ${cx}px;
        top:  ${cy}px;
        --tx: ${Math.cos(angle) * dist}px;
        --ty: ${Math.sin(angle) * dist}px;
        animation-duration: ${.8 + Math.random() * .6}s;
        animation-delay: ${Math.random() * .3}s;
      `;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2000);
    }
  }

  // ── Fermer ──
  document.getElementById('ee-close')?.addEventListener('click', () => {
    if (typeof gsap !== 'undefined') {
      gsap.to(ee, {
        opacity: 0, duration: .4, ease: 'power2.in',
        onComplete: () => {
          ee.classList.remove('active');
          ee.style.opacity = '';
        }
      });
    } else {
      ee.classList.remove('active');
    }
  });

  // Clic backdrop
  ee.querySelector('.ee-backdrop')?.addEventListener('click', () => {
    document.getElementById('ee-close')?.click();
  });

  // Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && ee.classList.contains('active')) {
      document.getElementById('ee-close')?.click();
    }
  });

});