/* Sonido y música. Los golpes y los avisos se sintetizan en el momento; las canciones y el público grabado los pone discos.js. */
import { discos } from './discos.js';
/** Playgama no admite sonido hecho por código: allí cada efecto sale de una grabación (efectos/), al tono y con la duración que pida el juego. hz: su tono. */
const GRAB = { nota: 784, grave: 144.7, bombo: 104, pala: 383, cristal: 2278, muelle: 595, ruido: 0 }, grab = typeof window !== 'undefined' && window.PUENTE ? {} : null;
function trae() { for (const k in GRAB) fetch(`efectos/${k}.mp3`).then((r) => { if (!r.ok) throw new Error(k); return r.arrayBuffer(); }).then((d) => new Promise((ok, no) => { ac.decodeAudioData(d, ok, no); })).then((b) => { grab[k] = b; if (k === 'ruido') { buf = b; bucles(); } }).catch(() => { /* ese efecto no suena */ }); }
/** Toca una grabación de modo que suene a f Hz, con el volumen v y apagándose en d segundos; si hay to, se desliza hasta ese tono. */
function toca(k, f, d, v, to, t, dst) { const b = grab[k]; if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(), r = (x) => Math.min(6, Math.max(.2, x / GRAB[k])); s.buffer = b; s.playbackRate.setValueAtTime(r(f), t); if (to) s.playbackRate.exponentialRampToValueAtTime(r(to), t + d); g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + d * .5); g.gain.exponentialRampToValueAtTime(.0001, t + d + .12); s.connect(g).connect(dst); s.start(t); s.stop(t + d + .14); }
let ac = null, out = null, mus = null, sin = null, dis = null, buf = null, n = {}; const vol = { mu: .7, so: 1 };
export const audio = { mute: false, music: true, rush: 1, vib: 1 };
/** Volumen de la música y de lo demás, de 0 a 10. Se oye al momento. */
export function volumen(mu, so) { const callada = !vol.mu; vol.mu = (mu / 10) ** 1.6 * 1.77; vol.so = (so / 10) ** 1.6; if (ac) { n.mv.gain.setTargetAtTime(vol.mu, ac.currentTime, .03); out.gain.setTargetAtTime(vol.so, ac.currentTime, .03); if (callada && vol.mu && song) ponDisco(); } }
export function wake() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); const sal = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = vol.so; out.connect(sal); n.mv = ac.createGain(); n.mv.gain.value = vol.mu; n.mv.connect(sal); const m = (n.master = ac.createGain()); m.gain.value = audio.mute ? 0 : .9; sal.connect(m).connect(ac.destination); mus = ac.createGain(); mus.gain.value = 0; mus.connect(n.mv); sin = ac.createGain(); sin.gain.value = 0; sin.connect(mus); { const g = ac.createGain(), p = ac.createGain(); g.gain.value = DISCO; g.connect(mus); p.gain.value = .6; p.connect(out); dis = discos(ac, g, p); }
    if (grab) trae(); else { buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; bucles(); }
    setInterval(sched, 90); if (song) { mus.gain.value = 1; ponDisco(); }
  }
  if (ac.state !== 'running' && !dormido) ac.resume().catch(() => {}); // en iPhone puede quedar «interrupted» al volver de otra aplicación
}
/** El murmullo del público y el viento, siempre de fondo. */
function bucles() {
    const loop = (f, q) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b).connect(g).connect(out); s.start(); return g; }; n.c1 = loop(560, .6); n.c2 = loop(1350, 1.1); n.wind = loop(420, .5);
}
/** Callar es al momento; volver, poco a poco. */
export function setMute(v) { audio.mute = v; if (!ac) return; const g = n.master.gain; g.cancelScheduledValues(ac.currentTime); if (v) g.setValueAtTime(0, ac.currentTime); else g.setTargetAtTime(.9, ac.currentTime, .02); }
let dormido = false;
/** Calla todo mientras la página no se ve o el portal ha pedido parar. Una tecla no lo despierta. */
export function sleep(v) { dormido = !!v; if (ac) (v ? ac.suspend() : ac.resume()).catch(() => {}); }
export function crowd(h, wind) { if (!ac || !n.c1) return; const t = ac.currentTime; n.c1.gain.setTargetAtTime(.012 + h * .085, t, .14); n.c2.gain.setTargetAtTime(.003 + h * .035, t, .1); n.wind.gain.setTargetAtTime(wind ? .3 : 0, t, .1); }
export function tone(f, d, type = 'square', v = .08, to = 0, at = 0, dst) { if (!ac) return; if (grab) { toca(f >= 400 ? 'nota' : type === 'sawtooth' ? 'grave' : to > f ? 'muelle' : 'bombo', f, d, Math.min(1, v * 1.6), to, ac.currentTime + at, out); return; } const o = ac.createOscillator(), g = ac.createGain(), t = (dst ? 0 : ac.currentTime) + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(dst || out); o.start(t); o.stop(t + d); }
export function noise(d, v, f = 900, type = 'bandpass', to = 0, at = 0, dst) { if (!ac || !buf) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = (dst ? 0 : ac.currentTime) + at; s.buffer = buf; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(dst || out); s.start(t, Math.random()); s.stop(t + d); }
/** Golpe de pala: seco y con cuerpo; más fuerte, más grave. */
export function pop(v, k) { if (grab && ac) { toca('pala', 460 - v * 130, .2, .8 * k, 0, ac.currentTime, out); noise(.05, .3 * k, 1900); if (v > .6) toca('bombo', 95, .25, .6 * k, 0, ac.currentTime, out); return; } tone(420 - v * 140, .09, 'triangle', .34 * k, 150); tone(980 - v * 220, .045, 'square', .06 * k, 420); noise(.05, .3 * k, 1900); if (v > .6) { tone(110, .22, 'sine', .4 * k, 45); noise(.18, .2 * k, 700, 'bandpass', 200); } }
export function glass(k) { if (grab && ac) { toca('cristal', 2150 + Math.random() * 260, .3, .4 * k, 0, ac.currentTime, out); return; } for (const [f, v] of [[1870, .06], [2790, .035], [640, .1]]) tone(f, .22, 'sine', v * k); noise(.05, .16 * k, 1200); }
export const jingle = (l, d = .11, type = '', v = .16) => { if (ac) l.forEach((f, i) => { if (!f) return; pluck(f / 2, ac.currentTime + i * d, v * .42, out); tone(f, d * 1.6, 'square', v * .16, 0, i * d); }); void type; };

