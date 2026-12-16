// Synthesised WebAudio sound effects: no external files, no network requests.
import { mulberry32 } from './random.js';

let ctx = null;
let master = null;
let noiseBuffer = null;
let muted = false;

function buildNoise() {
  const len = Math.floor(ctx.sampleRate * 1.0);
  noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  const rng = mulberry32(1337);
  for (let i = 0; i < len; i++) data[i] = rng() * 2 - 1;
}

export function initAudio() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.32;
    master.connect(ctx.destination);
    buildNoise();
  } catch {
    ctx = null;
  }
  return ctx;
}

export function unlockAudio() {
  initAudio();
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
}

export function setMuted(value) {
  muted = !!value;
  if (master) master.gain.value = muted ? 0 : 0.32;
}

export function toggleMuted() {
  setMuted(!muted);
  return muted;
}

export function isMuted() {
  return muted;
}

function tone({ freq, endFreq, type = 'sine', dur = 0.15, gain = 0.2, delay = 0, attack = 0.006 }) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(20, freq), t0);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

function noise({ dur = 0.15, gain = 0.15, type = 'bandpass', freq = 900, endFreq, q = 1.2, delay = 0 }) {
  if (!ctx || !noiseBuffer) return;
  const t0 = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, t0);
  if (endFreq) filter.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur);
  filter.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(master);
  src.start(t0);
  src.stop(t0 + dur + 0.03);
}

const SOUNDS = {
  step: () => {
    noise({ dur: 0.055, gain: 0.1, type: 'bandpass', freq: 760, q: 1.6 });
    tone({ freq: 120, endFreq: 70, type: 'sine', dur: 0.05, gain: 0.07 });
  },
  stepSoft: () => {
    noise({ dur: 0.05, gain: 0.04, type: 'lowpass', freq: 420, q: 0.8 });
  },
  pickup: () => {
    tone({ freq: 660, type: 'triangle', dur: 0.11, gain: 0.18 });
    tone({ freq: 990, type: 'triangle', dur: 0.16, gain: 0.16, delay: 0.07 });
  },
  pinch: () => {
    noise({ dur: 0.05, gain: 0.16, type: 'highpass', freq: 1800 });
    tone({ freq: 240, endFreq: 120, type: 'square', dur: 0.09, gain: 0.1 });
  },
  unlock: () => {
    tone({ freq: 150, endFreq: 90, type: 'square', dur: 0.08, gain: 0.14 });
    tone({ freq: 520, type: 'triangle', dur: 0.22, gain: 0.16, delay: 0.07 });
    tone({ freq: 780, type: 'triangle', dur: 0.26, gain: 0.14, delay: 0.15 });
  },
  deny: () => {
    tone({ freq: 170, endFreq: 110, type: 'sawtooth', dur: 0.2, gain: 0.12 });
  },
  exit: () => {
    noise({ dur: 0.32, gain: 0.12, type: 'lowpass', freq: 300, endFreq: 1400 });
    tone({ freq: 392, endFreq: 587, type: 'sine', dur: 0.3, gain: 0.14 });
  },
  select: () => {
    tone({ freq: 880, type: 'sine', dur: 0.045, gain: 0.1 });
  },
  lure: () => {
    tone({ freq: 1320, type: 'sine', dur: 0.28, gain: 0.16 });
    tone({ freq: 1760, type: 'sine', dur: 0.4, gain: 0.12, delay: 0.09 });
  },
  smoke: () => {
    noise({ dur: 0.55, gain: 0.14, type: 'highpass', freq: 1200, endFreq: 2400, q: 0.7 });
    tone({ freq: 90, endFreq: 60, type: 'sine', dur: 0.2, gain: 0.08 });
  },
  bank: () => {
    [523, 659, 784, 1047].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.22, gain: 0.16, delay: i * 0.075 }));
  },
  carry: () => {
    tone({ freq: 392, type: 'triangle', dur: 0.2, gain: 0.16 });
    tone({ freq: 523, type: 'triangle', dur: 0.2, gain: 0.16, delay: 0.09 });
    tone({ freq: 659, type: 'triangle', dur: 0.32, gain: 0.16, delay: 0.18 });
    tone({ freq: 110, endFreq: 82, type: 'sawtooth', dur: 0.35, gain: 0.08 });
  },
  bell: () => {
    [196, 392, 588, 784].forEach((f, i) => tone({ freq: f, type: 'sine', dur: 1.3 - i * 0.2, gain: 0.16 - i * 0.03, delay: i * 0.012 }));
  },
  pump: () => {
    tone({ freq: 74, endFreq: 46, type: 'sine', dur: 0.2, gain: 0.18 });
    noise({ dur: 0.08, gain: 0.05, type: 'lowpass', freq: 260 });
  },
  caught: () => {
    tone({ freq: 320, endFreq: 80, type: 'sawtooth', dur: 0.42, gain: 0.16 });
    noise({ dur: 0.2, gain: 0.14, type: 'lowpass', freq: 600, endFreq: 180 });
  },
  alarm: () => {
    tone({ freq: 440, type: 'square', dur: 0.16, gain: 0.06 });
    tone({ freq: 554, type: 'square', dur: 0.16, gain: 0.06, delay: 0.18 });
  },
  nearMiss: () => {
    tone({ freq: 880, endFreq: 1320, type: 'sine', dur: 0.24, gain: 0.12 });
  },
  start: () => {
    [262, 330, 392, 523].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.5, gain: 0.12, delay: i * 0.06 }));
  },
};

export function playSound(name) {
  if (!ctx || muted) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const fn = SOUNDS[name];
  if (fn) {
    try {
      fn();
    } catch {
      // Audio must never break the game loop.
    }
  }
}
