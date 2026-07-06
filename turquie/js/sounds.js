/* ══════════════════════════════════════
   SOUNDS.JS — Ambiance Istanbul
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Création des sons ──
  const sounds = {
    ambiance: new Audio('assets/images/sounds/Desert-wind.wav'),
    adhan: new Audio('assets/images/sounds/Oud.wav')
  };

  // Ambiance — loop continu (vent du désert / souk)
  sounds.ambiance.loop   = true;
  sounds.ambiance.volume = 0;

  // Touche musicale — joue une fois puis loop
  sounds.adhan.loop   = false;
  sounds.adhan.volume = 0;

  // ── Bouton son ──
  const btn = document.getElementById('sound-toggle');
  let soundOn = false;
  let rainStarted = false;

  function fadeIn(audio, targetVol, duration = 2000) {
    audio.volume = 0;
    audio.play().catch(() => {});
    const steps    = 40;
    const interval = duration / steps;
    const increment = targetVol / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetVol) {
        audio.volume = targetVol;
        clearInterval(timer);
      } else {
        audio.volume = current;
      }
    }, interval);
  }

  function fadeOut(audio, duration = 1500) {
    const startVol   = audio.volume;
    const steps      = 30;
    const interval   = duration / steps;
    const decrement  = startVol / steps;
    let current      = startVol;
    const timer = setInterval(() => {
      current -= decrement;
      if (current <= 0) {
        audio.volume = 0;
        audio.pause();
        clearInterval(timer);
      } else {
        audio.volume = current;
      }
    }, interval);
  }

  function enableSounds() {
    soundOn = true;
    btn.classList.add('active');
    btn.querySelector('.sound-icon').textContent = '🔊';
    btn.querySelector('.sound-label').textContent = 'Sons ON';

    // Ambiance fade in
    fadeIn(sounds.ambiance, 0.25, 2000);

    // Touche musicale après 1 seconde
    setTimeout(() => {
      fadeIn(sounds.adhan, 0.5, 500);
      sounds.adhan.onended = () => {
        if (soundOn) sounds.ambiance.volume = Math.min(sounds.ambiance.volume + .05, 0.3);
      };
    }, 1000);
  }

  function disableSounds() {
    soundOn = false;
    btn.classList.remove('active');
    btn.querySelector('.sound-icon').textContent = '🔇';
    btn.querySelector('.sound-label').textContent = 'Ambiance';

    fadeOut(sounds.ambiance, 1000);
    fadeOut(sounds.adhan, 500);
  }

  btn.addEventListener('click', () => {
    if (soundOn) {
      disableSounds();
    } else {
      enableSounds();
    }
  });

  // ── Variation pluie selon scroll ──
  window.addEventListener('scroll', () => {
    if (!soundOn) return;
    const scrollPct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    if (scrollPct < 0.15) {
      sounds.ambiance.volume = 0.28;
    } else if (scrollPct > 0.8) {
      sounds.ambiance.volume = 0.15;
    } else {
      sounds.ambiance.volume = 0.2;
    }
  });

});