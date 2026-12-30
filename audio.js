// Retro 16-bit Web Audio Synthesizer (Stamps, UV Light, Police Siren, Angry Grunt, Bribe)

(function () {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function beep(freq, dur, type = 'square', gainVal = 0.08, delay = 0) {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime + delay);
    g.gain.setValueAtTime(gainVal, ac.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + delay + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(ac.currentTime + delay);
    osc.stop(ac.currentTime + delay + dur);
  }

  window.RetroAudio = {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    playIntercom() {
      beep(520, 0.09, 'square', 0.07, 0);
      beep(680, 0.14, 'square', 0.07, 0.1);
    },
    playPaperSlide() {
      beep(240, 0.05, 'triangle', 0.05, 0);
      beep(310, 0.06, 'triangle', 0.04, 0.04);
    },
    playStamp(isApprove) {
      beep(115, 0.11, 'sawtooth', 0.12, 0);
      beep(75, 0.12, 'triangle', 0.14, 0.02);
      beep(isApprove ? 580 : 210, 0.08, 'square', 0.06, 0.09);
    },
    playUVToggle(on) {
      beep(on ? 880 : 420, 0.06, 'sine', 0.06, 0);
      beep(on ? 1180 : 300, 0.08, 'triangle', 0.05, 0.05);
    },
    playAngry() {
      beep(160, 0.12, 'sawtooth', 0.09, 0);
      beep(125, 0.18, 'sawtooth', 0.1, 0.11);
    },
    playPoliceSiren() {
      beep(720, 0.16, 'square', 0.07, 0);
      beep(520, 0.16, 'square', 0.07, 0.16);
      beep(720, 0.16, 'square', 0.07, 0.32);
      beep(520, 0.18, 'square', 0.07, 0.48);
    },
    playBribeOffer() {
      beep(330, 0.08, 'triangle', 0.07, 0);
      beep(392, 0.08, 'triangle', 0.07, 0.09);
      beep(311, 0.14, 'triangle', 0.07, 0.18);
    },
    playBribeAccept() {
      beep(660, 0.07, 'square', 0.06, 0);
      beep(880, 0.08, 'square', 0.06, 0.07);
      beep(190, 0.28, 'sawtooth', 0.08, 0.16);
    },
    playCorrect() {
      beep(523, 0.08, 'square', 0.06, 0);
      beep(659, 0.08, 'square', 0.06, 0.08);
      beep(784, 0.15, 'square', 0.07, 0.16);
    },
    playCitation() {
      for (let i = 0; i < 5; i++) {
        beep(180 + (i % 2) * 50, 0.05, 'sawtooth', 0.07, i * 0.07);
      }
    },
    playVoiceBlip() {
      beep(290 + Math.random() * 140, 0.04, 'square', 0.03, 0);
    },
  };
})();
