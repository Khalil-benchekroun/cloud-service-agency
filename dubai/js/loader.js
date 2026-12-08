/* ══════════════════════════════════════
   LOADER.JS — Écran de chargement Dubai
══════════════════════════════════════ */

(function() {

  const loader = document.createElement('div');
  loader.id = 'loader';
  loader.innerHTML = `
    <div class="loader-uk-lines">
      <div class="loader-uk-line-h" style="top:50%"></div>
      <div class="loader-uk-line-v" style="left:50%"></div>
      <div class="loader-uk-line-d1"></div>
      <div class="loader-uk-line-d2"></div>
    </div>
    <div class="loader-clouds" id="loader-clouds"></div>
    <div class="loader-trail"></div>
    <img class="loader-plane" src="assets/images/135256-airplane-plane.png" alt="avion" />
    <div class="loader-content">
      <img class="loader-logo" src="assets/images/logo cloud.png" alt="Cloud Service Agency" />
      <div class="loader-title">
        <span class="loader-lon">DU</span><span class="loader-don">BAI</span>
      </div>
      <div class="loader-sub">Cloud Service Agency · Séjour Linguistique</div>
      <div class="loader-bar-wrap"><div class="loader-bar"></div></div>
      <div class="loader-status" id="loader-status">Chargement de l'expérience...</div>
    </div>
  `;

  // ── Insertion sécurisée (body garanti disponible) ──
  function init() {
    document.body.insertBefore(loader, document.body.firstChild);
    document.body.style.overflow = 'hidden';

    // Nuages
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
        top:${c.top}; left:-${c.w}px;
        animation-delay:${c.delay};
        animation-duration:${c.dur};
      `;
      cloudsEl.appendChild(cloud);
    });

    // Messages Dubai
    const messages = [
      "Chargement de l'expérience...",
      'Décollage de Casablanca...',
      'Cap sur les Émirats Arabes Unis...',
      'Approche de Dubai International...',
      'Bienvenue à Dubaï ✈'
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
    }, 560);

    // Disparition
    function hideLoader() {
      clearInterval(msgInterval);
      statusEl.textContent = 'Bienvenue à Dubaï ✈';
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

    let pageReady = false;
    let timerDone = false;

    function tryHide() {
      if (pageReady && timerDone) hideLoader();
    }

    setTimeout(() => { timerDone = true; tryHide(); }, 2800);

    if (document.readyState === 'complete') {
      pageReady = true; tryHide();
    } else {
      window.addEventListener('load', () => { pageReady = true; tryHide(); });
    }

    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        document.body.insertBefore(loader, document.body.firstChild);
        loader.style.display = 'flex';
        loader.classList.remove('hide');
        loader.style.opacity = '1';
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
          loader.classList.add('hide');
          document.body.style.overflow = '';
          setTimeout(() => { loader.style.display = 'none'; }, 800);
        }, 2800);
      }
    });
  }

  // Garanti : body existe si le script est dans <body>
  if (document.body) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }

})();