// ---------- Música: base de trap, con bajo 808, palmada, charles y una melodía corta en menor ----------
const HZ = (m) => 440 * 2 ** ((m - 69) / 12), SONG = {
  menu: { bpm: 138, ch: [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]], mel: '7 . . 9 . . 7 . | 5 . . 4 . . . . | 2 . . 4 . . 7 . | 6 . . . 4 . . . ', kick: 'x..x..x.....x...', hat: 1 },
  play: { bpm: 150, ch: [[57, 60, 64], [57, 60, 64], [53, 57, 60], [55, 59, 62]], mel: '7 . 7 . 9 . 7 . | 4 . 5 . 4 . 2 . | 0 . 2 . 4 . 5 4 | 6 . 4 . 2 . 1 . | 7 . 7 . 9 . 11 . | 9 . 7 . 5 . 4 . | 5 . 5 7 . 5 4 . | 6 . . 6 4 . . . ', kick: 'x..x..x.x.x...x.', hat: 2 },
}, MIN = [0, 2, 3, 5, 7, 8, 10], DISCO = .4; let song = null, step = 0, next = 0, shift = 0, cual = '', cinta = 0, espera = 0;
/** Pone música: la canción «disco» y, si no se puede bajar, la sintetizada «name» subida tr semitonos. */
export function music(name, tr = 0, disco = name === 'menu' ? 'menu' : '') {
  if (song === name && shift === tr && cual === disco) return; const nueva = song !== name || shift !== tr; song = name; shift = tr; cual = name ? disco : ''; if (nueva) step = 0;
  if (ac) { mus.gain.cancelScheduledValues(ac.currentTime); mus.gain.setTargetAtTime(name ? 1 : 0, ac.currentTime, .1); dis.tapa(false); ponDisco(); }
}
/** Mientras se baja la canción no suena nada nuevo; a los cuatro segundos, o si falla, entra la sintetizada. */
function ponDisco() { cinta = cual ? 1 : 0; espera = ac.currentTime + 4; if (!cual && song) { dis.pon(''); sinte(true); } else if (!song) { dis.pon(''); sinte(false); } else { const k = cual; if (vol.mu) dis.pon(k, (ok) => { if (k !== cual) return; cinta = ok ? 2 : 0; sinte(!ok); }); } }
function sinte(v) { if (v) next = ac.currentTime + .1; sin.gain.setTargetAtTime(v ? 1 : 0, ac.currentTime, .1); }
export function duck(v) { if (ac && song) { mus.gain.setTargetAtTime(v < 1 ? Math.max(v, .55) : 1, ac.currentTime, .12); dis.tapa(v < 1); } }
/** Reacción del público: aplauso, ovacion o uuuh. */
export function grada(k, v) { if (ac && ac.state === 'running') dis.publico(k, v); }
/** Baja de antemano lo que va a hacer falta. */
export function prepara(...l) { if (ac) dis.prepara(...l); }
/** Para las pruebas: qué suena ahora. */
export const oido = () => (ac ? { disco: dis.suena, sinte: cinta === 0 && !!song, ritmo: dis.ritmo, abiertas: dis.abiertas(), ac, mus, mv: n.mv, out } : null);
/** Nota de bajo larga, con algo de saturación para que se oiga en un móvil. */
function sub(f, d, t, to) { const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain(); o.type = 'sine'; o2.type = 'sawtooth'; for (const [k, m] of [[o, 1], [o2, 2]]) { k.frequency.setValueAtTime(f * m * 1.9, t); k.frequency.exponentialRampToValueAtTime(f * m, t + .045); if (to) k.frequency.exponentialRampToValueAtTime(to * m, t + d * .9); } g.gain.setValueAtTime(.12, t); g.gain.setValueAtTime(.11, t + d * .45); g.gain.exponentialRampToValueAtTime(.0001, t + d); g2.gain.value = .5; o.connect(g); o2.connect(g2).connect(g); g.connect(sin); for (const k of [o, o2]) { k.start(t); k.stop(t + d); } }
/** Punteo de sintetizador con filtro que se cierra y un eco. */
function pluck(f, t, v, dst = sin) { if (grab) { toca('nota', f * 2, .25, v * 2, 0, t, dst); return; } for (const [at, k] of [[0, 1], [.2, .34]]) { const o = ac.createOscillator(), q = ac.createOscillator(), b = ac.createBiquadFilter(), g = ac.createGain(), u = t + at; o.type = 'sawtooth'; q.type = 'square'; o.frequency.value = f; q.frequency.value = f * 1.006; b.type = 'lowpass'; b.Q.value = 6; b.frequency.setValueAtTime(2600, u); b.frequency.exponentialRampToValueAtTime(420, u + .2); g.gain.setValueAtTime(v * k, u); g.gain.exponentialRampToValueAtTime(.0001, u + .27); o.connect(b); q.connect(b); b.connect(g).connect(dst); o.start(u); q.start(u); o.stop(u + .3); q.stop(u + .3); } }
function sched() {
  if (!ac || !song || ac.state !== 'running') return; dis.corre(song === 'play' ? 1 + (audio.rush - 1) * .3 : 1); if (cinta === 1 && ac.currentTime > espera) { cinta = 0; sinte(true); } if (cinta || grab) return; const s = SONG[song], e = 15 / s.bpm / (song === 'play' ? audio.rush : 1); if (next < ac.currentTime) next = ac.currentTime + .05; 
  const mel = s.m || (s.m = s.mel.replace(/\|/g, ' ').trim().split(/\s+/).map((v) => (v === '.' ? null : +v)));
  while (next < ac.currentTime + .28) { // cada paso es una semicorchea
    const b = step % 16, bar = Math.floor(step / 16), c = s.ch[bar % s.ch.length], t = next, d = sin, part = Math.floor(bar / 8) % 3, fill = bar % 8 === 7;
    if (s.kick[b] === 'x' && !(fill && b > 9)) { { tone(150, .13, 'sine', .16, 42, t, d); noise(.02, .09, 2200, 'bandpass', 0, t, d); tone(420, .035, 'triangle', .1, 120, t, d); } if (b === 0 || b === 6 || b === 10) sub(HZ(c[0] - 24 + shift), b ? e * 4.2 : e * 5.6, t, b === 10 ? HZ(c[0] - 24 + shift + (bar % 2 ? -5 : 7)) : 0); }
    if (b === 8) { noise(.16, .3, 1500, 'bandpass', 900, t, d); noise(.06, .2, 3200, 'highpass', 0, t + .012, d); } if (song === 'play' && b === 15 && bar % 2) noise(.07, .07, 1700, 'bandpass', 0, t, d);
    if (b % 2 === 0 || (s.hat > 1 && b % 4 === 3)) noise(.028, b % 4 ? .06 : .1, 8500, 'highpass', 0, t, d); if (bar % 2 && (b === 13 || b === 14)) for (const k of [0, .333, .666]) noise(.02, .07, 9000, 'highpass', 0, t + e * k, d); if (b === 4 && bar % 4 === 3) noise(.2, .03, 7000, 'highpass', 5000, t, d);
    if (b % 2 === 0) { const m = mel[(step / 2) % mel.length]; if (m !== null && !(part === 2 && song === 'play' && bar % 2)) pluck(HZ(57 + shift + MIN[m % 7] + 12 * Math.floor(m / 7) + (part === 1 ? 12 : 0)), t, part === 1 ? .07 : .1); }
    if (b === 0) for (const k of c) tone(HZ(k + shift), e * 14, 'triangle', .05, 0, t, d); if (fill && b > 9) noise(.05, .04 + (b - 9) * .012, 1200 + (b - 9) * 260, 'bandpass', 0, t, d); next += e; step++;
  }
}
/** Pista de sonido para grabar un vídeo. */
export function tap() { if (!ac || !ac.createMediaStreamDestination) return null; const d = ac.createMediaStreamDestination(); n.master.connect(d); return { track: d.stream.getAudioTracks()[0], end() { n.master.disconnect(d); } }; }
