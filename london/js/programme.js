/* ══════════════════════════════════════
   PROGRAMME.JS — Onglets + Contenu
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // ══ ONGLETS ══
  const tabs   = document.querySelectorAll('.prog-tab');
  const panels = document.querySelectorAll('.prog-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panelId = tab.getAttribute('data-panel');
      document.getElementById(panelId)?.classList.add('active');
    });
  });

  // ══ DURÉE OPTIONS ══
  document.querySelectorAll('.duration-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.duration-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  // ══ ANIMATIONS ══
  ScrollTrigger.create({
    trigger: '#programme',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.from('#programme .section-header', {
        opacity: 0, y: 40, duration: .9, ease: 'power3.out'
      });
      gsap.from('.prog-tabs', {
        opacity: 0, y: 20, duration: .7, ease: 'power3.out', delay: .2
      });
      gsap.from('.cours-card', {
        opacity: 0, y: 30, scale: .95,
        duration: .6, ease: 'power3.out',
        stagger: .1, delay: .4
      });
    }
  });

  // ══ BARRES DE NIVEAU ══
  ScrollTrigger.create({
    trigger: '.cours-grid',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      document.querySelectorAll('.level-fill').forEach(fill => {
        const level = fill.style.getPropertyValue('--level') || '0%';
        fill.style.width = '0%';
        setTimeout(() => {
          fill.style.transition = 'width 1s ease';
          fill.style.width = level;
        }, 100);
      });
    }
  });

});