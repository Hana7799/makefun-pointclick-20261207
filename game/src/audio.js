// audio.js — every sound is synthesized with WebAudio: harbour ambience
// (waves, gulls, a distant bell), footsteps, UI clicks, the cat, the great
// lantern catching. No audio files, nothing to download.

let ctx = null;
let master = null;
let ambienceOn = false;

export function ensureAudio(muted) {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
  } catch { ctx = null; }
}
export function setMuted(muted) { if (master) master.gain.value = muted ? 0 : 0.5; }

function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g); g.connect(master);
  osc.start(t); osc.stop(t + dur + 0.05);
}

function noise(dur, gain = 0.08, freq = 800, delay = 0) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter); filter.connect(g); g.connect(master);
  src.start(t);
}

export const sfx = {
  click: () => tone(660, 0.07, 'triangle', 0.06),
  hover: () => tone(880, 0.04, 'sine', 0.025),
  step: () => noise(0.09, 0.035, 420),
  pickup: () => { tone(523, 0.12, 'triangle', 0.1); tone(784, 0.18, 'triangle', 0.1, null, 0.08); },
  unlock: () => { tone(330, 0.1, 'square', 0.05); tone(494, 0.16, 'square', 0.05, null, 0.1); noise(0.12, 0.05, 2000, 0.05); },
  denied: () => tone(196, 0.22, 'triangle', 0.09, 147),
  meow: () => tone(720, 0.35, 'sawtooth', 0.035, 980),
  purr: () => { for (let i = 0; i < 6; i++) tone(58, 0.16, 'sine', 0.09, null, i * 0.18); },
  gull: () => { tone(1240, 0.28, 'sawtooth', 0.03, 760); tone(1180, 0.22, 'sawtooth', 0.025, 720, 0.32); },
  bell: () => { tone(392, 1.6, 'sine', 0.14); tone(587, 1.1, 'sine', 0.06); tone(784, 0.7, 'sine', 0.04); },
  splash: () => noise(0.5, 0.1, 900),
  gear: () => { for (let i = 0; i < 5; i++) tone(220 + i * 40, 0.08, 'square', 0.045, null, i * 0.11); },
  flame: () => { noise(0.9, 0.07, 1600); tone(1046, 0.8, 'sine', 0.05, 1568, 0.15); },
  chime: () => [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.7, 'sine', 0.07, null, i * 0.13)),
  page: () => noise(0.18, 0.045, 2600),
};

export function startAmbience(room) {
  if (!ctx || ambienceOn) return;
  ambienceOn = true;
  const wave = () => {
    if (!ctx) return;
    noise(2.6, room === 'cave' ? 0.028 : 0.05, 520);
    setTimeout(wave, 2800 + Math.random() * 2200);
  };
  wave();
  const music = () => {
    if (!ctx) return;
    // A slow harbour waltz in D: lantern-room music-box, never in the way.
    const notes = [587, 440, 494, 587, 740, 659, 587, 494, 440, 392, 440, 494];
    notes.forEach((f, i) => tone(f, 0.9, 'sine', 0.022, null, i * 0.62));
    setTimeout(music, notes.length * 620 + 5200);
  };
  setTimeout(music, 1200);
}
