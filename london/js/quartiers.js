document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const quartiers = [
    {
      name: 'Westminster',
      subtitle: 'Cœur du pouvoir',
      tag: 'Politique',
      desc: 'Big Ben, le Parlement, Buckingham Palace — marchez dans les pas de l\'histoire britannique chaque matin.',
      bg: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=1920&q=90',
      video: 'assets/images/videos/WESTMINSTER.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411464583!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHVpOGE1OUFF!2m2!1d51.50086382733086!2d-0.1219644823193434!3f320.28727845368377!4f-6.7835452742347115!5f0.7820865974627469',
      color: '#1a2a5c',
      tags: ['Histoire', 'Architecture', 'Politique', 'Iconic'],
      stats: [
        { num: '1066', lbl: 'Fondé en' },
        { num: '3km²', lbl: 'Surface' },
        { num: '24h', lbl: 'Animé' }
      ],
      pois: [
        { x: '55%', y: '40%', icon: '🏛', name: 'Big Ben', info: 'Horloge emblématique de 96m. Symbole de Londres depuis 1859.' },
        { x: '70%', y: '55%', icon: '👑', name: 'Buckingham Palace', info: 'Résidence officielle du Roi. Relève de la garde à 11h.' },
        { x: '40%', y: '60%', icon: '🌳', name: 'St James\'s Park', info: 'Le plus ancien parc royal de Londres. Pelicans depuis 1664.' }
      ]
    },
    {
      name: 'Notting Hill',
      subtitle: 'L\'âme colorée',
      tag: 'Bohème',
      desc: 'Maisons pastel, marché de Portobello, cafés et bookshops. Le quartier le plus instagrammable de Londres.',
      bg: 'https://images.unsplash.com/photo-1551913902-c92207136625?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1551913902-c92207136625?w=1920&q=90',
      video: 'assets/images/videos/Notting Hill.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411514080!6m8!1m7!1snqwtT22Pj0Px7Vu6XCxiSA!2m2!1d51.51702672431124!2d-0.20587567165499!3f317.0935193497045!4f-14.486081703133195!5f0.7820865974627469',
      color: '#5c1a3a',
      tags: ['Bohème', 'Marché', 'Cafés', 'Instagram'],
      stats: [
        { num: '200+', lbl: 'Boutiques' },
        { num: '1999', lbl: 'Film culte' },
        { num: '∞', lbl: 'Charme' }
      ],
      pois: [
        { x: '50%', y: '45%', icon: '🌸', name: 'Portobello Road', info: 'Marché mythique. Antiquités, street food, couleurs uniques.' },
        { x: '65%', y: '60%', icon: '📚', name: 'The Notting Hill Bookshop', info: 'La vraie librairie du film de 1999 avec Hugh Grant.' },
        { x: '35%', y: '55%', icon: '🎨', name: 'Maisons Pastel', info: 'Les maisons colorées de Portobello Road, symbole du quartier.' }
      ]
    },
    {
      name: 'Camden',
      subtitle: 'Underground London',
      tag: 'Culture',
      desc: 'Marché alternatif, musique live, street food du monde entier. L\'anglais le plus authentique de Londres.',
      bg: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=1920&q=90',
      video: 'assets/images/videos/Camden.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411582640!6m8!1m7!1s5kRSB8g7jfvLsbiWiCNp0w!2m2!1d51.53904237748463!2d-0.1425119997547017!3f258.2902!4f0!5f0.7820865974627469',
      color: '#1a3a1a',
      tags: ['Musique', 'Street Food', 'Art', 'Underground'],
      stats: [
        { num: '1000+', lbl: 'Stands' },
        { num: '7j/7', lbl: 'Marché' },
        { num: '#1', lbl: 'Underground' }
      ],
      pois: [
        { x: '45%', y: '50%', icon: '🎸', name: 'Camden Market', info: '1000 stands de mode, musique et street food. Ouvert 7j/7.' },
        { x: '60%', y: '40%', icon: '🍜', name: 'Street Food World', info: 'Cuisines du monde entier. Goûtez London en mangeant.' },
        { x: '35%', y: '65%', icon: '🎵', name: 'Venues Légendaires', info: 'Amy Winehouse, The Clash, Blur — tous ont joué ici.' }
      ]
    },
    {
      name: 'Oxford Street',
      subtitle: 'L\'artère mythique',
      tag: 'Shopping',
      desc: '300 boutiques, Selfridges, Carnaby Street. La rue la plus fréquentée d\'Europe — votre salle d\'anglais à ciel ouvert.',
      bg: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=1920&q=90',
      video: 'assets/images/videos/Oxford Street.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411632022!6m8!1m7!1sOZMVZkknyRJh3CMYmZrixg!2m2!1d51.51553787698054!2d-0.1398458685888654!3f274.74996461857376!4f-3.6743014541924026!5f0.7820865974627469',
      color: '#3a2a1a',
      tags: ['Shopping', 'Mode', 'Luxe', 'Street'],
      stats: [
        { num: '300+', lbl: 'Boutiques' },
        { num: '500k', lbl: 'Visiteurs/j' },
        { num: '2km', lbl: 'De bonheur' }
      ],
      pois: [
        { x: '50%', y: '45%', icon: '🛍', name: 'Selfridges', info: 'Fondé en 1909. Temple du shopping londonien sur 5 étages.' },
        { x: '65%', y: '55%', icon: '🚌', name: 'Red Bus Stop', info: 'Montez sur un double-decker rouge — expérience 100% London.' },
        { x: '38%', y: '60%', icon: '✨', name: 'Carnaby Street', info: 'Rue emblématique de la mode depuis les Swinging Sixties.' }
      ]
    },
    {
      name: 'Shoreditch',
      subtitle: 'Le Berlin londonien',
      tag: 'Tech & Art',
      desc: 'Street art, startups, rooftops et restaurants branchés. Le quartier créatif où art et innovation se rencontrent.',
      bg: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1920&q=90',
      video: 'assets/images/videos/shoreditch.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411676710!6m8!1m7!1sBgN0wzQMmmYWtDHo2IyroQ!2m2!1d51.52199547416119!2d-0.07169805362114223!3f6.656575!4f0!5f0.7820865974627469',
      color: '#2a1a3a',
      tags: ['Tech', 'Street Art', 'Startups', 'Rooftops'],
      stats: [
        { num: '500+', lbl: 'Startups' },
        { num: '∞', lbl: 'Street Art' },
        { num: '#1', lbl: 'Créativité' }
      ],
      pois: [
        { x: '48%', y: '42%', icon: '🖼', name: 'Brick Lane Art', info: 'Galerie à ciel ouvert. Street art mondial concentré sur 1km.' },
        { x: '62%', y: '58%', icon: '💻', name: 'Silicon Roundabout', info: 'Le hub tech européen. Google, Amazon, Facebook ont des bureaux ici.' },
        { x: '35%', y: '52%', icon: '🍸', name: 'Rooftop Bars', info: 'Vue panoramique sur London depuis des terrasses uniques.' }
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
    // Fallback photo si la vidéo est absente
    videoEl.onerror = () => {
      videoWrap.innerHTML = `<div style="
        position:absolute; inset:0;
        background-image:url('${q.fullbg}');
        background-size:cover;
        background-position:center;
        filter:brightness(.7) saturate(1.1);
      "></div>`;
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
        📍 ${q.name} · Londres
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