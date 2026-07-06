document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // ══ DONNÉES ══
  const temoignages = [
    {
      name: 'Amal Berrada',
      origin: 'Casablanca · 4 semaines',
      duration: '4 semaines',
      city: 'Sultanahmet, Istanbul',
      bg: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
      quote: 'Quatre semaines entre Hagia Sophia et le Grand Bazar. Mon anglais a explosé et j\'ai découvert une culture qui m\'a totalement fascinée. Istanbul est magique.',
      stars: 5,
      stamp: '🕌',
      stampLabel: 'Istanbul'
    },
    {
      name: 'Zakaria El Fassi',
      origin: 'Rabat · 8 semaines',
      duration: '8 semaines',
      city: 'Beyoğlu, Istanbul',
      bg: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
      quote: 'Deux mois à Istanbul. J\'ai passé mon Cambridge B2 avec mention et traversé le Bosphore à la nage lors d\'un événement sportif. Une vie en deux mois.',
      stars: 5,
      stamp: '🎓',
      stampLabel: 'Cambridge'
    },
    {
      name: 'Hind Cherkaoui',
      origin: 'Marrakech · 2 semaines',
      duration: '2 semaines',
      city: 'Karaköy, Istanbul',
      bg: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      quote: 'Même en 2 semaines, j\'ai eu l\'impression de vivre une vie entière. Les ferries, les marchés, la nourriture... Je repars l\'été prochain pour 6 semaines !',
      stars: 5,
      stamp: '⛵',
      stampLabel: 'Bosphore'
    },
    {
      name: 'Yassine Tahiri',
      origin: 'Fès · 12 semaines',
      duration: '12 semaines',
      city: 'Taksim, Istanbul',
      bg: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      quote: 'Trois mois pour préparer mon IELTS. J\'ai obtenu 7.5. Et j\'ai appris à faire du baklava. Istanbul enseigne tout — l\'anglais et la vie.',
      stars: 5,
      stamp: '💎',
      stampLabel: 'IELTS'
    },
    {
      name: 'Sanaa Oulhaj',
      origin: 'Agadir · 6 semaines',
      duration: '6 semaines',
      city: 'Kadıköy, Istanbul',
      bg: 'https://images.unsplash.com/photo-1572116127367-1faea2b56f9e?w=800&q=80',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      quote: 'Kadıköy, Üsküdar, Sultanahmet... Six semaines à explorer les deux continents. Mon niveau est passé de A2 à B2. Cloud Service Agency a transformé ma vie.',
      stars: 5,
      stamp: '🌉',
      stampLabel: 'Kadıköy'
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
            <div class="pc-back-date">Istanbul · ${t.duration}</div>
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