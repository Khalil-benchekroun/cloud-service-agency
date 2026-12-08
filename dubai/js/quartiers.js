document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const quartiers = [
    {
      name: 'Downtown Dubai',
      subtitle: 'Le cœur emblématique',
      tag: 'Iconique',
      desc: 'Burj Khalifa, Dubai Mall, la Dubai Fountain — le centre névralgique de la ville la plus spectaculaire du monde.',
      bg: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=90',
      video: 'assets/images/videos/Downtown Dubai.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411464583!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHVpOGE1OUFF!2m2!1d25.197197!2d55.274376!3f320!4f-6!5f0.78',
      color: '#C9A227',
      tags: ['Gratte-ciel', 'Shopping', 'Luxe', 'Iconic'],
      stats: [
        { num: '828m', lbl: 'Burj Khalifa' },
        { num: '2010', lbl: 'Inauguré' },
        { num: '1200+', lbl: 'Boutiques' }
      ],
      pois: [
        { x: '55%', y: '38%', icon: '🏙', name: 'Burj Khalifa', info: 'La plus haute tour du monde, 828m. Vue panoramique depuis le 124e étage.' },
        { x: '68%', y: '58%', icon: '🛍', name: 'Dubai Mall', info: 'Le plus grand centre commercial du monde par surface. 1200 boutiques.' },
        { x: '42%', y: '62%', icon: '⛲', name: 'Dubai Fountain', info: 'Le plus grand spectacle de fontaines chorégraphiées au monde.' }
      ]
    },
    {
      name: 'Dubai Marina & JBR',
      subtitle: 'Vagues et gratte-ciels',
      tag: 'Beachfront',
      desc: 'Marina Walk, plage de JBR, yachts et restaurants face à la mer. Le quartier le plus instagrammable de Dubaï.',
      bg: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=1920&q=90',
      video: 'assets/images/videos/Dubai Marina.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411514080!6m8!1m7!1snqwtT22Pj0Px7Vu6XCxiSA!2m2!1d25.0805!2d55.1403!3f317!4f-14!5f0.78',
      color: '#0EA5B5',
      tags: ['Plage', 'Yachts', 'Restaurants', 'Instagram'],
      stats: [
        { num: '3.5km', lbl: 'Marina Walk' },
        { num: '40+', lbl: 'Tours' },
        { num: '7j/7', lbl: 'Plage ouverte' }
      ],
      pois: [
        { x: '50%', y: '45%', icon: '🌊', name: 'Marina Walk', info: 'Promenade de 7km bordée de cafés, yachts et tours futuristes.' },
        { x: '65%', y: '60%', icon: '🏖', name: 'JBR Beach', info: 'Plage publique aménagée, The Beach mall, sports nautiques.' },
        { x: '35%', y: '55%', icon: '🛥', name: 'Dubai Marina Yacht Club', info: 'Le rendez-vous des amateurs de yachting et de coucher de soleil.' }
      ]
    },
    {
      name: 'Al Fahidi & Deira',
      subtitle: 'L\'âme historique',
      tag: 'Patrimoine',
      desc: 'Souks dorés, traversées en abra sur la Dubai Creek, maisons à vent traditionnelles. Le Dubaï d\'avant les gratte-ciels.',
      bg: 'https://images.unsplash.com/photo-1583321500900-82807e458f3c?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1583321500900-82807e458f3c?w=1920&q=90',
      video: 'assets/images/videos/Al Fahidi Deira.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411582640!6m8!1m7!1s5kRSB8g7jfvLsbiWiCNp0w!2m2!1d25.2637!2d55.2972!3f258!4f0!5f0.78',
      color: '#B45309',
      tags: ['Souks', 'Patrimoine', 'Abra', 'Authentique'],
      stats: [
        { num: '1830s', lbl: 'Fondé' },
        { num: '300+', lbl: 'Étals Souk de l\'Or' },
        { num: '1 AED', lbl: 'Traversée Abra' }
      ],
      pois: [
        { x: '45%', y: '48%', icon: '✨', name: 'Gold Souk', info: 'Des tonnes d\'or exposées à ciel ouvert. Le plus grand marché à l\'or du monde.' },
        { x: '60%', y: '38%', icon: '⛵', name: 'Abra sur la Creek', info: 'Traversez la Dubai Creek en bateau-taxi traditionnel pour 1 dirham.' },
        { x: '35%', y: '65%', icon: '🏛', name: 'Al Fahidi Historic District', info: 'Maisons en corail et tours à vent du Dubaï du 19e siècle.' }
      ]
    },
    {
      name: 'City Walk & Mall of the Emirates',
      subtitle: 'Shopping nouvelle génération',
      tag: 'Shopping',
      desc: '630 boutiques, Ski Dubai, façades à ciel ouvert. Votre salle d\'anglais à ciel ouvert, climatisée à 22°C.',
      bg: 'https://images.unsplash.com/photo-1607353784535-c1b063e0db40?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1607353784535-c1b063e0db40?w=1920&q=90',
      video: 'assets/images/videos/City Walk Mall of Emirates.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411632022!6m8!1m7!1sOZMVZkknyRJh3CMYmZrixg!2m2!1d25.1181!2d55.2003!3f274!4f-3!5f0.78',
      color: '#EC4899',
      tags: ['Shopping', 'Mode', 'Ski Indoor', 'Street'],
      stats: [
        { num: '630+', lbl: 'Boutiques MOE' },
        { num: '22°C', lbl: 'Piste de ski' },
        { num: '2km', lbl: 'De bonheur' }
      ],
      pois: [
        { x: '50%', y: '45%', icon: '⛷', name: 'Ski Dubai', info: 'Une piste de ski indoor au cœur du désert. Unique au monde.' },
        { x: '65%', y: '55%', icon: '🛍', name: 'Mall of the Emirates', info: '630 boutiques, cinémas, et la fameuse piste de ski sous un même toit.' },
        { x: '38%', y: '60%', icon: '✨', name: 'City Walk', info: 'Rue piétonne à ciel ouvert, art urbain et façades architecturales spectaculaires.' }
      ]
    },
    {
      name: 'DIFC & Business Bay',
      subtitle: 'Le Wall Street du Moyen-Orient',
      tag: 'Business',
      desc: 'Tours de verre, art galleries, fintechs et traders. Le quartier où la finance mondiale rencontre l\'anglais des affaires.',
      bg: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
      fullbg: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1920&q=90',
      video: 'assets/images/videos/DIFC Business Bay.mp4',
      streetview: 'https://www.google.com/maps/embed?pb=!4v1782411676710!6m8!1m7!1sBgN0wzQMmmYWtDHo2IyroQ!2m2!1d25.2138!2d55.2822!3f6!4f0!5f0.78',
      color: '#6366F1',
      tags: ['Finance', 'Tours', 'Art', 'Business English'],
      stats: [
        { num: '20000+', lbl: 'Professionnels' },
        { num: '#1', lbl: 'Hub financier MEASA' },
        { num: '24h', lbl: 'Animé' }
      ],
      pois: [
        { x: '48%', y: '40%', icon: '🏢', name: 'DIFC Gate Avenue', info: 'Le centre financier le plus important du Moyen-Orient. Banques, fonds, art galleries.' },
        { x: '62%', y: '58%', icon: '💼', name: 'Burj Daman', info: 'Une des tours phares de la place financière, sièges de multinationales.' },
        { x: '35%', y: '52%', icon: '🌆', name: 'Business Bay Skyline', info: 'Vue panoramique sur la Dubai Water Canal et ses tours futuristes.' }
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