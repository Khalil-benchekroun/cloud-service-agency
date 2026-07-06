/* ══════════════════════════════════════
   LOADER.JS — Écran de chargement
══════════════════════════════════════ */

(function() {

  // ── Crée le loader dynamiquement ──
  const loader = document.createElement('div');
  loader.id = 'loader';
  loader.innerHTML = `

    <!-- Fond UK décoratif -->
    <div class="loader-uk-lines">
      <div class="loader-uk-line-h" style="top:50%"></div>
      <div class="loader-uk-line-v" style="left:50%"></div>
      <div class="loader-uk-line-d1"></div>
      <div class="loader-uk-line-d2"></div>
    </div>

    <!-- Nuages -->
    <div class="loader-clouds" id="loader-clouds"></div>

    <!-- Trainée avion -->
    <div class="loader-trail"></div>

    <!-- Avion qui traverse -->
    <img
      class="loader-plane"
      src="assets/images/135256-airplane-plane.png"
      alt="avion"
    />

    <!-- Contenu central -->
    <div class="loader-content">
      <img class="loader-logo" src="assets/images/logo cloud.png" alt="Cloud Service Agency" />
      <div class="loader-title">
        <span class="loader-lon">LON</span><span class="loader-don">DON</span>
      </div>
      <div class="loader-sub">Cloud Service Agency · Séjour Linguistique</div>
      <div class="loader-bar-wrap">
        <div class="loader-bar"></div>
      </div>
      <div class="loader-status" id="loader-status">Chargement de l'expérience...</div>
    </div>
  `;

  // Insère en premier dans le body
  document.body.insertBefore(loader, document.body.firstChild);
  document.body.style.overflow = 'hidden';

  // ── Nuages animés ──
  const cloudsEl = document.getElementById('loader-clouds');
  const cloudData = [
    { w: 300, h: 80,  top: '15%', delay: '0s',   dur: '8s'  },
    { w: 200, h: 60,  top: '25%', delay: '1.5s',  dur: '10s' },
    { w: 400, h: 100, top: '65%', delay: '0.5s',  dur: '12s' },
    { w: 250, h: 70,  top: '75%', delay: '2s',    dur: '9s'  },
    { w: 180, h: 50,  top: '35%', delay: '3s',    dur: '11s' },
  ];
  cloudData.forEach(c => {
    const cloud = document.createElement('div');
    cloud.className = 'loader-cloud';
    cloud.style.cssText = `
      width:${c.w}px; height:${c.h}px;
      top:${c.top};
      left:-${c.w}px;
      animation-delay:${c.delay};
      animation-duration:${c.dur};
    `;
    cloudsEl.appendChild(cloud);
  });

  // ── Messages de statut ──
  const messages = [
    'Chargement de l\'expérience...',
    'Décollage de Casablanca...',
    'Survol de l\'Europe...',
    'Approche de Heathrow...',
    'Bienvenue à Londres ✈'
  ];

  const statusEl = document.getElementById('loader-status');
  let msgIdx = 0;

  const msgInterval = setInterval(() => {
    msgIdx = (msgIdx + 1) % messages.length;
    statusEl.style.opacity = '0';
    setTimeout(() => {
      statusEl.textContent = messages[msgIdx];
      statusEl.style.opacity = '1';
      statusEl.style.transition = 'opacity .4s ease';
    }, 200);
  }, 600);

  // ── Disparition du loader ──
  function hideLoader() {
    clearInterval(msgInterval);
    statusEl.textContent = 'Bienvenue à Londres ✈';
    statusEl.style.opacity = '1';

    setTimeout(() => {
      loader.classList.add('hide');
      document.body.style.overflow = '';

      setTimeout(() => {
        loader.style.display = 'none';
        loader.remove();
      }, 800);
    }, 400);
  }

  // ── TOUJOURS afficher le loader — min 2.8 secondes ──
  // On ignore le cache en forçant un timer systématique
  let pageReady = false;
  let timerDone = false;

  function tryHide() {
    if (pageReady && timerDone) hideLoader();
  }

  // Timer minimum obligatoire — toujours 2.8s même si page en cache
  setTimeout(() => {
    timerDone = true;
    tryHide();
  }, 2800);

  // Attend que la page soit prête
  if (document.readyState === 'complete') {
    pageReady = true;
    tryHide();
  } else {
    window.addEventListener('load', () => {
      pageReady = true;
      tryHide();
    });
  }

  // ── FORCE l'affichage même si page déjà en cache ──
  // Désactive le bfcache (back-forward cache)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      // Page restaurée depuis le cache navigateur
      document.body.insertBefore(loader, document.body.firstChild);
      loader.style.display = 'flex';
      loader.classList.remove('hide');
      loader.style.opacity = '1';
      document.body.style.overflow = 'hidden';

      setTimeout(() => {
        loader.classList.add('hide');
        document.body.style.overflow = '';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 800);
      }, 2800);
    }
  });

})();