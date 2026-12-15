// Small WebAudio bleeps: a bright two-note chime for a find, a low buzz for a
// miss, a rising arpeggio for a finished level. No audio files, no network.

let ctx = null;
let enabled = true;

function ensureContext() {
  if (ctx === null) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, startOffset, duration, type = 'sine', volume = 0.16) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t0 = ac.currentTime + startOffset;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export function playFound() {
  tone(880, 0, 0.16);
  tone(1318, 0.07, 0.22);
}

export function playMiss() {
  tone(196, 0, 0.2, 'triangle', 0.14);
  tone(147, 0.05, 0.24, 'triangle', 0.12);
}

export function playHint() {
  tone(659, 0, 0.14, 'sine', 0.1);
  tone(659, 0.16, 0.14, 'sine', 0.1);
}

export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3));
  tone(1318, 0.48, 0.45, 'sine', 0.12);
}

export function setSoundEnabled(on) {
  enabled = on;
  return enabled;
}

export function soundEnabled() {
  return enabled;
}
