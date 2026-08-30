// Procedural retro SFX via WebAudio. No files, no network.
// Master volume is deliberately low; everything is a short accent, not a soundtrack.
const KEY_BG = 'rift-archive:sound-bg';
const KEY_FX = 'rift-archive:sound-fx';
const legacyOff = localStorage.getItem('rift-archive:sound') === '0';
import radioUrl from './assets/ambient-radio.m4a';
import rainUrl from './assets/ambient-rain.m4a';
import roomUrl from './assets/ambient-room.m4a';
import gymUrl from './assets/ambient-gym.m4a';
import clickStartUrl from './assets/tape-click-start.m4a';
import clickStopUrl from './assets/tape-click-stop.m4a';
const CLICK_URLS = { start: clickStartUrl, stop: clickStopUrl };
const AMBIENT_URLS = { radio: radioUrl, rain: rainUrl, room: roomUrl, gym: gymUrl };
let ctx = null, master = null, humOsc = null, humGain = null;
let ambSrc = null, ambGain = null, ambName = null, ambWanted = null, ambEpoch = 0;
let voiceEl = null, voiceUrl = null, voiceHiss = null, voiceEnd = null;
const ambBuffers = {};
let bgOn = localStorage.getItem(KEY_BG) ? localStorage.getItem(KEY_BG) !== '0' : !legacyOff;
let fxOn = localStorage.getItem(KEY_FX) ? localStorage.getItem(KEY_FX) !== '0' : !legacyOff;

function ensure() {
  if (!bgOn && !fxOn) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.22; master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx.state === 'running' || ctx.state === 'suspended' ? ctx : null;
}

function noiseBuffer(seconds = 1) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
  return buf;
}

function envGain(t0, peak, attack, decay) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
  g.connect(master);
  return g;
}

if (typeof document !== 'undefined') {
  const kick = () => { if (!ambWanted || !bgOn) return; ensure(); if (ctx) ctx.resume().then(() => { if (ambWanted) sound.ambient(ambWanted); }).catch(() => {}); };
  document.addEventListener('pointerdown', kick, { passive: true });
}

