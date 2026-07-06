document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // ══ NAVIGATION GLOBALE DOTS ══
  const sections = ['hero','quartiers','programme','temoignages','pratique','cta'];
  const labels   = ['Accueil','Quartiers','Programme','Témoignages','Pratique','Réserver'];
  const navEl    = document.querySelector('.global-nav');

  sections.forEach((id, i) => {
    const dot = document.createElement('div');
    dot.className = 'global-dot';
    dot.dataset.label = labels[i];
    dot.addEventListener('click', () => {
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    });
    navEl.appendChild(dot);
  });

  function updateDots() {
    const scrollY = window.scrollY + window.innerHeight / 2;
    sections.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.offsetTop;
      const bot = top + el.offsetHeight;
      const dot = navEl.children[i];
      dot.classList.toggle('active', scrollY >= top && scrollY < bot);
    });
  }
  window.addEventListener('scroll', updateDots);
  updateDots();

  // ══ PASSEPORT FLOTTANT ══
  gsap.from('.passport-scene', {
    opacity: 0, y: 50, rotateX: 20,
    duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '#cta', start: 'top 75%' }
  });

  // ══ FORMULAIRE 3 ÉTAPES ══
  let currentStep = 1;
  const totalSteps = 3;

  function goToStep(step) {
    currentStep = step;

    // Panels
    document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById(`step-${step}`);
    if (panel) panel.classList.add('active');

    // Progress dots
    document.querySelectorAll('.form-step-dot').forEach((dot, i) => {
      dot.classList.remove('active', 'done');
      if (i + 1 < step) dot.classList.add('done');
      if (i + 1 === step) dot.classList.add('active');
    });

    // Progress lines
    document.querySelectorAll('.form-step-line').forEach((line, i) => {
      line.classList.toggle('active', i < step - 1);
    });
  }

  // Boutons suivant
  document.querySelectorAll('.form-btn-next').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = parseInt(btn.dataset.next);
      if (next > totalSteps) {
        submitForm();
      } else {
        goToStep(next);
      }
    });
  });

  // Boutons retour
  document.querySelectorAll('.form-btn-back').forEach(btn => {
    btn.addEventListener('click', () => {
      goToStep(parseInt(btn.dataset.back));
    });
  });

  // Options durée
  document.querySelectorAll('.duration-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.duration-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  // ══ SOUMISSION ══
  function submitForm() {
    const prenom = document.getElementById('f-prenom')?.value || 'Voyageur';
    const duree  = document.querySelector('.duration-opt.selected')?.dataset.weeks || '4 semaines';
    const type   = document.getElementById('f-type')?.value || 'Anglais Général';
    const heb    = document.getElementById('f-heb')?.value || 'Résidence';
    const email  = document.getElementById('f-email')?.value || '';
    const tel    = document.getElementById('f-tel')?.value || '';

    // Message WhatsApp
    const msg = encodeURIComponent(
      `Bonjour Cloud Service Agency !\n\n` +
      `Je souhaite réserver un séjour linguistique à Londres.\n\n` +
      `👤 Prénom : ${prenom}\n` +
      `📚 Type de cours : ${type}\n` +
      `⏱ Durée souhaitée : ${duree}\n` +
      `🏠 Hébergement : ${heb}\n` +
      `📧 Email : ${email}\n\n` +
      `Pouvez-vous me contacter pour finaliser ma réservation ? Merci !`
    );

    // Afficher succès
    document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
    document.querySelector('.form-progress').style.display = 'none';
    const success = document.querySelector('.form-success');
    success.classList.add('active');

    // Mettre à jour lien WhatsApp
    success.querySelector('.success-whatsapp').href =
      `https://wa.me/212669621713?text=${msg}`;

    // Animation tampon
    setTimeout(() => {
      const stamp = success.querySelector('.success-stamp');
      stamp.style.animation = 'stampIn .6s cubic-bezier(.34,1.56,.64,1) forwards';
    }, 100);
  }

  // Init step 1
  goToStep(1);

  // ══ GSAP SECTION ══
  gsap.from('#cta .section-header', {
    opacity: 0, y: 40, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '#cta', start: 'top 80%' }
  });

  gsap.from('.cta-form-section', {
    opacity: 0, y: 40, duration: .8, ease: 'power3.out', delay: .2,
    scrollTrigger: { trigger: '#cta', start: 'top 70%' }
  });

});