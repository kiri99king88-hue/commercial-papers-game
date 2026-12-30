// Retro 16-bit Web Audio Synthesizer (Zero external files needed)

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
      // Heavy rubber stamp thump
      beep(115, 0.11, 'sawtooth', 0.12, 0);
      beep(75, 0.12, 'triangle', 0.14, 0.02);
      if (isApprove) {
        beep(580, 0.07, 'square', 0.06, 0.09);
      } else {
        beep(210, 0.09, 'square', 0.06, 0.09);
      }
    },
    playCorrect() {
      beep(523, 0.08, 'square', 0.06, 0);
      beep(659, 0.08, 'square', 0.06, 0.08);
      beep(784, 0.15, 'square', 0.07, 0.16);
    },
    playCitation() {
      // Dot-matrix printer buzz
      for (let i = 0; i < 5; i++) {
        beep(180 + (i % 2) * 50, 0.05, 'sawtooth', 0.07, i * 0.07);
      }
    },
    playVoiceBlip() {
      beep(290 + Math.random() * 140, 0.04, 'square', 0.03, 0);
    },
  };
})();
