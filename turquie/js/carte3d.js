/* ══════════════════════════════════════
   CARTE3D.JS — Carte Istanbul Premium SVG
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const section = document.getElementById('carte3d');
  if (!section) return;

  // ══ DONNÉES QUARTIERS ══
  const quartiers = [
    { id:'sultanahmet', name:'Sultanahmet',        tag:'Historique & UNESCO',  icon:'🕌', desc:'Hagia Sophia, Mosquée Bleue.', color:'#E30A17', colorFill:'rgba(227,10,23,.35)',   colorStroke:'#E30A17', porteIdx:0 },
    { id:'beyoglu',     name:'Beyoğlu & Taksim',   tag:'Cosmopolite & Moderne',icon:'🗼', desc:'Galata Tower, Istiklal.',      color:'#C9A227', colorFill:'rgba(201,162,39,.35)',  colorStroke:'#C9A227', porteIdx:1 },
    { id:'karakoy',     name:'Karaköy & Eminönü',  tag:'Bosphore & Ferries',   icon:'⛵', desc:'Grand Bazar aux épices.',      color:'#0C6E8C', colorFill:'rgba(12,110,140,.35)',  colorStroke:'#0C6E8C', porteIdx:2 },
    { id:'grandbazar',  name:'Grand Bazar & Laleli',tag:'Shopping & Artisanat', icon:'🏺', desc:'4000 boutiques, tapis.',       color:'#8B0000', colorFill:'rgba(139,0,0,.35)',     colorStroke:'#8B0000', porteIdx:3 },
    { id:"kadikoy",     name:"Kadıköy & Üsküdar",  tag:"Côté Asiatique",       icon:"🌉", desc:"Vue sur l'Europe, ferries.",  color:'#2E7D32', colorFill:'rgba(46,125,50,.35)',   colorStroke:'#2E7D32', porteIdx:4 }
  ];

  // ══ CRÉATION SVG ══
  const mapInner = section.querySelector('.map-inner');

  // SVG principal — carte Dubaï stylisée
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.id = 'istanbul-map-svg';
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
      <stop offset="0%"   stop-color="rgba(12,74,69,.3)"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
    <ellipse cx="450" cy="300" rx="400" ry="250" fill="url(#centerGlow)" opacity=".6"/>

    <!-- ══ ROUTES PRINCIPALES ══ -->
    <g id="roads" opacity=".5">
      <!-- Route principale horizontale (Grand Bazar) -->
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

    <!-- ══ LE BOSPHORE ══ -->
    <g id="thames">
      <!-- Berge sud ombre -->
      <path d="M 60 360 Q 150 375 250 370 Q 350 365 450 375 Q 550 385 650 380 Q 730 375 840 385"
            fill="none" stroke="rgba(10,40,80,.8)" stroke-width="32" stroke-linecap="round"/>
      <!-- Corps de la Dubai Creek -->
      <path d="M 60 360 Q 150 372 250 367 Q 350 362 450 372 Q 550 382 650 377 Q 730 372 840 382"
            fill="none" stroke="url(#riverGrad)" stroke-width="26" stroke-linecap="round"/>
      <!-- Reflet lumière -->
      <path d="M 80 358 Q 200 368 320 363 Q 440 358 560 368 Q 660 376 760 372"
            fill="none" stroke="rgba(100,220,210,.2)" stroke-width="3" stroke-linecap="round"
            stroke-dasharray="30 20"/>
      <!-- Label Creek -->
      <text x="440" y="368" text-anchor="middle" fill="rgba(100,220,210,.7)"
            font-size="10" font-family="Georgia, serif" font-style="italic" letter-spacing="3">
        BOSPHORE
      </text>
    </g>

    <!-- ══ ZONES QUARTIERS ══ -->

    <!-- DOWNTOWN DUBAI — Centre, autour de la Creek -->
    <g class="quartier-zone" data-quartier="0" id="zone-downtown">
      <path class="zone-fill"
            d="M 280 150 Q 360 130 420 145 Q 450 155 460 180 Q 470 210 455 240 Q 440 265 410 275 Q 380 282 350 278 Q 310 272 285 255 Q 260 238 255 215 Q 248 188 260 170 Z"
            fill="rgba(201,162,39,.3)" stroke="#C9A227" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
      <!-- Hachures légères -->
      <path d="M 290 160 L 450 160 M 285 175 L 460 175 M 280 190 L 462 190"
            stroke="#C9A227" stroke-width=".5" stroke-opacity=".15" clip-path="url(#zone-w-clip)"/>
    </g>

    <!-- DUBAI MARINA & JBR — Ouest, en front de mer -->
    <g class="quartier-zone" data-quartier="1" id="zone-marina">
      <path class="zone-fill"
            d="M 100 160 Q 165 140 230 150 Q 265 158 278 178 Q 290 200 283 228 Q 275 252 252 265 Q 225 276 195 272 Q 155 266 125 248 Q 98 230 92 205 Q 85 178 100 160 Z"
            fill="rgba(14,165,181,.28)" stroke="#0EA5B5" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- AL FAHIDI & DEIRA — Nord, vieille ville -->
    <g class="quartier-zone" data-quartier="2" id="zone-alfahidi">
      <path class="zone-fill"
            d="M 310 60 Q 380 42 445 55 Q 475 65 482 90 Q 488 115 472 135 Q 456 154 428 160 Q 396 165 365 158 Q 330 150 312 130 Q 295 112 298 88 Z"
            fill="rgba(180,83,9,.28)" stroke="#B45309" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- CITY WALK & MOE — Centre, zone commerciale -->
    <g class="quartier-zone" data-quartier="3" id="zone-citywalk">
      <path class="zone-fill"
            d="M 440 195 Q 510 178 575 188 Q 610 196 622 218 Q 632 240 620 262 Q 607 282 578 290 Q 545 298 510 292 Q 470 284 448 265 Q 428 246 430 222 Z"
            fill="rgba(236,72,153,.28)" stroke="#EC4899" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- Kadıköy & BUSINESS BAY — Est, financier -->
    <g class="quartier-zone" data-quartier="4" id="zone-difc">
      <path class="zone-fill"
            d="M 640 120 Q 720 100 780 115 Q 815 125 825 152 Q 833 178 818 202 Q 800 224 768 232 Q 730 240 695 230 Q 655 218 638 195 Q 622 172 628 148 Z"
            fill="rgba(99,102,241,.28)" stroke="#6366F1" stroke-width="1.5" stroke-opacity=".8" class="zone-border"/>
    </g>

    <!-- ══ BÂTIMENTS ICONIQUES ══ -->
    <g id="landmarks" filter="url(#shadow)">

      <!-- Hagia Sophia — dôme central + minarets -->
      <g transform="translate(330, 245)" opacity=".9">
        <rect x="-18" y="-12" width="36" height="14" fill="#c8c0a8" rx="1"/>
        <ellipse cx="0" cy="-18" rx="14" ry="12" fill="#ddd8c4"/>
        <rect x="-1.5" y="-38" width="3" height="18" fill="#a09070"/>
        <rect x="-28" y="-30" width="3" height="26" fill="#b8b0a0" rx="1"/>
        <rect x="25" y="-30" width="3" height="26" fill="#b8b0a0" rx="1"/>
        <polygon points="-28,-30 -26.5,-35 -25,-30" fill="#C9A227"/>
        <polygon points="25,-30 26.5,-35 28,-30" fill="#C9A227"/>
      </g>

      <!-- Tour de Galata -->
      <g transform="translate(580, 350)" opacity=".85">
        <rect x="-7" y="-55" width="14" height="55" fill="#c8c0a8" rx="2"/>
        <ellipse cx="0" cy="-58" rx="9" ry="7" fill="#a09070"/>
        <polygon points="0,-72 -3,-60 3,-60" fill="#C9A227"/>
        <rect x="-9" y="-5" width="18" height="6" fill="#b8b090" rx="1"/>
      </g>

      <!-- Mosquée Bleue — dôme + 6 minarets -->
      <g transform="translate(420, 345)" opacity=".8">
        <rect x="-14" y="-10" width="28" height="12" fill="#b8c8d8" rx="1"/>
        <ellipse cx="0" cy="-16" rx="12" ry="9" fill="#c8d8e8"/>
        <rect x="-1.5" y="-30" width="3" height="16" fill="#8090a0" rx="1"/>
        <rect x="-18" y="-22" width="2.5" height="18" fill="#8090a0" rx="1"/>
        <rect x="15.5" y="-22" width="2.5" height="18" fill="#8090a0" rx="1"/>
        <rect x="-11" y="-26" width="2.5" height="22" fill="#8090a0" rx="1"/>
        <rect x="8.5" y="-26" width="2.5" height="22" fill="#8090a0" rx="1"/>
      </g>

      <!-- Palais Topkapi — muraille + dôme -->
      <g transform="translate(500, 325)" opacity=".75">
        <rect x="-18" y="-16" width="36" height="16" fill="#c8b890" rx="1"/>
        <rect x="-16" y="-24" width="6" height="10" fill="#b8a880" rx="1"/>
        <rect x="10" y="-24" width="6" height="10" fill="#b8a880" rx="1"/>
        <ellipse cx="0" cy="-22" rx="7" ry="6" fill="#d8c8a0"/>
        <rect x="-1" y="-30" width="2" height="10" fill="#C9A227"/>
        <circle cx="0" cy="-31" r="1.5" fill="#C9A227"/>
      </g>

      <!-- Pont de Galata -->
      <g transform="translate(310, 300)" opacity=".7">
        <rect x="-24" y="-4" width="48" height="5" fill="#8090a0" rx="1"/>
        <rect x="-24" y="-18" width="5" height="15" fill="#9090a0" rx="1"/>
        <rect x="19" y="-18" width="5" height="15" fill="#9090a0" rx="1"/>
        <path d="M -19 -18 Q 0 -26 19 -18" fill="none" stroke="#C9A227" stroke-width="1.5" opacity=".7"/>
      </g>

    </g>

    <!-- ══ POINTS PULSE SUR CHAQUE QUARTIER ══ -->
    <g id="pulse-points">
      <!-- Sultanahmet -->
      <circle cx="360" cy="212" r="4" fill="#3B82F6" class="map-pulse" style="animation-delay:0s"/>
      <circle cx="360" cy="212" r="10" fill="none" stroke="#3B82F6" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite;"/>

      <!-- Beyoğlu -->
      <circle cx="188" cy="208" r="4" fill="#EC4899" class="map-pulse" style="animation-delay:.5s"/>
      <circle cx="188" cy="208" r="10" fill="none" stroke="#EC4899" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite .5s;"/>

      <!-- Karaköy -->
      <circle cx="392" cy="105" r="4" fill="#10B981" class="map-pulse" style="animation-delay:1s"/>
      <circle cx="392" cy="105" r="10" fill="none" stroke="#10B981" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite 1s;"/>

      <!-- Grand Bazar & MOE -->
      <circle cx="530" cy="238" r="4" fill="#EC4899" class="map-pulse" style="animation-delay:1.5s"/>
      <circle cx="530" cy="238" r="10" fill="none" stroke="#EC4899" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite 1.5s;"/>

      <!-- Kadıköy & Business Bay -->
      <circle cx="728" cy="168" r="4" fill="#6366F1" class="map-pulse" style="animation-delay:2s"/>
      <circle cx="728" cy="168" r="10" fill="none" stroke="#6366F1" stroke-width="1" opacity=".4"
              style="animation: mapPulse 2s ease-in-out infinite 2s;"/>
    </g>

    <!-- ══ ICÔNES FLOTTANTES ══ -->
    <g id="floating-icons">

      <!-- Sultanahmet -->
      <g class="map-icon-wrap" style="animation-delay:0s" transform="translate(360,175)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(201,162,39,.9)" stroke="#C9A227" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🏙</text>
      </g>

      <!-- Beyoğlu & JBR -->
      <g class="map-icon-wrap" style="animation-delay:.6s" transform="translate(188,172)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(14,165,181,.9)" stroke="#0EA5B5" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🌊</text>
      </g>

      <!-- Karaköy -->
      <g class="map-icon-wrap" style="animation-delay:1.2s" transform="translate(392,70)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(180,83,9,.9)" stroke="#B45309" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">✨</text>
      </g>

      <!-- Grand Bazar & MOE -->
      <g class="map-icon-wrap" style="animation-delay:1.8s" transform="translate(530,202)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(236,72,153,.9)" stroke="#EC4899" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🛍</text>
      </g>

      <!-- Kadıköy & Business Bay -->
      <g class="map-icon-wrap" style="animation-delay:2.4s" transform="translate(728,132)">
        <rect x="-22" y="-18" width="44" height="24" rx="12"
              fill="rgba(99,102,241,.9)" stroke="#6366F1" stroke-width="1.5"/>
        <text x="0" y="5" text-anchor="middle" font-size="14">🏢</text>
      </g>

    </g>

    <!-- ══ LABELS QUARTIERS ══ -->
    <g id="labels" font-family="Playfair Display, Georgia, serif">

      <text x="360" y="248" text-anchor="middle"
            fill="#fff" font-size="10" font-weight="700" letter-spacing=".3" opacity=".9">
        Sultanahmet
      </text>

      <text x="188" y="244" text-anchor="middle"
            fill="#fff" font-size="9" font-weight="700" letter-spacing=".2" opacity=".9">
        Beyoğlu
      </text>

      <text x="392" y="142" text-anchor="middle"
            fill="#fff" font-size="10" font-weight="700" letter-spacing=".3" opacity=".9">
        Karaköy
      </text>

      <text x="530" y="278" text-anchor="middle"
            fill="#fff" font-size="9" font-weight="700" letter-spacing=".2" opacity=".9">
        Grand Bazar
      </text>

      <text x="728" y="210" text-anchor="middle"
            fill="#fff" font-size="9" font-weight="700" letter-spacing=".2" opacity=".9">
        Kadıköy
      </text>

    </g>

    <!-- ══ BOUSSOLE ══ -->
    <g transform="translate(848, 468)">
      <circle cx="0" cy="0" r="22" fill="rgba(13,31,60,.8)" stroke="rgba(200,168,75,.4)" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="16" fill="none" stroke="rgba(200,168,75,.2)" stroke-width="1"/>
      <!-- Flèche Nord rouge -->
      <polygon points="0,-14 -4,0 0,-2 4,0" fill="#C9A227"/>
      <!-- Flèche Sud -->
      <polygon points="0,14 -4,0 0,2 4,0" fill="rgba(200,168,75,.5)"/>
      <!-- Lettres -->
      <text x="0"   y="-17" text-anchor="middle" fill="#C9A227" font-size="7" font-weight="900">N</text>
      <text x="0"   y="24"  text-anchor="middle" fill="rgba(200,168,75,.6)" font-size="6">S</text>
      <text x="-20" y="3"   text-anchor="middle" fill="rgba(200,168,75,.6)" font-size="6">W</text>
      <text x="20"  y="3"   text-anchor="middle" fill="rgba(200,168,75,.6)" font-size="6">E</text>
    </g>

    <!-- Titre carte -->
    <g transform="translate(28,490)">
      <text fill="rgba(200,168,75,.8)" font-size="11" font-family="Playfair Display, serif"
            font-style="italic" letter-spacing="2">
        Istanbul, Türkiye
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