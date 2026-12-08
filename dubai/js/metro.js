/* ══════════════════════════════════════
   METRO.JS — Fenêtre Dubai Metro
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const stations = [
    {
      name: 'DXB Airport',
      label: 'Dubai International Airport',
      img: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&q=80',
      desc: 'Votre arrivée à Dubaï',
      color: '#8B5CF6'
    },
    {
      name: 'Downtown',
      label: 'Burj Khalifa / Dubai Mall',
      img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      desc: 'Burj Khalifa · Dubai Mall',
      color: '#C9A227'
    },
    {
      name: 'Marina',
      label: 'Dubai Marina',
      img: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=800&q=80',
      desc: 'Marina Walk · JBR Beach',
      color: '#0EA5B5'
    },
    {
      name: 'Al Fahidi',
      label: 'Al Fahidi',
      img: 'https://images.unsplash.com/photo-1583321500900-82807e458f3c?w=800&q=80',
      desc: 'Gold Souk · Vieille Ville',
      color: '#B45309'
    },
    {
      name: 'Mall of Emirates',
      label: 'Mall of the Emirates',
      img: 'https://images.unsplash.com/photo-1607353784535-c1b063e0db40?w=800&q=80',
      desc: 'Shopping · Ski Dubai',
      color: '#EC4899'
    },
    {
      name: 'DIFC',
      label: 'Financial Centre',
      img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
      desc: 'Finance · Business Bay',
      color: '#6366F1'
    },
    {
      name: 'Creek',
      label: 'Dubai Creek',
      img: 'https://images.unsplash.com/photo-1559717865-a99cac1c95d8?w=800&q=80',
      desc: 'Abra · Dubai Creek',
      color: '#3B82F6'
    }
  ];

  let currentIdx = 0;
  let isMoving   = true;
  let moveTimer  = null;
  let stationTimer = null;

  const section     = document.getElementById('metro');
  if (!section) return;

  const stationImg  = section.querySelector('.metro-station-img');
  const stationTrack = section.querySelector('.metro-stations-track');
  const nextLabel   = section.querySelector('.metro-next span');
  const speedEl     = section.querySelector('.metro-speed');
  const metroWalls  = section.querySelectorAll('.metro-wall');
  const metroCables = section.querySelectorAll('.metro-cable');
  const metroLights = section.querySelectorAll('.metro-light');

  // ── Construit les stations ──
  // Double la liste pour le scroll infini
  const allStations = [...stations, ...stations];
  allStations.forEach((s, i) => {
    const item = document.createElement('div');
    item.className = `metro-station-item${i === 0 ? ' current' : ''}`;
    item.innerHTML = `
      <div class="metro-station-dot"></div>
      <span class="metro-station-name">${s.label}</span>
      ${i < allStations.length - 1 ? '<div class="metro-station-line"></div>' : ''}
    `;
    item.addEventListener('click', () => goToStation(i % stations.length));
    stationTrack.appendChild(item);
  });

  // ── Affiche une station ──
  function goToStation(idx) {
    currentIdx = idx;
    const s = stations[idx];

    // Effet tunnel → station
    startMoving();
    setTimeout(() => {
      stopAtStation(s);
    }, 2000);
  }

  function stopAtStation(s) {
    isMoving = false;

    // Ralentit les animations
    gsap.to(metroWalls, { animationDuration: '2s', duration: .5 });
    gsap.to(metroCables, { animationDuration: '4s', duration: .5 });

    // Affiche l'image de la station
    stationImg.style.backgroundImage = `url('${s.img}')`;
    stationImg.classList.add('visible');

    // Met à jour la prochaine station
    const nextIdx = (currentIdx + 1) % stations.length;
    nextLabel.textContent = stations[nextIdx].label;

    // Highlight station dans le ticker
    document.querySelectorAll('.metro-station-item').forEach((item, i) => {
      item.classList.toggle('current', i % stations.length === currentIdx);
    });

    // Auto repart après 4 secondes
    clearTimeout(stationTimer);
    stationTimer = setTimeout(() => {
      departStation();
    }, 4000);
  }

  function departStation() {
    stationImg.classList.remove('visible');
    setTimeout(() => startMoving(), 500);
  }

  function startMoving() {
    isMoving = true;
    stationImg.classList.remove('visible');

    // Remet les animations à vitesse normale
    gsap.to(metroWalls, { animationDuration: '.4s', duration: .3 });
    gsap.to(metroCables, { animationDuration: '1s', duration: .3 });

    speedEl.textContent = '~ 42 km/h';

    // Passe à la station suivante automatiquement
    clearTimeout(moveTimer);
    moveTimer = setTimeout(() => {
      currentIdx = (currentIdx + 1) % stations.length;
      stopAtStation(stations[currentIdx]);
    }, 3000);
  }

  // ── Bouton arrêt ──
  const stopBtn = section.querySelector('.metro-stop-btn');
  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      clearTimeout(moveTimer);
      clearTimeout(stationTimer);
      stopAtStation(stations[currentIdx]);
    });
  }

  // ── Contrôles ──
  const prevBtn = section.querySelector('.metro-prev');
  const nextBtn = section.querySelector('.metro-next-btn');
  const playBtn = section.querySelector('.metro-play');

  if (prevBtn) prevBtn.addEventListener('click', () => {
    clearTimeout(moveTimer); clearTimeout(stationTimer);
    currentIdx = (currentIdx - 1 + stations.length) % stations.length;
    goToStation(currentIdx);
  });

  if (nextBtn) nextBtn.addEventListener('click', () => {
    clearTimeout(moveTimer); clearTimeout(stationTimer);
    currentIdx = (currentIdx + 1) % stations.length;
    goToStation(currentIdx);
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (isMoving) {
        clearTimeout(moveTimer);
        isMoving = false;
        playBtn.textContent = '▶';
        playBtn.classList.remove('active');
        gsap.to(metroWalls, { animationPlayState: 'paused' });
        gsap.to(metroCables, { animationPlayState: 'paused' });
      } else {
        playBtn.textContent = '⏸';
        playBtn.classList.add('active');
        gsap.to(metroWalls, { animationPlayState: 'running' });
        gsap.to(metroCables, { animationPlayState: 'running' });
        startMoving();
      }
    });
  }

  // ── Lumières aléatoires ──
  function randomLight() {
    const lights = section.querySelectorAll('.metro-light');
    lights.forEach(l => {
      l.style.animationDelay = Math.random() * 3 + 's';
      l.style.animationDuration = (Math.random() * 2 + 2) + 's';
    });
    setTimeout(randomLight, 5000);
  }
  randomLight();

  // ── Apparition au scroll ──
  ScrollTrigger.create({
    trigger: '#metro',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.from('.metro-window-wrap', {
        opacity: 0, y: 60, scale: .96,
        duration: 1, ease: 'power3.out'
      });
      gsap.from('#metro .section-header', {
        opacity: 0, y: 40, duration: .9, ease: 'power3.out'
      });

      // Démarre le métro
      setTimeout(() => startMoving(), 500);
    }
  });

  // Init
  nextLabel.textContent = stations[1].label;
  speedEl.textContent   = '~ 42 km/h';

});