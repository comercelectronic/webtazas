/* Todo el sonido se sintetiza: motor, turbo, público y golpes. */
let ac = null, out = null, buf = null, n = {};
export const audio = { mute: false };
export function wake() {
  if (!ac) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C();
    out = ac.createDynamicsCompressor(); const mg = (n.master = ac.createGain()); mg.gain.value = audio.mute ? 0 : .9; out.connect(mg).connect(ac.destination);
    buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loop = (type, f, q) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b).connect(g).connect(out); s.start(); return { b, g }; };
    n.boost = loop('bandpass', 620, .6); n.wind = loop('bandpass', 1500, .4); n.crowd = loop('bandpass', 520, .5); n.crowd2 = loop('bandpass', 1250, 1.2);
    const lp = ac.createBiquadFilter(), g = (n.eg = ac.createGain()); lp.type = 'lowpass'; lp.frequency.value = 500; n.lp = lp; g.gain.value = 0; lp.connect(g).connect(out);
    n.os = [['sawtooth', 1, .5], ['square', .5, .35], ['sawtooth', 1.507, .16]].map(([t, k, v]) => { const o = ac.createOscillator(), a = ac.createGain(); o.type = t; a.gain.value = v; o.connect(a).connect(lp); o.start(); return [o, k]; });
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
}
export function setMute(v) { audio.mute = v; if (ac) n.master.gain.setTargetAtTime(v ? 0 : .9, ac.currentTime, .02); }
let gear = 0;
export function ambient(on, speed, boosting, air, hype) {
  if (!ac) return; const t = ac.currentTime, s = Math.min(1, speed / 33);
  // Cambios de marcha: las revoluciones suben y caen.
  const g = Math.min(4, Math.floor(s * 5)), rev = (s * 5 - g) * .6 + .4; if (g !== gear) gear = g;
  const f = 42 + rev * 62 + g * 9 + (air ? 26 : 0) + (boosting ? 18 : 0); for (const [o, k] of n.os) o.frequency.setTargetAtTime(f * k, t, .05);
  n.lp.frequency.setTargetAtTime(280 + s * 900 + (boosting ? 700 : 0), t, .06); n.eg.gain.setTargetAtTime(on ? .05 + s * .035 : 0, t, .08);
  n.boost.g.gain.setTargetAtTime(on && boosting ? .2 : 0, t, .04); n.wind.g.gain.setTargetAtTime(on ? s * s * .035 : 0, t, .1);
  n.crowd.g.gain.setTargetAtTime(.022 + hype * .13, t, .15); n.crowd2.g.gain.setTargetAtTime(.004 + hype * .05, t, .12);
}
export function tone(f, d, type = 'square', v = .08, to = 0, at = 0) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d); }
export function noise(d, v, f = 900, type = 'bandpass', to = 0) { if (!ac) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = buf; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(out); s.start(t); s.stop(t + d); }
