/* ══════════════════════════════════════
   SOUNDS.JS — Ambiance Londres
══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Création des sons ──
  const sounds = {
    rain: new Audio('assets/images/sounds/Rain.wav'),
    bigben: new Audio('assets/images/sounds/big ben.wav')
  };

  // Pluie — loop continu
  sounds.rain.loop   = true;
  sounds.rain.volume = 0;

  // Big Ben — joue une fois puis loop
  sounds.bigben.loop   = false;
  sounds.bigben.volume = 0;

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

    // Pluie fade in
    fadeIn(sounds.rain, 0.25, 2000);

    // Big Ben joue après 1 seconde
    setTimeout(() => {
      fadeIn(sounds.bigben, 0.5, 500);
      sounds.bigben.onended = () => {
        // Après Big Ben → pluie un peu plus fort
        if (soundOn) sounds.rain.volume = Math.min(sounds.rain.volume + .05, 0.3);
      };
    }, 1000);
  }

  function disableSounds() {
    soundOn = false;
    btn.classList.remove('active');
    btn.querySelector('.sound-icon').textContent = '🔇';
    btn.querySelector('.sound-label').textContent = 'Ambiance';

    fadeOut(sounds.rain, 1000);
    fadeOut(sounds.bigben, 500);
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
    // Pluie plus forte sur le hero et pratique
    if (scrollPct < 0.15) {
      sounds.rain.volume = 0.28;
    } else if (scrollPct > 0.8) {
      sounds.rain.volume = 0.15;
    } else {
      sounds.rain.volume = 0.2;
    }
  });

  // ── Big Ben toutes les 2 minutes si son activé ──
  setInterval(() => {
    if (!soundOn) return;
    sounds.bigben.currentTime = 0;
    sounds.bigben.volume = 0.4;
    sounds.bigben.play().catch(() => {});
  }, 120000);

});