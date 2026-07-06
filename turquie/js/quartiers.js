document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const quartiers = [
    {
      name: 'Sultanahmet',
      subtitle: 'Le coeur historique',
      tag: 'Patrimoine',
      desc: "Hagia Sophia, Mosquée Bleue, Palais de Topkapi — 2500 ans d'histoire à portée de main.",
      bg: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1920&q=90',
      video: 'assets/images/videos/Sultanahmet.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411464583!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHVpOGE1OUFF!2m2!1d41.0082!2d28.9784!3f320!4f-6!5f0.78',
      color: '#E30A17',
      tags: ['Histoire', 'Mosquées', 'Musées', 'UNESCO'],
      stats: [
        { num: '537', lbl: 'Hagia Sophia fondée' },
        { num: '4000+', lbl: "Ans d'histoire" },
        { num: '1 km2', lbl: 'Patrimoine mondial' }
      ],
      pois: [
        { x: '50%', y: '38%', icon: '🕌', name: 'Hagia Sophia', info: "Chef-d'oeuvre byzantin du VIe siècle. Emblème d'Istanbul." },
        { x: '65%', y: '55%', icon: '🔵', name: 'Mosquée Bleue', info: "La seule mosquée d'Istanbul avec 6 minarets. Faïences Iznik." },
        { x: '38%', y: '62%', icon: '👑', name: 'Palais Topkapi', info: "Centre du pouvoir ottoman pendant 400 ans. Trésor impérial." }
      ]
    },
    {
      name: 'Beyoglu & Taksim',
      subtitle: 'Le coeur moderne',
      tag: 'Cosmopolite',
      desc: "Istiklal Caddesi, Galata Tower, restaurants et rooftops. L'Istanbul vivante et branchée.",
      bg: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1920&q=90',
      video: 'assets/images/videos/Beyoglu.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411514080!6m8!1m7!1snqwtT22Pj0Px7Vu6XCxiSA!2m2!1d41.0333!2d28.9772!3f317!4f-14!5f0.78',
      color: '#C9A227',
      tags: ['Shopping', 'Rooftops', 'Restaurants', 'Nuit'],
      stats: [
        { num: '1.4km', lbl: 'Istiklal Caddesi' },
        { num: '140+', lbl: 'Restaurants' },
        { num: '67m', lbl: 'Tour Galata' }
      ],
      pois: [
        { x: '48%', y: '42%', icon: '🗼', name: 'Tour de Galata', info: 'Tour médiévale offrant une vue panoramique à 360° sur Istanbul.' },
        { x: '62%', y: '58%', icon: '🚋', name: 'Istiklal Caddesi', info: 'Artère piétonne emblématique. Boutiques, galeries, musiques du monde.' },
        { x: '35%', y: '55%', icon: '🌆', name: 'Place Taksim', info: "Coeur de l'Istanbul moderne. Point de départ de toutes les aventures." }
      ]
    },
    {
      name: 'Karakoy & Eminonu',
      subtitle: 'Le front de mer',
      tag: 'Bosphore',
      desc: "Pont de Galata, marché aux épices, ferries. Le Bosphore s'ouvre devant vous chaque matin.",
      bg: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=1920&q=90',
      video: 'assets/images/videos/Karakoy.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411582640!6m8!1m7!1s5kRSB8g7jfvLsbiWiCNp0w!2m2!1d41.0163!2d28.9736!3f258!4f0!5f0.78',
      color: '#0C6E8C',
      tags: ['Bosphore', 'Ferry', 'Epices', 'Marché'],
      stats: [
        { num: '1664', lbl: 'Marché aux épices' },
        { num: '24h', lbl: 'Ferries actifs' },
        { num: '490m', lbl: 'Pont de Galata' }
      ],
      pois: [
        { x: '45%', y: '48%', icon: '🌶', name: 'Grand Bazar aux Epices', info: 'Misir Carsisi — 4000 épices, thés et douceurs ottomanes depuis 1664.' },
        { x: '60%', y: '38%', icon: '⛵', name: 'Ferry sur le Bosphore', info: 'Traversée mythique entre Europe et Asie.' },
        { x: '35%', y: '65%', icon: '🌉', name: 'Pont de Galata', info: 'Pont emblématique peuplé de pêcheurs. Restaurants de poissons frais.' }
      ]
    },
    {
      name: 'Grand Bazar & Laleli',
      subtitle: "L'ame commercante",
      tag: 'Shopping',
      desc: "4000 boutiques, cuir, céramiques, tapis et bijoux. Le plus grand bazar couvert du monde.",
      bg: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=90',
      video: 'assets/images/videos/Grand Bazar.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411632022!6m8!1m7!1sOZMVZkknyRJh3CMYmZrixg!2m2!1d41.0106!2d28.9678!3f274!4f-3!5f0.78',
      color: '#8B0000',
      tags: ['Bazar', 'Artisanat', 'Tapis', 'Bijoux'],
      stats: [
        { num: '4000+', lbl: 'Boutiques' },
        { num: '1461', lbl: 'Fondé en' },
        { num: '58', lbl: 'Rues couvertes' }
      ],
      pois: [
        { x: '50%', y: '45%', icon: '🏺', name: 'Grand Bazar (Kapalicarsi)', info: 'Le plus grand marché couvert au monde. 4000 boutiques, 58 rues.' },
        { x: '65%', y: '55%', icon: '🟦', name: 'Céramiques Iznik', info: 'Les faïences bleues ottomanes les plus célèbres du monde.' },
        { x: '38%', y: '60%', icon: '🟫', name: "Tapis d'Orient", info: 'Des centaines ateliers de tapis noués à la main, authentiques.' }
      ]
    },
    {
      name: 'Kadikoy & Uskudar',
      subtitle: "L'Istanbul d'Asie",
      tag: 'Asiatique',
      desc: "L'autre rive du Bosphore. Marchés locaux, cafés bohèmes et vue imprenable sur la skyline européenne.",
      bg: 'https://images.unsplash.com/photo-1572116127367-1faea2b56f9e?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1572116127367-1faea2b56f9e?w=1920&q=90',
      video: 'assets/images/videos/Kadikoy.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411676710!6m8!1m7!1sBgN0wzQMmmYWtDHo2IyroQ!2m2!1d40.9927!2d29.0235!3f6!4f0!5f0.78',
      color: '#2E7D32',
      tags: ['Bohème', 'Marché', 'Vue', 'Local'],
      stats: [
        { num: '2', lbl: 'Continents' },
        { num: '20min', lbl: 'En ferry' },
        { num: '100%', lbl: 'Authenticité' }
      ],
      pois: [
        { x: '48%', y: '40%', icon: '🗺', name: 'Tour de Léandre', info: 'Petite île romantique au milieu du Bosphore. Symbole de la ville.' },
        { x: '62%', y: '58%', icon: '🐟', name: 'Marché de Kadikoy', info: 'Le marché alimentaire le plus animé. Saveurs locales authentiques.' },
        { x: '35%', y: '52%', icon: '🌅', name: 'Vue sur Europe', info: 'Panorama exceptionnel sur la skyline de Sultanahmet depuis la rive asiatique.' }
      ]
    }
  ];

  // ══ CRÉATION PORTES ══
  const container = document.querySelector('.portes-container');

  quartiers.forEach((q, i) => {
    const porte = document.createElement('div');
    porte.className = 'porte';
    porte.innerHTML = `
      <div class="porte-bg" style="background-image:url('${q.bg}')"></div>
      <div class="porte-color" style="background:${q.color}"></div>
      <div class="porte-number">${String(i+1).padStart(2,'0')}</div>
      <div class="porte-tag">${q.tag}</div>
      <div class="porte-content">
        <div class="porte-name">${q.name}</div>
        <div class="porte-subtitle">${q.subtitle}</div>
        <div class="porte-enter-btn">Entrer ↗</div>
      </div>
      <div class="porte-line"></div>
    `;
    porte.addEventListener('click', () => openPortail(i));
    container.appendChild(porte);
  });

  // ══ APPARITION PORTES ══
  ScrollTrigger.create({
    trigger: '#quartiers',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.to('.porte', {
        opacity: 1, y: 0,
        duration: .7, ease: 'power3.out',
        stagger: .12
      });
      setTimeout(() => {
        const hint = document.querySelector('.portes-hint');
        if (hint) hint.style.opacity = '1';
      }, 800);
    }
  });

  setTimeout(() => {
    const portes = document.querySelectorAll('.porte');
    let allHidden = true;
    portes.forEach(p => {
      if (parseFloat(getComputedStyle(p).opacity) > 0) allHidden = false;
    });
    if (allHidden) {
      gsap.to('.porte', { opacity: 1, y: 0, duration: .7, ease: 'power3.out', stagger: .12 });
      const hint = document.querySelector('.portes-hint');
      if (hint) hint.style.opacity = '1';
    }
  }, 1200);

  gsap.from('#quartiers .section-header', {
    opacity: 0, y: 40, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '#quartiers', start: 'top 80%' }
  });

  // ══ TILT 3D SOURIS ══
  document.querySelectorAll('.porte').forEach(porte => {
    porte.addEventListener('mousemove', e => {
      const rect = porte.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width/2)  / (rect.width/2);
      const dy = (e.clientY - rect.top  - rect.height/2) / (rect.height/2);
      porte.style.transform = `translateY(-16px) scale(1.04) rotateX(${-dy*8}deg) rotateY(${dx*8}deg)`;
    });
    porte.addEventListener('mouseleave', () => {
      porte.style.transform = '';
    });
  });

  // ══ PORTAIL ══
  let currentQ  = 0;
  let videoEl   = null;
  let mode360   = false;
  const portail = document.getElementById('portail');

  function openPortail(idx) {
    currentQ = idx;
    mode360  = false;
    const q  = quartiers[idx];

    switchToVideo(q);

    portail.querySelector('.portail-label').textContent = q.subtitle;
    portail.querySelector('.portail-title').textContent = q.name;
    portail.querySelector('.portail-desc').textContent  = q.desc;

    portail.querySelector('.portail-tags').innerHTML =
      q.tags.map(t => `<span class="portail-tag">${t}</span>`).join('');

    portail.querySelector('.portail-stats').innerHTML =
      q.stats.map(s => `
        <div class="portail-stat">
          <div class="num">${s.num}</div>
          <div class="lbl">${s.lbl}</div>
        </div>
      `).join('');

    const poiContainer = portail.querySelector('.portail-pois');
    poiContainer.innerHTML = '';
    q.pois.forEach(poi => {
      const el = document.createElement('div');
      el.className = 'poi';
      el.style.left = poi.x;
      el.style.top  = poi.y;
      el.innerHTML  = `
        <div class="poi-dot"></div>
        <div class="poi-bubble">
          <div class="poi-bubble-icon">${poi.icon}</div>
          <div class="poi-bubble-name">${poi.name}</div>
          <div class="poi-bubble-info">${poi.info}</div>
        </div>
      `;
      poiContainer.appendChild(el);
    });

    portail.querySelectorAll('.portail-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });

    portail.classList.add('active', 'opening');
    document.body.style.overflow = 'hidden';

    const btn360 = portail.querySelector('.portail-360-btn');
    if (btn360) {
      btn360.classList.remove('active');
      btn360.innerHTML = '🔄 Vue 360°';
    }

    gsap.fromTo('.portail-content',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: .7, ease: 'power3.out', delay: .3 }
    );
    gsap.fromTo('.poi',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: .5, ease: 'back.out(1.5)', stagger: .15, delay: .6 }
    );
  }

  // ── Mode vidéo ──
  function switchToVideo(q) {
    const videoWrap = portail.querySelector('.portail-video-wrap');

    if (videoEl) {
      videoEl.pause();
      videoEl.src = '';
      videoEl.remove();
      videoEl = null;
    }

    const old360 = videoWrap.querySelector('iframe.sv-iframe');
    if (old360) old360.remove();

    const loadOverlay = videoWrap.querySelector('.load-overlay');
    if (loadOverlay) loadOverlay.remove();

    videoEl = document.createElement('video');
    videoEl.src         = q.video;
    videoEl.autoplay    = true;
    videoEl.muted       = true;
    videoEl.loop        = true;
    videoEl.playsInline = true;
    videoEl.style.cssText = `
      position:absolute; top:50%; left:50%;
      transform:translate(-50%,-50%);
      min-width:100%; min-height:100%;
      width:auto; height:auto;
      object-fit:cover;
    `;
    // Fallback : si la vidéo est absente, affiche la photo plein écran
    videoEl.onerror = () => {
      videoWrap.innerHTML = `<div style="position:absolute; inset:0; background-image:url('${q.fullbg}'); background-size:cover; background-position:center; filter:brightness(.55) saturate(1.15);"></div>`;
    };
    videoWrap.innerHTML = '';
    videoWrap.appendChild(videoEl);
    videoEl.play().catch(() => {});

    const soundBtn = portail.querySelector('.portail-sound');
    if (soundBtn) {
      soundBtn.textContent = '🔇';
      soundBtn.onclick = function() {
        videoEl.muted = !videoEl.muted;
        this.textContent = videoEl.muted ? '🔇' : '🔊';
      };
    }

    mode360 = false;
    const pois = portail.querySelector('.portail-pois');
    if (pois) pois.style.display = '';
  }

  // ── Mode 360° ──
  function switchTo360(q) {
    const videoWrap = portail.querySelector('.portail-video-wrap');

    if (videoEl) {
      videoEl.pause();
      videoEl.src = '';
      videoEl.remove();
      videoEl = null;
    }

    // Overlay chargement
    const loadOverlay = document.createElement('div');
    loadOverlay.className = 'load-overlay';
    loadOverlay.style.cssText = `
      position:absolute; inset:0;
      background:#0d1f3c;
      display:flex; flex-direction:column;
      align-items:center; justify-content:center;
      z-index:5; color:#fff; gap:1rem;
    `;
    loadOverlay.innerHTML = `
      <div style="font-size:2.5rem; animation:spin360 1s linear infinite;">🔄</div>
      <div style="font-size:.8rem; letter-spacing:.2em; text-transform:uppercase; color:rgba(255,255,255,.6);">
        Chargement vue 360°...
      </div>
      <div style="font-size:.7rem; color:rgba(255,255,255,.3); letter-spacing:.1em;">
        📍 ${q.name} · Dubaï
      </div>
    `;
    videoWrap.innerHTML = '';
    videoWrap.appendChild(loadOverlay);

    // iframe Street View
    setTimeout(() => {
      const iframe = document.createElement('iframe');
      iframe.className = 'sv-iframe';
      iframe.src = q.streetview;
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.style.cssText = `
        position:absolute; inset:0;
        width:100%; height:100%;
        border:none; opacity:0;
        transition:opacity .8s ease;
      `;

      iframe.onload = () => {
        gsap.to(loadOverlay, {
          opacity: 0, duration: .4,
          onComplete: () => loadOverlay.remove()
        });
        gsap.to(iframe, { opacity: 1, duration: .8 });
      };

      videoWrap.appendChild(iframe);

      // Cache les POI
      const pois = portail.querySelector('.portail-pois');
      if (pois) pois.style.display = 'none';

      // Désactive son
      const soundBtn = portail.querySelector('.portail-sound');
      if (soundBtn) {
        soundBtn.textContent = '🔇';
        soundBtn.onclick = null;
      }

    }, 400);

    mode360 = true;
  }

  // ── Bouton 360 ──
  const btn360 = portail.querySelector('.portail-360-btn');
  if (btn360) {
    btn360.addEventListener('click', () => {
      const q = quartiers[currentQ];
      if (!mode360) {
        switchTo360(q);
        btn360.classList.add('active');
        btn360.innerHTML = '▶ Retour Vidéo';
      } else {
        switchToVideo(q);
        btn360.classList.remove('active');
        btn360.innerHTML = '🔄 Vue 360°';
      }
    });
  }

  // ── Fermer ──
  function closePortail() {
    gsap.to('.portail-content', { x: -30, opacity: 0, duration: .25, ease: 'power2.in' });
    gsap.to(portail, {
      opacity: 0, duration: .4, ease: 'power2.in',
      onComplete: () => {
        portail.classList.remove('active', 'opening');
        portail.style.opacity = '';
        document.body.style.overflow = '';

        if (videoEl) {
          videoEl.pause();
          videoEl.src = '';
          videoEl.remove();
          videoEl = null;
        }
        portail.querySelector('.portail-video-wrap').innerHTML = '';

        mode360 = false;
        const pois = portail.querySelector('.portail-pois');
        if (pois) pois.style.display = '';

        const btn360 = portail.querySelector('.portail-360-btn');
        if (btn360) {
          btn360.classList.remove('active');
          btn360.innerHTML = '🔄 Vue 360°';
        }
      }
    });
  }

  portail.querySelector('.portail-close').addEventListener('click', closePortail);

  portail.querySelector('.portail-prev').addEventListener('click', () => {
    openPortail((currentQ - 1 + quartiers.length) % quartiers.length);
  });
  portail.querySelector('.portail-next').addEventListener('click', () => {
    openPortail((currentQ + 1) % quartiers.length);
  });

  portail.querySelectorAll('.portail-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => openPortail(i));
  });

  document.addEventListener('keydown', e => {
    if (!portail.classList.contains('active')) return;
    if (e.key === 'Escape')     closePortail();
    if (e.key === 'ArrowRight') openPortail((currentQ + 1) % quartiers.length);
    if (e.key === 'ArrowLeft')  openPortail((currentQ - 1 + quartiers.length) % quartiers.length);
  });

});