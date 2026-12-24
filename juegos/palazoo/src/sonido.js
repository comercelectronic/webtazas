/* Sonido y música, todo sintetizado en el momento. */
let ac = null, out = null, mus = null, buf = null, n = {};
export const audio = { mute: false, music: true, rush: 1 };
export function wake() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); out = ac.createDynamicsCompressor(); const m = (n.master = ac.createGain()); m.gain.value = audio.mute ? 0 : .9; out.connect(m).connect(ac.destination); mus = ac.createGain(); mus.gain.value = 0; mus.connect(out);
    buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loop = (f, q) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b).connect(g).connect(out); s.start(); return g; }; n.c1 = loop(560, .6); n.c2 = loop(1350, 1.1); n.wind = loop(420, .5);
    setInterval(sched, 90);
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
}
export function setMute(v) { audio.mute = v; if (ac) n.master.gain.setTargetAtTime(v ? 0 : .9, ac.currentTime, .02); }
/** Calla todo mientras la página no se ve. */
export function sleep(v) { if (ac) (v ? ac.suspend() : ac.resume()).catch(() => {}); }
export function crowd(h, wind) { if (!ac) return; const t = ac.currentTime; n.c1.gain.setTargetAtTime(.012 + h * .14, t, .14); n.c2.gain.setTargetAtTime(.003 + h * .07, t, .1); n.wind.gain.setTargetAtTime(wind ? .3 : 0, t, .1); }
export function tone(f, d, type = 'square', v = .08, to = 0, at = 0, dst) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = (dst ? 0 : ac.currentTime) + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(dst || out); o.start(t); o.stop(t + d); }
export function noise(d, v, f = 900, type = 'bandpass', to = 0, at = 0, dst) { if (!ac) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = (dst ? 0 : ac.currentTime) + at; s.buffer = buf; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(dst || out); s.start(t, Math.random()); s.stop(t + d); }
/** Golpe de pala: seco y con cuerpo; más fuerte, más grave. */
export function pop(v, k) { tone(420 - v * 140, .09, 'triangle', .34 * k, 150); tone(980 - v * 220, .045, 'square', .06 * k, 420); noise(.05, .3 * k, 1900); if (v > .6) { tone(110, .22, 'sine', .4 * k, 45); noise(.18, .2 * k, 700, 'bandpass', 200); } }
export function glass(k) { for (const [f, v] of [[1870, .06], [2790, .035], [640, .1]]) tone(f, .22, 'sine', v * k); noise(.05, .16 * k, 1200); }
export const jingle = (l, d = .11, type = 'triangle', v = .16) => l.forEach((f, i) => f && tone(f, d * 2.2, type, v, 0, i * d));

// ---------- Música: marimba, bajo y percusión ----------
const HZ = (m) => 440 * 2 ** ((m - 69) / 12), SONG = {
  menu: { bpm: 112, ch: [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], mel: '7 . 9 7 . 4 . 2 | 4 . 5 4 . 2 . 0 | 5 . 7 9 . 7 5 . | 4 . 2 . 4 . . . ', key: 60 },
  play: { bpm: 132, ch: [[60, 64, 67], [65, 69, 72], [57, 60, 64], [67, 71, 74]], mel: '4 . 4 5 . 7 . 4 | 5 . 5 7 . 9 . 7 | 9 7 . 5 . 4 2 . | 1 . 2 . 4 . 2 . | 4 . 4 5 . 7 . 4 | 9 . 9 10 . 9 7 . | 5 . 4 . 2 . 4 . | 0 . . 2 0 . . . ', key: 60 },
}, MAJ = [0, 2, 4, 5, 7, 9, 11]; let song = null, step = 0, next = 0, shift = 0;
export function music(name, tr = 0) { if (song === name && shift === tr) return; song = name; shift = tr; step = 0; if (ac) { next = ac.currentTime + .1; mus.gain.setTargetAtTime(name ? 1 : 0, ac.currentTime, .1); } }
export function duck(v) { if (ac && song) mus.gain.setTargetAtTime(v, ac.currentTime, .12); }
function sched() {
  if (!ac || !song || ac.state !== 'running') return; const s = SONG[song], e = 30 / s.bpm / (song === 'play' ? audio.rush : 1); if (next < ac.currentTime) next = ac.currentTime + .05; if (mus.gain.value < .01) mus.gain.setTargetAtTime(1, ac.currentTime, .1);
  const mel = s.m || (s.m = s.mel.replace(/\|/g, ' ').trim().split(/\s+/).map((v) => (v === '.' ? null : +v)));
  while (next < ac.currentTime + .28) {
    const i = step % mel.length, bar = Math.floor(step / 8) % s.ch.length, b = step % 8, c = s.ch[bar], t = next + (b % 2 ? e * .12 : 0), d = mus, loop = Math.floor(step / mel.length) % 2;
    if (b === 0 || b === 3 || b === 6) tone(HZ(c[0] - 24 + shift + (b === 6 ? 7 : 0)), .24, 'triangle', .13, 0, t, d); if (b % 4 === 2 || b === 7) for (const k of c) tone(HZ(k + shift), .1, 'triangle', .028, 0, t, d);
    const m = mel[i]; if (m !== null && !(loop && song === 'play' && b % 3 === 1)) { const f = HZ(s.key + 12 + shift + MAJ[m % 7] + 12 * Math.floor(m / 7)); tone(f, .3, 'sine', .085, 0, t, d); tone(f * 4, .06, 'sine', .028, 0, t, d); if (loop) tone(f * .75, .2, 'triangle', .018, 0, t, d); }
    if (b % 4 === 0) tone(120, .1, 'sine', .16, 45, t, d); if (b % 4 === 2) noise(.07, .045, 1900, 'bandpass', 0, t, d); noise(.03, b % 2 ? .014 : .024, 7500, 'highpass', 0, t, d); next += e; step++;
  }
}
