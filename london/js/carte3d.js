/* ══════════════════════════════════════
   CARTE3D.JS — Carte Londres Premium SVG
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const section = document.getElementById('carte3d');
  if (!section) return;

  // ══ DONNÉES QUARTIERS ══
  const quartiers = [
    {
      id: 'westminster',
      name: 'Westminster',
      tag: 'Politique & Histoire',
      icon: '🏛',
      desc: 'Big Ben, Parlement, Buckingham Palace.',
      color: '#3B82F6',
      colorFill: 'rgba(59,130,246,.35)',
      colorStroke: '#3B82F6',
      porteIdx: 0
    },
    {
      id: 'notting-hill',
      name: 'Notting Hill',
      tag: 'Bohème & Culture',
      icon: '🌸',
      desc: 'Maisons pastel, marché de Portobello.',
      color: '#EC4899',
      colorFill: 'rgba(236,72,153,.35)',
      colorStroke: '#EC4899',
      porteIdx: 1
    },
    {
      id: 'camden',
      name: 'Camden',
      tag: 'Musique & Art',
      icon: '🎸',
      desc: 'Marché alternatif, musique live.',
      color: '#10B981',
      colorFill: 'rgba(16,185,129,.35)',
      colorStroke: '#10B981',
      porteIdx: 2
    },
    {
      id: 'oxford-street',
      name: 'Oxford Street',
      tag: 'Shopping & Mode',
      icon: '🛍',
      desc: '300 boutiques, Selfridges.',
      color: '#F59E0B',
      colorFill: 'rgba(245,158,11,.35)',
      colorStroke: '#F59E0B',
      porteIdx: 3
    },
    {
      id: 'shoreditch',
      name: 'Shoreditch',
      tag: 'Tech & Street Art',
      icon: '🎨',
      desc: 'Street art, startups, rooftops.',
      color: '#8B5CF6',
      colorFill: 'rgba(139,92,246,.35)',
      colorStroke: '#8B5CF6',
      porteIdx: 4
    }
  ];

  // ══ CRÉATION SVG ══
  const mapInner = section.querySelector('.map-inner');

  // SVG principal — carte Londres stylisée
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.id = 'london-map-svg';
  svg.setAttribute('viewBox', '0 0 900 520');
  svg.setAttribute('xmlns', svgNS);

  svg.innerHTML = `
    <defs>
      <!-- Gradient fond -->
      <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
        <stop offset="0%"   stop-color="#0d2044"/>
        <stop offset="100%" stop-color="#060e1f"/>
      </radialGradient>

      <!-- Glow filters -->
      <filter id="glow-blue" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="rgba(0,0,0,.5)"/>
      </filter>

      <!-- Gradient Tamise -->
      <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%"   stop-color="#1a4a7a" stop-opacity=".8"/>
        <stop offset="50%"  stop-color="#1E6091" stop-opacity="1"/>
        <stop offset="100%" stop-color="#1a4a7a" stop-opacity=".8"/>
      </linearGradient>

      <!-- Pattern grille -->
      <pattern id="grid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,.04)" stroke-width="1"/>
      </pattern>

      <!-- Clip path carte -->
      <clipPath id="mapClip">
        <rect x="0" y="0" width="900" height="520" rx="14"/>
      </clipPath>
    </defs>

    <!-- Fond -->
    <rect width="900" height="520" fill="url(#bgGrad)" rx="14"/>
    <rect width="900" height="520" fill="url(#grid)" rx="14"/>

    <!-- Halo centre -->
    <radialGradient id="centerGlow" cx="50%" cy="60%" r="50%">
      <stop offset="0%"   stop-color="rgba(0,36,125,.3)"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
    <ellipse cx="450" cy="300" rx="400" ry="250" fill="url(#centerGlow)" opacity=".6"/>

    <!-- ══ ROUTES PRINCIPALES ══ -->
    <g id="roads" opacity=".5">
      <!-- Route principale horizontale (Oxford Street) -->
      <path d="M 120 260 Q 300 255 500 258 Q 650 261 780 265"
            fill="none" stroke="#2a4a6a" stroke-width="12" stroke-linecap="round"/>
      <path d="M 120 260 Q 300 255 500 258 Q 650 261 780 265"
            fill="none" stroke="#3a5a7a" stroke-width="4" stroke-dasharray="20 8"
            stroke-linecap="round" opacity=".6"/>

      <!-- Route nord-sud -->
      <path d="M 350 80 Q 355 180 358 260 Q 361 340 365 440"
            fill="none" stroke="#2a4a6a" stroke-width="8" stroke-linecap="round"/>

      <!-- Route diagonale nord-ouest -->
      <path d="M 150 120 Q 250 180 360 260"
            fill="none" stroke="#243a5a" stroke-width="6" stroke-linecap="round"/>

      <!-- Route est -->
      <path d="M 500 258 Q 600 270 700 290 Q 780 305 850 320"
            fill="none" stroke="#243a5a" stroke-width="6" stroke-linecap="round"/>

      <!-- Petites rues -->
      <path d="M 280 200 Q 320 230 360 260" fill="none" stroke="#1a3050" stroke-width="3"/>
      <path d="M 450 180 Q 460 220 465 258" fill="none" stroke="#1a3050" stroke-width="3"/>
      <path d="M 560 220 Q 580 240 590 260" fill="none" stroke="#1a3050" stroke-width="3"/>
      <path d="M 200 300 Q 280 290 360 280" fill="none" stroke="#1a3050" stroke-width="3"/>
      <path d="M 600 200 Q 620 230 630 258" fill="none" stroke="#1a3050" stroke-width="3"/>
      <path d="M 700 160 Q 710 200 715 258" fill="none" stroke="#1a3050" stroke-width="3"/>
    </g>

    <!-- ══ LA TAMISE ══ -->
    <g id="thames">
      <!-- Berge sud ombre -->
      <path d="M 60 360 Q 150 375 250 370 Q 350 365 450 375 Q 550 385 650 380 Q 730 375 840 385"
            fill="none" stroke="rgba(15,50,90,.8)" stroke-width="32" stroke-linecap="round"/>
      <!-- Corps de la Tamise -->
      <path d="M 60 360 Q 150 372 250 367 Q 350 362 450 372 Q 550 382 650 377 Q 730 372 840 382"
            fill="none" stroke="url(#riverGrad)" stroke-width="26" stroke-linecap="round"/>
      <!-- Reflet lumière -->
      <path d="M 80 358 Q 200 368 320 363 Q 440 358 560 368 Q 660 376 760 372"
            fill="none" stroke="rgba(100,180,255,.2)" stroke-width="3" stroke-linecap="round"
            stroke-dasharray="30 20"/>
      <!-- Label Tamise -->
      <text x="440" y="368" text-anchor="middle" fill="rgba(100,180,255,.7)"
            font-size="10" font-family="Georgia, serif" font-style="italic" letter-spacing="3">
        THE THAMES
      </text>
    </g>

    <!-- ══ ZONES QUARTIERS ══ -->

    <!-- WESTMINSTER — Centre-ouest, au-dessus de la Tamise -->
    <g class="quartier-zone" data-quartier="0" id="zone-westminster">
      <path class="zone-fill"
            d="M 280 150 Q 360 130 420 145 Q 450 155 460 180 Q 470 210 455 240 Q 440 265 410 275 Q 380 282 350 278 Q 310 272 285 255 Q 260 238 255 215 Q 248 188 260 170 Z"
            fill="rgba(59,130,246,.3)" stroke="#3B82F6" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
      <!-- Hachures légères -->
      <path d="M 290 160 L 450 160 M 285 175 L 460 175 M 280 190 L 462 190"
            stroke="#3B82F6" stroke-width=".5" stroke-opacity=".15" clip-path="url(#zone-w-clip)"/>
    </g>

    <!-- NOTTING HILL — Ouest, quartier résidentiel -->
    <g class="quartier-zone" data-quartier="1" id="zone-notting">
      <path class="zone-fill"
            d="M 100 160 Q 165 140 230 150 Q 265 158 278 178 Q 290 200 283 228 Q 275 252 252 265 Q 225 276 195 272 Q 155 266 125 248 Q 98 230 92 205 Q 85 178 100 160 Z"
            fill="rgba(236,72,153,.28)" stroke="#EC4899" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- CAMDEN — Nord, animé -->
    <g class="quartier-zone" data-quartier="2" id="zone-camden">
      <path class="zone-fill"
            d="M 310 60 Q 380 42 445 55 Q 475 65 482 90 Q 488 115 472 135 Q 456 154 428 160 Q 396 165 365 158 Q 330 150 312 130 Q 295 112 298 88 Z"
            fill="rgba(16,185,129,.28)" stroke="#10B981" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- OXFORD STREET — Centre, zone commerciale -->
    <g class="quartier-zone" data-quartier="3" id="zone-oxford">
      <path class="zone-fill"
            d="M 440 195 Q 510 178 575 188 Q 610 196 622 218 Q 632 240 620 262 Q 607 282 578 290 Q 545 298 510 292 Q 470 284 448 265 Q 428 246 430 222 Z"
            fill="rgba(245,158,11,.28)" stroke="#F59E0B" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- SHOREDITCH — Est, créatif -->
    <g class="quartier-zone" data-quartier="4" id="zone-shoreditch">
      <path class="zone-fill"
            d="M 640 120 Q 720 100 780 115 Q 815 125 825 152 Q 833 178 818 202 Q 800 224 768 232 Q 730 240 695 230 Q 655 218 638 195 Q 622 172 628 148 Z"
            fill="rgba(139,92,246,.28)" stroke="#8B5CF6" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- ══ BÂTIMENTS ICONIQUES ══ -->
    <g id="landmarks" filter="url(#shadow)">

      <!-- Big Ben silhouette -->
      <g transform="translate(330, 235)" opacity=".9">
        <!-- Tour -->
        <rect x="-5" y="-45" width="10" height="45" fill="#4a7ab5" rx="1"/>
        <!-- Horloge -->
        <rect x="-7" y="-54" width="14" height="12" fill="#5a8ac5" rx="1"/>
        <circle cx="0" cy="-48" r="5" fill="none" stroke="#C8A84B" stroke-width="1.5"/>
        <!-- Flèche -->
        <polygon points="0,-70 -3,-55 3,-55" fill="#C8A84B"/>
        <!-- Base -->
        <rect x="-8" y="0" width="16" height="5" fill="#3a6aa5" rx="1"/>
      </g>

      <!-- Tower Bridge -->
      <g transform="translate(580, 345)" opacity=".85">
        <!-- Tablier -->
        <rect x="-30" y="-5" width="60" height="4" fill="#4a7ab5"/>
        <!-- Tours -->
        <rect x="-30" y="-30" width="10" height="30" fill="#5a8ac5" rx="1"/>
        <rect x="20"  y="-30" width="10" height="30" fill="#5a8ac5" rx="1"/>
        <!-- Flèches tours -->
        <polygon points="-25,-42 -28,-30 -22,-30" fill="#C8A84B"/>
        <polygon points="25,-42 22,-30 28,-30"  fill="#C8A84B"/>
        <!-- Câbles -->
        <line x1="-25" y1="-38" x2="0"   y2="-8" stroke="#C8A84B" stroke-width="1" opacity=".6"/>
        <line x1="25"  y1="-38" x2="0"   y2="-8" stroke="#C8A84B" stroke-width="1" opacity=".6"/>
      </g>

      <!-- London Eye -->
      <g transform="translate(420, 340)" opacity=".8">
        <circle cx="0" cy="-18" r="18" fill="none" stroke="#3B82F6" stroke-width="2"/>
        <circle cx="0" cy="-18" r="2"  fill="#3B82F6"/>
        <line x1="0" y1="0" x2="0" y2="-36" stroke="#3B82F6" stroke-width="1.5"/>
        <!-- Nacelles -->
        <circle cx="18"  cy="-18" r="3" fill="rgba(59,130,246,.5)" stroke="#3B82F6" stroke-width="1"/>
        <circle cx="-18" cy="-18" r="3" fill="rgba(59,130,246,.5)" stroke="#3B82F6" stroke-width="1"/>
        <circle cx="0"   cy="-36" r="3" fill="rgba(59,130,246,.5)" stroke="#3B82F6" stroke-width="1"/>
        <circle cx="13"  cy="-5"  r="2" fill="rgba(59,130,246,.4)" stroke="#3B82F6" stroke-width="1"/>
        <circle cx="-13" cy="-5"  r="2" fill="rgba(59,130,246,.4)" stroke="#3B82F6" stroke-width="1"/>
      </g>

      <!-- St Paul's Cathedral -->
      <g transform="translate(500, 320)" opacity=".75">
        <rect x="-12" y="-20" width="24" height="20" fill="#3a5a8a" rx="1"/>
        <path d="M -8 -20 Q 0 -40 8 -20" fill="#4a6a9a"/>
        <rect x="-2" y="-45" width="4" height="10" fill="#C8A84B"/>
      </g>

      <!-- Buckingham Palace -->
      <g transform="translate(310, 295)" opacity=".7">
        <rect x="-20" y="-14" width="40" height="14" fill="#4a6a9a" rx="1"/>
        <rect x="-16" y="-20" width="8"  height="8"  fill="#3a5a8a"/>
        <rect x="8"   y="-20" width="8"  height="8"  fill="#3a5a8a"/>
        <rect x="-2"  y="-18" width="4"  height="10" fill="#C8A84B"/>
      </g>

    </g>

    <!-- ══ POINTS PULSE SUR CHAQUE QUARTIER ══ -->
    <g id="pulse-points">
      <!-- Westminster -->
      <circle cx="360" cy="212" r="4" fill="#3B82F6" class="map-pulse" style="animation-delay:0s"/>
      <circle cx="360" cy="212" r="10" fill="none" stroke="#3B82F6" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite;"/>

      <!-- Notting Hill -->
      <circle cx="188" cy="208" r="4" fill="#EC4899" class="map-pulse" style="animation-delay:.5s"/>
      <circle cx="188" cy="208" r="10" fill="none" stroke="#EC4899" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite .5s;"/>

      <!-- Camden -->
      <circle cx="392" cy="105" r="4" fill="#10B981" class="map-pulse" style="animation-delay:1s"/>
      <circle cx="392" cy="105" r="10" fill="none" stroke="#10B981" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite 1s;"/>

      <!-- Oxford Street -->
      <circle cx="530" cy="238" r="4" fill="#F59E0B" class="map-pulse" style="animation-delay:1.5s"/>
      <circle cx="530" cy="238" r="10" fill="none" stroke="#F59E0B" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite 1.5s;"/>

      <!-- Shoreditch -->
      <circle cx="728" cy="168" r="4" fill="#8B5CF6" class="map-pulse" style="animation-delay:2s"/>
      <circle cx="728" cy="168" r="10" fill="none" stroke="#8B5CF6" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite 2s;"/>
    </g>

    <!-- ══ ICÔNES FLOTTANTES ══ -->
    <g id="floating-icons">

      <!-- Westminster — Big Ben emoji zone -->
      <g class="map-icon-wrap" style="animation-delay:0s" transform="translate(360,175)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(59,130,246,.9)" stroke="#3B82F6" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🏛</text>
      </g>

      <!-- Notting Hill -->
      <g class="map-icon-wrap" style="animation-delay:.6s" transform="translate(188,172)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(236,72,153,.9)" stroke="#EC4899" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🌸</text>
      </g>

      <!-- Camden -->
      <g class="map-icon-wrap" style="animation-delay:1.2s" transform="translate(392,70)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(16,185,129,.9)" stroke="#10B981" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🎸</text>
      </g>

      <!-- Oxford Street -->
      <g class="map-icon-wrap" style="animation-delay:1.8s" transform="translate(530,202)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(245,158,11,.9)" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🛍</text>
      </g>

      <!-- Shoreditch -->
      <g class="map-icon-wrap" style="animation-delay:2.4s" transform="translate(728,132)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(139,92,246,.9)" stroke="#8B5CF6" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🎨</text>
      </g>

    </g>

    <!-- ══ LABELS QUARTIERS ══ -->
    <g id="labels" font-family="Playfair Display, Georgia, serif">

      <text x="360" y="248" text-anchor="middle"
            fill="#fff" font-size="11" font-weight="700" letter-spacing="1" opacity=".9">
        Westminster
      </text>

      <text x="188" y="244" text-anchor="middle"
            fill="#fff" font-size="10" font-weight="700" letter-spacing=".5" opacity=".9">
        Notting Hill
      </text>

      <text x="392" y="142" text-anchor="middle"
            fill="#fff" font-size="11" font-weight="700" letter-spacing="1" opacity=".9">
        Camden
      </text>

      <text x="530" y="278" text-anchor="middle"
            fill="#fff" font-size="10" font-weight="700" letter-spacing=".5" opacity=".9">
        Oxford Street
      </text>

      <text x="728" y="210" text-anchor="middle"
            fill="#fff" font-size="11" font-weight="700" letter-spacing="1" opacity=".9">
        Shoreditch
      </text>

    </g>

    <!-- ══ BOUSSOLE ══ -->
    <g transform="translate(848, 468)">
      <circle cx="0" cy="0" r="22" fill="rgba(13,31,60,.8)" stroke="rgba(200,168,75,.4)" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(200,168,75,.2)" stroke-width="1"/>
      <!-- Flèche Nord rouge -->
      <polygon points="0,-14 -4,0 0,-2 4,0" fill="#CF142B"/>
      <!-- Flèche Sud -->
      <polygon points="0,14 -4,0 0,2 4,0" fill="rgba(200,168,75,.5)"/>
      <!-- Lettres -->
      <text x="0"   y="-17" text-anchor="middle" fill="#CF142B" font-size="7" font-weight="900">N</text>
      <text x="0"   y="24"  text-anchor="middle" fill="rgba(200,168,75,.6)" font-size="6">S</text>
      <text x="-20" y="3"   text-anchor="middle" fill="rgba(200,168,75,.6)" font-size="6">W</text>
      <text x="20"  y="3"   text-anchor="middle" fill="rgba(200,168,75,.6)" font-size="6">E</text>
    </g>

    <!-- Titre carte -->
    <g transform="translate(28,490)">
      <text fill="rgba(200,168,75,.8)" font-size="11" font-family="Playfair Display, serif"
            font-style="italic" letter-spacing="2">
        London, United Kingdom
      </text>
    </g>

    <!-- Échelle -->
    <g transform="translate(720,490)">
      <line x1="0" y1="0" x2="60" y2="0" stroke="rgba(200,168,75,.5)" stroke-width="1.5"/>
      <line x1="0" y1="-4" x2="0" y2="4" stroke="rgba(200,168,75,.5)" stroke-width="1.5"/>
      <line x1="60" y1="-4" x2="60" y2="4" stroke="rgba(200,168,75,.5)" stroke-width="1.5"/>
      <text x="30" y="-6" text-anchor="middle" fill="rgba(200,168,75,.6)" font-size="8">2 km</text>
    </g>
  `;

  mapInner.appendChild(svg);

  // ══ TOOLTIP ══
  const tooltip = section.querySelector('.map-tooltip');

  function showTooltip(q, event) {
    tooltip.innerHTML = `
      <div class="tooltip-header">
        <span class="tooltip-icon">${q.icon}</span>
        <span class="tooltip-name">${q.name}</span>
      </div>
      <div class="tooltip-tag">${q.tag}</div>
      <div class="tooltip-desc">${q.desc}</div>
      <div class="tooltip-cta">Explorer ce quartier →</div>
    `;
    tooltip.style.borderColor = q.color;
    tooltip.style.borderTopColor = q.color;

    const mapRect = section.querySelector('.map-frame').getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();

    let left = event.clientX - sectionRect.left - mapRect.left + 15;
    let top  = event.clientY - sectionRect.top  - mapRect.top  - 140;

    // Garde dans les limites
    left = Math.max(10, Math.min(left, mapRect.width - 240));
    top  = Math.max(10, top);

    tooltip.style.left = left + 'px';
    tooltip.style.top  = top  + 'px';
    tooltip.classList.add('visible');
  }

  function hideTooltip() {
    tooltip.classList.remove('visible');
  }

  // ══ EVENTS SUR LES ZONES ══
  const zones = svg.querySelectorAll('.quartier-zone');
  zones.forEach((zone) => {
    const idx = parseInt(zone.getAttribute('data-quartier'));
    const q   = quartiers[idx];

    zone.addEventListener('mouseenter', (e) => showTooltip(q, e));
    zone.addEventListener('mousemove',  (e) => showTooltip(q, e));
    zone.addEventListener('mouseleave', hideTooltip);

    zone.addEventListener('click', () => {
      hideTooltip();
      const quartiersSection = document.getElementById('quartiers');
      if (quartiersSection) {
        quartiersSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const portes = document.querySelectorAll('.porte');
          if (portes[q.porteIdx]) portes[q.porteIdx].click();
        }, 900);
      }
    });
  });

  // ══ ROTATION SOURIS ══
  const mapFrame = section.querySelector('.map-frame');

  mapFrame.addEventListener('mousemove', (e) => {
    const rect = mapFrame.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);

    gsap.to(svg, {
      rotateX: -dy * 4,
      rotateY:  dx * 4,
      duration: .8,
      ease: 'power2.out',
      transformPerspective: 1200
    });
  });

  mapFrame.addEventListener('mouseleave', () => {
    gsap.to(svg, {
      rotateX: 0,
      rotateY: 0,
      duration: 1,
      ease: 'power2.out'
    });
    hideTooltip();
  });

  // ══ LÉGENDE ══
  const legend = section.querySelector('.map-legend');
  quartiers.forEach((q, i) => {
    const item = document.createElement('div');
    item.className = 'map-legend-item';
    item.innerHTML = `
      <div class="map-legend-dot" style="background:${q.color}; box-shadow: 0 0 6px ${q.color};"></div>
      <span>${q.name}</span>
    `;
    item.addEventListener('click', () => {
      const zone = svg.querySelector(`#zone-${q.id}`);
      if (zone) {
        gsap.to(svg, {
          scale: 1.1, duration: .4, ease: 'power2.out',
          onComplete: () => {
            gsap.to(svg, { scale: 1, duration: .4, ease: 'power2.out' });
          }
        });
      }
    });
    legend.appendChild(item);
  });

  // ══ APPARITION AU SCROLL ══
  ScrollTrigger.create({
    trigger: '#carte3d',
    start: 'top 75%',
    once: true,
    onEnter: () => {
      gsap.from('.map-frame', {
        opacity: 0,
        y: 60,
        scale: .95,
        duration: 1,
        ease: 'power3.out'
      });
      gsap.from('#carte3d .section-header', {
        opacity: 0,
        y: 40,
        duration: .9,
        ease: 'power3.out'
      });
      gsap.from('.map-legend', {
        opacity: 0,
        y: 20,
        duration: .7,
        ease: 'power3.out',
        delay: .4
      });

      // Animation des zones — apparaissent une par une
      gsap.from('.quartier-zone .zone-fill', {
        opacity: 0,
        scale: .8,
        transformOrigin: 'center center',
        duration: .6,
        ease: 'back.out(1.4)',
        stagger: .15,
        delay: .3
      });

      // Icônes flottantes — rebond
      gsap.from('.map-icon-wrap', {
        opacity: 0,
        y: -20,
        scale: 0,
        duration: .5,
        ease: 'back.out(2)',
        stagger: .12,
        delay: .8
      });

      // Landmarks
      gsap.from('#landmarks g', {
        opacity: 0,
        y: 10,
        duration: .5,
        ease: 'power2.out',
        stagger: .1,
        delay: 1
      });
    }
  });

});