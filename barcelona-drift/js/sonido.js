// Todo el sonido se genera aquí (sin archivos): motores, derrape, sirena, avisos y una rumba electrónica con palmas.
export class Sound {
  constructor() { this.on = true; this.mus = true; }
  start() {
    if (this.x) { this.x.resume?.(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; let x; try { x = this.x = new X(); } catch { return; }
    const g = v => { const q = x.createGain(); q.gain.value = v; return q; }; this.out = g(this.on ? .8 : 0); const cp = x.createDynamicsCompressor(); this.out.connect(cp).connect(x.destination); this.fx = g(1); this.fx.connect(this.out); this.mg = g(this.mus ? .34 : 0); this.mg.connect(this.out);
    const nb = this.nb = x.createBuffer(1, x.sampleRate * 2, x.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loop = (f, q, t = 'bandpass') => { const s = x.createBufferSource(); s.buffer = nb; s.loop = true; const b = x.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; const k = g(0); s.connect(b).connect(k).connect(this.fx); s.start(); return { b, k }; };
    this.skid = loop(1500, 3.5); this.skid2 = loop(2600, 6); this.wind = loop(500, .6); this.wat = loop(900, .5); this.tr = loop(130, .8); this.tr2 = loop(2300, 5); this.mu = loop(430, 4); this.mu2 = loop(980, 5);
    this.o1 = x.createOscillator(); this.o2 = x.createOscillator(); this.o1.type = 'sawtooth'; this.o2.type = 'square'; this.ef = x.createBiquadFilter(); this.ef.type = 'lowpass'; this.eg = g(0); const m2 = g(.4); this.o1.connect(this.ef); this.o2.connect(m2).connect(this.ef); this.ef.connect(this.eg).connect(this.fx); this.o1.start(); this.o2.start();
    this.so = x.createOscillator(); this.so.type = 'triangle'; this.sg = g(0); this.so.connect(this.sg).connect(this.fx); this.so.start(); this.bt = x.currentTime + .1; this.st = 0; this.crash = x.createWaveShaper();
  }
  mute(on) { this.on = on; if (this.x) this.out.gain.setTargetAtTime(on && !this.pausedAd ? .8 : 0, this.x.currentTime, .05); }
  music(on) { this.mus = on; if (this.x) this.mg.gain.setTargetAtTime(on ? .34 : 0, this.x.currentTime, .1); }
  engine(id, sp, thr, drift, nitro, water, dt) {
    const x = this.x; if (!x || x.state !== 'running') return; const t = x.currentTime, S = (p, v, k = .06) => p.setTargetAtTime(v, t, k); if (!id) { S(this.eg.gain, 0); S(this.skid.k.gain, 0); S(this.skid2.k.gain, 0); S(this.wind.k.gain, 0); S(this.wat.k.gain, 0); return; }
    const E = { gat: [150, 21, .05, 'triangle'], cotorra: [210, 25, .042, 'triangle'], senglar: [84, 12, .075, 'sawtooth'], tauro: [116, 15, .065, 'sawtooth'], ratpenat: [128, 19, .055, 'sawtooth'], drac: [70, 11.5, .085, 'sawtooth'] }[id] || [150, 21, .05, 'triangle'], f = (E[0] + sp * E[1]) * (nitro ? 1.2 : 1) * (thr ? 1.03 : 1); if (this.o1.type !== E[3]) this.o1.type = E[3];
    S(this.o1.frequency, f, .05); S(this.o2.frequency, f * .5, .05); S(this.ef.frequency, 260 + sp * 42 + (thr ? 700 : 0) + (nitro ? 1800 : 0)); S(this.eg.gain, E[2] * (.45 + (thr ? .55 : 0))); S(this.skid.k.gain, water ? 0 : drift * .13); S(this.skid2.k.gain, water ? 0 : drift * .06); S(this.skid.b.frequency, 1050 + sp * 28 + Math.sin(t * 9) * 90); S(this.wind.k.gain, Math.min(.12, sp * sp * .00009) + (nitro ? .08 : 0)); S(this.wat.k.gain, water ? Math.min(.16, .03 + sp * .006 + drift * .06) : 0);
  }
  /** Retumbo del tren y el aire que empuja. */
  train(k, v) { const x = this.x; if (!x) return; const t = x.currentTime; this.tr.k.gain.setTargetAtTime(k * (.10 + v * .012), t, .12); this.tr2.k.gain.setTargetAtTime(k * v * .004, t, .12); this.tr.b.frequency.setTargetAtTime(90 + v * 7, t, .1); }
  /** Murmullo de terraza: voces que suben y bajan. */
  murmur(k) { const x = this.x; if (!x) return; const t = x.currentTime, m = .6 + .4 * Math.sin(t * 5.1) * Math.sin(t * 1.7); this.mu.k.gain.setTargetAtTime(k * .075 * m, t, .08); this.mu2.k.gain.setTargetAtTime(k * .045 * (1.2 - m), t, .08); this.mu.b.frequency.setTargetAtTime(430 + Math.sin(t * 3.3) * 120, t, .06); this.mu2.b.frequency.setTargetAtTime(980 + Math.sin(t * 4.7) * 260, t, .06); }
  trainHorn() { for (const f of [311, 370, 466]) this.tone(f, .75, .07, 'sawtooth', f * .985); }
  siren(v) { if (!this.x) return; const t = this.x.currentTime; this.sg.gain.setTargetAtTime(v * .07, t, .15); this.so.frequency.setTargetAtTime(Math.sin(t * 2.6) > 0 ? 960 : 720, t, .02); }
  tone(f, d, v = .12, ty = 'triangle', to = f, w = 0, dst = this.fx) { const x = this.x; if (!x) return; const t = (w > 1e3 ? 0 : x.currentTime) + w, o = x.createOscillator(), g = x.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g).connect(dst); o.start(t); o.stop(t + d + .02); }
  noise(d, v, f, q = 1, w = 0, ty = 'bandpass', dst = this.fx) { const x = this.x; if (!x) return; const t = x.currentTime + w, s = x.createBufferSource(), b = x.createBiquadFilter(), g = x.createGain(); s.buffer = this.nb; b.type = ty; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + d); s.connect(b).connect(g).connect(dst); s.start(t, Math.random()); s.stop(t + d); }
  coin(n = 0) { this.tone(880 * 1.0595 ** Math.min(12, n), .09, .07, 'square'); this.tone(1320 * 1.0595 ** Math.min(12, n), .22, .07, 'square', undefined, .06); }
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => { this.tone(f, .4, .1, 'triangle', f, i * .085); this.tone(f / 2, .4, .05, 'square', f / 2, i * .085); }); }
  ding(boss) { if (boss) { this.tone(740, .09, .10, 'square', 740); this.tone(988, .16, .10, 'square', 988, .10); } else { this.tone(1047, .12, .09, 'triangle'); this.tone(1568, .22, .08, 'triangle', 1568, .09); } }
  grunt() { const f = 170 + Math.random() * 130; this.tone(f, .13, .10, 'sawtooth', f * 1.35); this.tone(f * 1.2, .16, .10, 'sawtooth', f * .8, .15); }
  wings(d = 0) { for (let i = 0; i < 9; i++) this.noise(.05, .10 * Math.max(.2, 1 - d / 40), 900 + Math.random() * 700, 1.4, i * .055 + Math.random() * .03); }
  oink() { const f = 95 + Math.random() * 40; for (let i = 0; i < 3; i++) { this.tone(f, .09, .12, 'sawtooth', f * .7, i * .11); this.noise(.08, .10, 420, 2, i * .11); } }
  printer() { for (let i = 0; i < 9; i++) this.noise(.05, .13, 2600 + (i % 3) * 500, 3, i * .085); this.tone(1319, .3, .09, 'triangle', 1319, .85); }
  bad() { [330, 294, 247, 196].forEach((f, i) => this.tone(f, .32, .12, 'sawtooth', f * .97, i * .15)); }
  hit(k) { this.noise(.28, .25 + k * .3, 420, .6, 0, 'lowpass'); this.noise(.16, .16 * k, 2600, 1.5); this.tone(110, .2, .22 * k, 'sine', 45); }
  pop() { this.noise(.12, .2, 1800, 1); this.tone(300, .1, .1, 'square', 120); }
  boost() { this.noise(.7, .22, 900, .7); this.tone(140, .5, .1, 'sawtooth', 420); }
  shutter() { this.noise(.05, .3, 3200, 1.2); this.noise(.07, .24, 1700, 1.1, .09); this.tone(1568, .25, .05, 'triangle', undefined, .16); }
  splash() { this.noise(.7, .35, 700, .5, 0, 'lowpass'); this.noise(.4, .16, 2400, .8, .05); }
  evolve() { for (let i = 0; i < 14; i++) this.tone(220 * 2 ** (i / 7), .16, .06 + i * .004, 'sawtooth', 230 * 2 ** (i / 7), i * .1); this.noise(1.5, .1, 3000, .5); [523, 659, 784, 1047].forEach(f => this.tone(f, 1.5, .09, 'triangle', f, 1.5)); this.noise(.8, .4, 200, .5, 1.5, 'lowpass'); }
  beep(big) { const f = big ? 262 : 392 + Math.random() * 60; for (const w of big ? [0] : [0, .16]) { this.tone(f, big ? .5 : .11, .06, 'square', f, w); this.tone(f * 1.26, big ? .5 : .11, .05, 'square', f * 1.26, w); } }
  whistle() { this.tone(2300, .16, .10, 'square', 2500); this.tone(2300, .34, .10, 'square', 2450, .20); this.noise(.5, .05, 2400, 4); }
  shutter() { this.noise(.05, .3, 3200, 2); this.noise(.08, .24, 1800, 2, .07); }
  zoom() { this.tone(150, .7, .10, 'sawtooth', 95); this.tone(301, .6, .05, 'square', 190); this.noise(.5, .10, 700, .8); }
  /** Voz de cada bestia: curva de tono con dos formantes. */
  /** Bocinas que se ganan subiendo de nivel. */
  bell(k) {
    const x = this.x; if (!x) return; const T = (f, d, g, w, to, at = 0) => setTimeout(() => this.tone(f, d, g, w, to), at * 1000);
    if (k === 'campana') { for (const [f, g] of [[523, .16], [1318, .09], [2090, .05]]) { T(f, 1.4, g, 'sine'); T(f * .84, 1.6, g, 'sine', undefined, .32); } } else if (k === 'vaixell') { for (const f of [98, 123, 147]) T(f, 1.5, .12, 'sawtooth', f * .97); } else if (k === 'vuit') [523, 659, 784, 1047, 784, 1047].forEach((f, i) => T(f, .09, .07, 'square', undefined, i * .085));
    else if (k === 'grall') [587, 698, 784, 880, 784, 698, 880].forEach((f, i) => { T(f, .16, .06, 'sawtooth', undefined, i * .13); T(f * 2.01, .16, .025, 'square', undefined, i * .13); }); else if (k === 'sirena') [660, 880, 660, 880].forEach((f, i) => T(f, .30, .08, 'triangle', undefined, i * .30)); else if (k === 'gavina') [0, .28, .50, .68].forEach(a => T(1700, .22, .07, 'sawtooth', 900, a));
  }
  horn(id) {
    if (this.alt) return this.bell(this.alt); const x = this.x; if (!x) return; const t = x.currentTime, V = { gat: [[0, 430], [.12, 760], [.3, 690], [.62, 380]], gavina: [[0, 900], [.10, 1650], [.24, 1250], [.32, 1750], [.46, 1200], [.54, 1700], [.74, 1050]], cotorra: [[0, 1500], [.07, 2300], [.13, 1300], [.2, 2500], [.3, 1500]], senglar: [[0, 105], [.09, 170], [.16, 90], [.26, 190], [.46, 80]], tauro: [[0, 60], [.3, 92], [.75, 46]], ratpenat: [[0, 2600], [.08, 3900], [.16, 2500], [.24, 4200], [.34, 2700]], drac: [[0, 70], [.16, 150], [.55, 120], [1.1, 44]] , colom: [[0, 300], [.12, 420], [.26, 330], [.42, 460], [.62, 290]], rata: [[0, 2100], [.05, 2800], [.11, 2200], [.17, 3000], [.26, 1900]], goril: [[0, 90], [.10, 150], [.20, 95], [.32, 170], [.60, 70]], fenix: [[0, 700], [.18, 1700], [.40, 1500], [.85, 620]] }[id] || [[0, 400], [.3, 300]], d = V.at(-1)[0];
    const o = x.createOscillator(), g = x.createGain(), L = x.createOscillator(), lg = x.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(V[0][1], t); for (const [a, f] of V.slice(1)) o.frequency.linearRampToValueAtTime(f, t + a); L.frequency.value = id === 'drac' || id === 'senglar' ? 31 : 7; lg.gain.value = V[0][1] * (id === 'drac' ? .35 : id === 'senglar' ? .25 : .03); L.connect(lg).connect(o.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(id === 'ratpenat' || id === 'cotorra' ? .09 : .3, t + .04); g.gain.setValueAtTime(id === 'ratpenat' || id === 'cotorra' ? .08 : .26, t + d * .6); g.gain.exponentialRampToValueAtTime(.001, t + d + .06); for (const [f, q] of id === 'drac' || id === 'tauro' ? [[260, 1.2], [800, 2]] : [[900, 1.6], [2100, 2.5]]) { const b = x.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; o.connect(b).connect(g); } g.connect(this.fx); o.start(t); L.start(t); o.stop(t + d + .1); L.stop(t + d + .1); if (id === 'drac' || id === 'tauro') this.noise(d, .2, 420, .8);
  }
  trick(n = 0) { this.noise(.22, .16, 2400, 1.2); this.tone(520 * 1.12 ** n, .12, .07, 'triangle', 900 * 1.12 ** n); } land() { this.noise(.14, .22, 320, .7, 0, 'lowpass'); this.tone(90, .12, .16, 'sine', 50); } click() { this.tone(700, .05, .05, 'square', 900); }
  beat() {                         // rumba electrónica: cadencia andaluza a 104 ppm
    const x = this.x; if (!x || !this.mus || x.state !== 'running') return; const q = 60 / 104 / 4; if (this.bt < x.currentTime - .5) this.bt = x.currentTime + .05;
    while (this.bt < x.currentTime + .25) {
      const s = this.st % 16, bar = (this.st / 16 | 0), w = this.bt - x.currentTime, ch = [[220, 261.6, 329.6], [196, 246.9, 293.7], [174.6, 220, 261.6], [164.8, 207.7, 246.9]][bar % 4], big = bar % 16 >= 4, m = this.mg;
      if (big && s % 4 === 0) { this.tone(130, .22, .5, 'sine', 42, w, m); } if (big && (s === 3 || s === 6 || s === 11 || s === 14)) this.noise(.1, .22, 1900, .9, w, 'bandpass', m);
      if ([0, 3, 6, 8, 11, 14].includes(s)) { this.noise(.045, .3, 1350, 2.2, w, 'bandpass', m); this.noise(.05, .22, 2300, 2, w + .012, 'bandpass', m); } this.noise(.03, s % 2 ? .05 : .1, 7500, 1, w, 'highpass', m);
      if ([0, 3, 6, 10, 12].includes(s)) this.tone(ch[0] / 2 * (s === 10 ? 1.5 : 1), .24, .3, 'triangle', undefined, w, m); if ([0, 2, 3, 6, 7, 10, 11, 14].includes(s)) ch.forEach((f, i) => this.tone(f * 2, .16, .05, 'sawtooth', f * 1.995, w + i * .009 * (s % 3 ? 1 : -1) + (s % 3 ? 0 : .02), m));
      if (bar % 8 >= 4 && [0, 3, 4, 6, 8, 10, 12, 15].includes(s)) { const sc = [440, 466.2, 554.4, 587.3, 659.3, 698.5, 784, 880]; this.tone(sc[(bar * 5 + s * 3 + (bar % 3) * s) % 8], .22, .08, 'square', undefined, w, m); } this.bt += q; this.st++;
    }
  }
}
