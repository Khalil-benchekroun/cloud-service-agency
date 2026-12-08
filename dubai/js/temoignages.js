document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // ══ DONNÉES ══
  const temoignages = [
    {
      name: 'Yasmine El Idrissi',
      origin: 'Casablanca · 4 semaines',
      duration: '4 semaines',
      city: 'Downtown Dubai, UAE',
      bg: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
      quote: 'Je suis arrivée à Dubaï avec un niveau B1 hésitant. Quatre semaines plus tard, je négociais en anglais avec des clients internationaux. Cloud Service Agency a changé ma carrière.',
      stars: 5,
      stamp: '🏙',
      stampLabel: 'Dubai'
    },
    {
      name: 'Mehdi Benali',
      origin: 'Rabat · 8 semaines',
      duration: '8 semaines',
      city: 'DIFC, Dubai',
      bg: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
      quote: 'Huit semaines à Downtown, Marina, DIFC... Chaque quartier était une salle de classe vivante. J\'ai décroché mon IELTS 7.5 et une offre d\'emploi à Dubaï.',
      stars: 5,
      stamp: '🎓',
      stampLabel: 'IELTS'
    },
    {
      name: 'Salma Tazi',
      origin: 'Marrakech · 2 semaines',
      duration: '2 semaines',
      city: 'Dubai Marina, UAE',
      bg: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      quote: 'Même en 2 semaines, j\'ai vécu une expérience inoubliable. La résidence, les cours le matin, Dubai Marina l\'après-midi... Je repars l\'été prochain pour 4 semaines !',
      stars: 5,
      stamp: '🌊',
      stampLabel: 'Marina'
    },
    {
      name: 'Karim Mansouri',
      origin: 'Fès · 12 semaines',
      duration: '12 semaines',
      city: 'Business Bay, Dubai',
      bg: 'https://images.unsplash.com/photo-1559717865-a99cac1c95d8?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      quote: 'Trois mois à Dubaï pour préparer mon Cambridge C1. Résultat : C1 obtenu avec mention, et une passion pour cette ville que je n\'imaginais pas. Merci Cloud Service Agency.',
      stars: 5,
      stamp: '💎',
      stampLabel: 'Cambridge'
    },
    {
      name: 'Nadia Chaoui',
      origin: 'Agadir · 6 semaines',
      duration: '6 semaines',
      city: 'Al Fahidi, Dubai',
      bg: 'https://images.unsplash.com/photo-1583321500900-82807e458f3c?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      quote: 'Le Gold Souk, les abras sur la Creek, le Dubai Museum... Six semaines qui ont transformé mon anglais professionnel. Je travaille maintenant pour une multinationale depuis Agadir.',
      stars: 5,
      stamp: '✨',
      stampLabel: 'Al Fahidi'
    }
  ];

  // ══ CONSTRUCTION HTML ══
  const track = document.querySelector('.temo-track');
  const dotsContainer = document.querySelector('.temo-dots');

  temoignages.forEach((t, i) => {
    // Carte postale
    const wrap = document.createElement('div');
    wrap.className = 'postcard-wrap';
    wrap.innerHTML = `
      <div class="postcard" id="pc-${i}">
        <!-- Recto -->
        <div class="postcard-front" style="background-image:url('${t.bg}')">
          <div class="postcard-front-overlay"></div>
          <div class="pc-duration">${t.duration}</div>
          <div class="pc-flip-hint">↩ Retourner</div>
          <div class="postcard-front-content">
            <div class="postcard-avatar" style="background-image:url('${t.avatar}')"></div>
            <h3>${t.name}</h3>
            <div class="pc-origin">${t.origin}</div>
            <div class="pc-stars">
              ${Array.from({length: t.stars}, (_, si) =>
                `<span class="pc-star" data-idx="${si}">★</span>`
              ).join('')}
            </div>
          </div>
        </div>
        <!-- Verso -->
        <div class="postcard-back">
          <div class="pc-back-header">
            <div>
              <div class="pc-back-title">${t.name}</div>
              <div class="pc-back-city">${t.city}</div>
            </div>
            <div class="pc-stamp">
              <span class="pc-stamp-icon">${t.stamp}</span>
              ${t.stampLabel}
            </div>
          </div>
          <div class="pc-divider"></div>
          <div class="pc-back-text">"${t.quote}"</div>
          <div class="pc-back-footer">
            <div class="pc-back-sig">${t.name.split(' ')[0]}</div>
            <div class="pc-back-date">Dubaï · ${t.duration}</div>
          </div>
        </div>
      </div>
    `;
    track.appendChild(wrap);

    // Clic flip
    wrap.addEventListener('click', () => {
      document.getElementById(`pc-${i}`).classList.toggle('flipped');
    });

    // Dot
    const dot = document.createElement('div');
    dot.className = `temo-dot${i === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  // ══ CAROUSEL ══
  let current = 0;

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, temoignages.length - 1));
    const offset = current * (340 + 32);
    track.style.transform = `translateX(-${offset}px)`;
    document.querySelectorAll('.temo-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
    // Allume les étoiles
    setTimeout(() => lightStars(current), 100);
  }

  function lightStars(idx) {
    const cards = document.querySelectorAll('.postcard-wrap');
    const stars = cards[idx]?.querySelectorAll('.pc-star');
    stars?.forEach((star, si) => {
      setTimeout(() => star.classList.add('lit'), si * 180);
    });
  }

  document.querySelector('.temo-prev').addEventListener('click', () => goTo(current - 1));
  document.querySelector('.temo-next').addEventListener('click', () => goTo(current + 1));

  // Auto-play
  let autoplay = setInterval(() => goTo((current + 1) % temoignages.length), 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoplay));
  track.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => goTo((current + 1) % temoignages.length), 5000);
  });

  // ══ COMPTEURS ══
  function countUp(el, target, suffix = '') {
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start) + suffix;
      }
    }, 16);
  }

  ScrollTrigger.create({
    trigger: '#temoignages',
    start: 'top 70%',
    once: true,
    onEnter: () => {
      // Compteurs
      document.querySelectorAll('.temo-stat').forEach((stat, i) => {
        gsap.to(stat, { opacity: 1, y: 0, duration: .7, delay: i * .15, ease: 'power3.out' });
      });
      countUp(document.getElementById('count-etudiants'), 127, '+');
      countUp(document.getElementById('count-satisfaction'), 98, '%');
      countUp(document.getElementById('count-note'), 4, '.9/5');

      // Premières étoiles
      setTimeout(() => lightStars(0), 600);
    }
  });

  // ══ GSAP ══
  gsap.from('#temoignages .section-header', {
    opacity: 0, y: 40, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '#temoignages', start: 'top 80%' }
  });

  // Init
  goTo(0);
});