export const sound = {
  get bg() { return bgOn; },
  get fx() { return fxOn; },
  toggleBg() { bgOn = !bgOn; localStorage.setItem(KEY_BG, bgOn ? '1' : '0'); if (!bgOn) { sound.hum(0); const w = ambWanted; sound.ambient(null); ambWanted = w; } else if (ambWanted) { ensure(); if (ctx) ctx.resume().then(() => { if (bgOn && ambWanted) sound.ambient(ambWanted); }).catch(() => {}); } return bgOn; },
  toggleFx() { fxOn = !fxOn; localStorage.setItem(KEY_FX, fxOn ? '1' : '0'); if (!fxOn) sound.voice(null); return fxOn; },

  // play a voice tape through a 1983-cassette EQ; toggles off if same url. onend fires when playback stops for any reason.
  async voice(url, onend) {
    if (!fxOn && url) return false;
    const stop = () => { if (voiceEl) { try { voiceEl.stop(); } catch {} } if (voiceHiss) { try { voiceHiss.stop(); } catch {} } const cb = voiceEnd; voiceEl = null; voiceUrl = null; voiceHiss = null; voiceEnd = null; if (cb) cb(); };
    if (voiceUrl === url) { sound.tapeClick('stop'); stop(); return false; }
    if (voiceEl) { sound.tapeClick('stop'); stop(); }
    if (!url || !ensure()) return false;
    try { await ctx.resume(); } catch {}
    sound.tapeClick('start');
    const myUrl = url; voiceUrl = myUrl; voiceEnd = onend;
    if (!ambBuffers[myUrl]) {
      const raw = await (await fetch(myUrl)).arrayBuffer();
      ambBuffers[myUrl] = await ctx.decodeAudioData(raw);
    }
    if (voiceUrl !== myUrl) return false;
    const src = ctx.createBufferSource(); src.buffer = ambBuffers[myUrl];
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 320;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400;
    const g = ctx.createGain(); g.gain.value = 2.6;
    src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master);
    const hiss = ctx.createBufferSource(); hiss.buffer = noiseBuffer(2); hiss.loop = true;
    const hg = ctx.createGain(); hg.gain.value = 0.012; const hf = ctx.createBiquadFilter(); hf.type = 'highpass'; hf.frequency.value = 2500;
    hiss.connect(hf); hf.connect(hg); hg.connect(master); hiss.start();
    voiceEl = src; voiceHiss = hiss;
    src.onended = () => { if (voiceEl === src) { sound.tapeClick('stop'); stop(); } };
    src.start();
    return true;
  },

  async tapeClick(kind = 'start') {
    if (!fxOn || !ensure()) return;
    const u = CLICK_URLS[kind] || CLICK_URLS.start;
    try {
      if (!ambBuffers[u]) ambBuffers[u] = await ctx.decodeAudioData(await (await fetch(u)).arrayBuffer());
      const src = ctx.createBufferSource(); src.buffer = ambBuffers[u];
      const g = ctx.createGain(); g.gain.value = 0.9; src.connect(g); g.connect(master); src.start();
    } catch { const t = ctx.currentTime; const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 1200; o.connect(envGain(t, 0.18, 0.002, 0.03)); o.start(t); o.stop(t + 0.04); }
  },

  // looping ambience by name ('radio' | 'rain' | 'room' | 'gym') or null to stop.
  // ambEpoch guards the async decode window: only the newest call may start a source,
  // so rapid toggles / pointerdown kicks can never leak an orphaned loop.
  async ambient(name) {
    if (name && ambName === name && ambSrc) { ambWanted = name; return; }
    const my = ++ambEpoch;
    ambWanted = name;
    if (ambGain && ctx) {
      ambGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
      const old = ambSrc; setTimeout(() => { try { old.stop(); } catch {} }, 900);
    }
    ambSrc = null; ambGain = null; ambName = null;
    if (!name || !bgOn || !AMBIENT_URLS[name]) return;
    if (!ensure() || ctx.state !== 'running') return; // retried on next gesture via kick()
    if (!ambBuffers[name]) {
      const res = await fetch(AMBIENT_URLS[name]); const raw = await res.arrayBuffer();
      ambBuffers[name] = await ctx.decodeAudioData(raw);
    }
    if (my !== ambEpoch || ambWanted !== name || !bgOn) return;
    const src = ctx.createBufferSource(); src.buffer = ambBuffers[name]; src.loop = true;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.setTargetAtTime(0.5, ctx.currentTime, 1.2);
    src.connect(g); g.connect(master); src.start();
    ambSrc = src; ambGain = g; ambName = name;
  },

  // match strike: filtered noise burst
  match() {
    if (!fxOn || !ensure()) return; const t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(0.3);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(2400, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.16); f.Q.value = 0.8;
    src.connect(f); f.connect(envGain(t, 0.5, 0.012, 0.22)); src.start(t); src.stop(t + 0.3);
  },

  // push-pin into cork: two short damped knocks
  pin() {
    if (!fxOn || !ensure()) return; const t = ctx.currentTime;
    [0, 0.045].forEach((dt, i) => {
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(i ? 190 : 300, t + dt);
      o.connect(envGain(t + dt, i ? 0.4 : 0.55, 0.004, 0.07)); o.start(t + dt); o.stop(t + dt + 0.09);
    });
  },

  // town clock, one strike
  bell() {
    if (!fxOn || !ensure()) return; const t = ctx.currentTime;
    [220, 331, 553].forEach((hz, i) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = hz;
      o.connect(envGain(t, 0.32 / (i + 1), 0.01, 1.6 - i * 0.3)); o.start(t); o.stop(t + 1.8);
    });
  },

  // tape stop: click + short motor wind-down
  tape() {
    if (!fxOn || !ensure()) return; const t = ctx.currentTime;
    const c = ctx.createOscillator(); c.type = 'square'; c.frequency.value = 1400; c.connect(envGain(t, 0.25, 0.002, 0.03)); c.start(t); c.stop(t + 0.05);
    const m = ctx.createOscillator(); m.type = 'sawtooth'; m.frequency.setValueAtTime(90, t + 0.05); m.frequency.exponentialRampToValueAtTime(18, t + 0.6);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260;
    m.connect(f); f.connect(envGain(t + 0.05, 0.3, 0.02, 0.55)); m.start(t + 0.05); m.stop(t + 0.7);
  },

  // CRT static hiss, fades itself out
  static(duration = 1.6) {
    if (!fxOn || !ensure()) return; const t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(duration); src.loop = false;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1200;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.25); g.gain.setValueAtTime(0.16, t + duration - 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(f); f.connect(g); g.connect(master); src.start(t); src.stop(t + duration);
  },

  // corruption hum: continuous, level 0..1 (0 = off)
  hum(level) {
    if (!bgOn && level > 0) return;
    if (level > 0 && !ensure()) return;
    if (!ctx) return;
    if (level <= 0) { if (humOsc) { try { humOsc.stop(); } catch {} humOsc = null; humGain = null; } return; }
    if (!humOsc) {
      humOsc = ctx.createOscillator(); humOsc.type = 'sawtooth'; humOsc.frequency.value = 48;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 130;
      humGain = ctx.createGain(); humGain.gain.value = 0;
      humOsc.connect(f); f.connect(humGain); humGain.connect(master); humOsc.start();
    }
    humOsc.frequency.setTargetAtTime(level > 0.85 ? 41 : 48, ctx.currentTime, 0.5);
    humGain.gain.setTargetAtTime(0.05 + level * 0.08, ctx.currentTime, 0.8);
  },
};
