// La historia: repartes para TOTJA («tot ja», todo ya), una empresa inventada. El jefe escribe al móvil, la comida se enfría,
// cada turno acaba en una nómina que casi no deja nada… hasta que los repartidores montan su propia cooperativa.
import * as THREE from 'three';
import { t, any, eur, lang } from './textos.js';
import { Rider, CHARS, outlineMat, toon } from './gente.js';
import { build , algun } from './vehiculos.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { a = (a + Math.PI) % (Math.PI * 2); return a < 0 ? a + Math.PI : a - Math.PI; };
// pedidos por turno y comisión de la app en cada uno; tras el sexto la cooperativa es vuestra y no hay comisión
export const TURNOS = [2, 3, 3, 4, 1, 4], COMISION = [.25, .25, .30, .35, .35, .40], COOP = 6;
export const turnoLen = s => s < COOP ? TURNOS[s] : 5;
export const HDEF = { s: 0, n: 0, g: 0, tip: 0, com: 0, mu: 0, q: 0, sec: 0, st: 0, tot: 0, pap: 0, vd: 0 };
export const BLOC = 3;            // lonas de Voltor Capital que hay que pintar para que tu bloque no se venda

export class Story {
  constructor(G) { this.G = G; this.h = G.S.h = { ...HDEF, ...(G.S.h || {}) }; this.Q = []; this.w = 0; this.idle = 0; this.rc = 0; this.last = {}; this.qt = 0; }
  get coop() { return this.h.s >= COOP; }
  get com() { return this.coop ? 0 : COMISION[this.h.s]; }
  get finale() { return this.h.s === 4; }          // el quinto «turno» es la caravana: una salida de todos los repartidores
  mate(i = 0) { const L = ['julia', 'samir', 'vera', 'nil'].filter(k => k !== this.G.S.ch); return L[i % L.length]; }
  /** Un mensaje al móvil. who: 'quim' (el jefe) o un compañero. Nunca más de dos en cola. */
  say(k, { who = 'quim', a = [], d = 0, max = 4.4, force } = {}) { if (!force && this.Q.length > 1) return; const n = this.last[k] = (this.last[k] ?? -1) + 1; this.Q.push({ who, s: any(k, n, ...a), d, max, force, old: 0 }); }
  /** Tu casero: un fondo que también es dueño de TOTJA. */
  land(k, o) { this.say(k, { ...o, who: 'voltor' }); }
  get rent() { const h = this.h; return h.vd >= BLOC || h.s < 1 ? 0 : clamp(Math.round((h.g + h.tip - h.com) * .2 / 10) * 10, 0, 900); }
  painted() { const h = this.h; h.vd++; if (h.vd < BLOC) this.land('v_' + h.vd, { d: 3, max: 6, force: 1 }); else if (h.vd === BLOC) { this.say('v_fi', { who: this.mate(), d: 2.5, max: 7, force: 1 }); this.land('v_ko', { d: 2, max: 6, force: 1 }); this.G.happy(1); } else if (Math.random() < .5) this.land('v_mes', { d: 3 }); this.G.keep(); return h.vd; }
  boss(k, o) { if (this.coop) { if (k !== 'q_ok5' && k !== 'q_frio') return; return this.say('c_' + k.slice(2), { ...o, who: this.mate(this.h.n) }); } this.say(k, o); }
  step(dt) {
    const G = this.G; if (!G.S.k.tut) return; if (!G.busy()) this.h.sec += dt;      // durante los tres primeros pasos no llama nadie
    this.qt -= dt; if (this.w > 0) { if ((this.w -= dt) <= 0) { G.ui.msg(null); this.gap = .5; } } for (const m of this.Q) m.old += dt; this.Q = this.Q.filter(m => m.force || m.old < m.d + 5); if (this.w <= 0 && (this.gap = (this.gap || 0) - dt) <= 0 && this.Q.length) { const m = this.Q[0]; if ((m.d -= dt) <= 0) { this.Q.shift(); this.w = Math.max(3, Math.min(m.max, 1.6 + m.s.length * .055)); G.ui.msg({ who: m.who, n: m.who === 'quim' ? 'Quim · TOTJA' : m.who === 'voltor' ? t('vNom') : m.who[0].toUpperCase() + m.who.slice(1), s: m.s }); G.snd.ding(m.who === 'quim'); } }
    if (G.S.k.jobs && !G.jobs.cur && !G.ev.run) { if ((this.idle += dt) > 55) { this.idle = -40; this.boss('q_idle'); } } else this.idle = 0;
  }
  hello() { if (!this.h.hi) { this.h.hi = 1; this.say('q_hola', { d: 1.2, max: 6 }); } else if (this.coop) this.say('c_hola', { who: this.mate(), d: 1.5 }); else this.say('q_vuelta', { d: 1.5 }); }
  // ---------- sucesos de un pedido ----------
  start(j) { this.idle = 0; j.m1 = j.m2 = 0; if (j.k === 'd') this.boss(this.h.tot ? 'q_ped' : 'q_ped1', { a: [j.dish, j.n], d: .7 }); }
  heat(j) { if (!j.m1 && j.heat < .5) { j.m1 = 1; this.boss('q_tib'); } if (!j.m2 && j.heat < .22) { j.m2 = 1; this.boss('q_gel'); } }
  chase() { if (this.G.jobs.cur) this.boss('q_poli', { d: .8 }); }
  crash() { if (this.G.jobs.cur?.k === 'd' && this.qt < -9) { this.qt = 0; this.boss('q_golpe'); } }
  sea() { if (this.qt < -25) { this.qt = 0; this.boss('q_mar', { d: .6 }); } }
  /** Reparto cobrado. Devuelve lo que queda tras la comisión y las estrellas. */
  paid(base, tip, heat) {
    const h = this.h, st = heat > .55 ? 5 : heat > .33 ? 4 : heat > .14 ? 3 : 2, k = 1 + Math.min(.5, this.rc * .1); this.rc++; const net = Math.round(base * k + tip), gross = Math.round((base * k) / (1 - this.com)); h.n++; h.tot++; h.g += gross; h.com += gross - Math.round(base * k); h.tip += tip; h.st += st;
    if (h.n < turnoLen(h.s) || Math.random() < .5) this.boss(st > 4 ? 'q_ok5' : 'q_ok', { d: 1.4 }); if (h.n >= turnoLen(h.s)) this.close = 3.2; return { net, st, rc: this.rc };
  }
  cold() { this.rc = 0; this.boss('q_frio', { d: .8 }); const v = Math.min(this.G.S.eur, 40); if (!this.coop && v > 0) { this.G.earn(-v); this.h.mu += v; } return v; }
  fine(v) { this.h.mu += v; this.rc = 0; this.boss('q_multa', { d: 1.6 }); }
  complain() { this.h.q++; }
  /** La caravana llegó a la plaza: todos juntos */
  rolled(n) { const h = this.h; h.s++; h.n = h.g = h.tip = h.com = h.mu = h.q = h.sec = h.st = 0; this.rc = 0; this.say('h5', { who: this.mate(), a: [n], d: 3, max: 7, force: 1 }); this.say('q_huelga', { d: 1, max: 5, force: 1 }); this.G.keep(); }
  /** Fin de turno: nómina, plus y el siguiente capítulo de la historia */
  tick(dt) { if (this.close > 0 && !this.G.busy() && (this.close -= dt) <= 0) this.endShift(); }
  endShift() {
    const h = this.h, G = this.G, q = this.coop ? 0 : Math.min(200, h.q * 15), rent = this.rent, plus = 750 + Math.min(h.s, 12) * 150, left = Math.max(0, h.g + h.tip - h.com - h.mu - q - rent), hrs = h.sec / 840 * 24, n = h.s + 1; if (q + rent) G.earn(-Math.min(q + rent, G.S.eur)); G.earn(plus);
    G.ui.slip({ coop: this.coop, n, rows: [[t('s_ped', h.n), h.g], [t('s_tip'), h.tip], this.com && [t('s_com', Math.round(this.com * 100)), -h.com], h.mu && [t('s_mul'), -h.mu], q && [t('s_que', h.q), -q], rent && [t('s_llo'), -rent], !rent && h.vd >= BLOC && [t('s_llo'), 0]].filter(Boolean), left, plus, hrs: `${hrs | 0} h ${String(hrs * 60 % 60 | 0).padStart(2, '0')} min`, st: (h.st / Math.max(1, h.n)).toFixed(1).replace('.', lang() === 'en' ? '.' : ',') }); G.snd.printer?.();
    const cap = 'h' + n; h.s++; h.n = h.g = h.tip = h.com = h.mu = h.q = h.sec = h.st = 0; if (n === 2) G.S.k.pap = 1; if (n < COOP) this.say(cap, { who: this.mate(n - 1), d: 3.5, max: 7, force: 1 }); if (n < 4) this.land('v0' + n, { d: 2.5, max: 6.5, force: 1 }); if (n === COOP) { this.Q = []; this.say('h6', { who: this.mate(), d: 2, max: 7, force: 1 }); this.say('q_curro', { d: 5, max: 6, force: 1 }); G.found(); } G.keep();
  }
}

// ---------- mochila de reparto: la comida se ve enfriar en su piloto de luces ----------
const logoT = {}; function logo(coop) {
  if (logoT[coop]) return logoT[coop]; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = coop ? '#fff3dc' : '#6a35ff'; x.fillRect(0, 0, 256, 256); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  if (coop) { for (let i = 0; i < 4; i++) { x.fillStyle = ['#ff5436', '#ffc21a', '#18b7b0', '#6a35ff'][i]; x.fillRect(0, 196 + i * 15, 256, 15); } x.fillStyle = '#170f22'; x.font = '400 60px Bowlby,sans-serif'; x.fillText('VOLEM', 128, 64); x.fillText('RODAR', 128, 126); }
  else { x.fillStyle = '#c6ff2e'; x.beginPath(); x.arc(128, 262, 92, Math.PI, 0); x.fill(); x.fillStyle = '#fff'; x.font = '400 66px Bowlby,sans-serif'; x.fillText('TOTJA', 128, 78); x.strokeStyle = '#fff'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(66, 124); x.quadraticCurveTo(128, 158, 190, 124); x.stroke(); }
  const q = new THREE.CanvasTexture(c); q.colorSpace = THREE.SRGBColorSpace; q.anisotropy = 4; return logoT[coop] = q;
}
let BG; const bagGeo = () => {        // cubo de cantos redondos: box muy subdividida proyectada sobre un cubo con radio
  if (BG) return BG; const W = .17, H = .19, D = .125, R = .035, g = new THREE.BoxGeometry(W * 2, H * 2, D * 2, 8, 8, 8), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.set(clamp(v.x, -W + R, W - R), clamp(v.y, -H + R, H - R), clamp(v.z, -D + R, D - R)); v.sub(q); if (v.lengthSq() < 1e-9) v.set(0, 0, 1); v.normalize(); n.setXYZ(i, v.x, v.y, v.z); q.addScaledVector(v, R); p.setXYZ(i, q.x, q.y, q.z); } return BG = g;
};
export class Bag {
  constructor(rider, coop = false) {
    const g = this.g = new THREE.Group(), geo = bagGeo(), col = coop ? 0xfff3dc : 0x6a35ff, m = toon(new THREE.MeshToonMaterial({ color: col }), .5), b = new THREE.Mesh(geo, m), o = new THREE.Mesh(geo, outlineMat(1.1)), lid = new THREE.Mesh(geo, toon(new THREE.MeshToonMaterial({ color: coop ? 0x18b7b0 : 0x4a1fc4 }), .5)), face = new THREE.Mesh(new THREE.PlaneGeometry(.285, .285), toon(new THREE.MeshToonMaterial({ map: logo(coop) }), .2)); lid.scale.set(1.035, .2, 1.035); lid.position.y = .165; face.rotation.y = Math.PI; face.position.set(0, -.03, -.1262); b.castShadow = true; g.add(o, b, lid, face);
    this.leds = [0, 1, 2, 3, 4].map(i => { const l = new THREE.Mesh(new THREE.BoxGeometry(.050, .032, .014), new THREE.MeshBasicMaterial({ color: 0x333333 })); l.position.set(-(i - 2) * .058, .166, -.131); g.add(l); return l; });
    const st = new THREE.Mesh(new THREE.TorusGeometry(.125, .014, 6, 18), m); for (const s of [-1, 1]) { const q = st.clone(); q.scale.set(.55, 1.25, 1); q.rotation.y = Math.PI / 2; q.position.set(s * .095, .03, .135); g.add(q); } g.position.set(0, .27, -.245); g.rotation.x = -.05; rider.torso.add(g); this.r = rider; this.c = new THREE.Color(); this.set(null, 0);
  }
  /** h: temperatura 0–1, o null si va vacía */
  set(h, tm) { this.leds.forEach((l, i) => { const on = h != null && h * 5 > i, bl = h != null && h < .25 && Math.sin(tm * 14) > 0; if (h == null) this.c.set(0x2c2440); else if (on || (bl && i === 0)) this.c.setHSL(h > .5 ? .06 + (1 - h) * .1 : .12 + (.5 - h) * .9, 1, .55).multiplyScalar(2.2); else this.c.set(0x17101f); l.material.color.copy(this.c); }); }
}

// ---------- compañeros que te siguen: el turista en su propio patinete o la caravana entera ----------
// puesto de cada uno: metros por detrás (o por delante) y a un lado. Nadie entre la cámara y tú
const SLOT = [[.7, -1.7], [.9, 1.8], [1.5, -1.9], [-2.4, 1.2], [-4.4, -1.3], [2.0, 3.3], [-6.8, .8], [1.6, -3.5]];
export class Convoy {
  constructor(G) { this.G = G; this.L = []; this.tr = []; this.s = 0; }
  add(who, o = {}) {
    const G = this.G, r = o.rider || new Rider(who), v = build(algun(), 1, o.col ?? null, false); r.g.parent?.remove(r.g); v.remove(v.userData.glow); v.userData.floats.visible = false; r.g.position.set(0, 0, 0); r.g.rotation.set(0, 0, 0); v.add(r.g); v.rotation.order = 'YXZ'; G.scene.add(v); const i = this.L.length, bg = o.bag ? new Bag(r, false) : null; this.L.push({ r, v, bg, sp: 0, d: 34 + i * 2, want: SLOT[o.many ? 1 + i % 7 : 0][0], off: SLOT[o.many ? 1 + i % 7 : 0][1], sl: 0, a: null, ph: Math.random() * 9, gone: 0 }); return this.L.at(-1);
  }
  clear(bye = true) { for (const f of this.L) if (bye) f.gone = f.gone || .01; else this.G.scene.remove(f.v); if (!bye) this.L = []; }
  step(dt, tm) {
    const { P, C, ground } = this.G, tr = this.tr; if (!this.L.length) { tr.length = 0; this.s = 0; return; } const l = tr.at(-1), dd = l ? Math.hypot(P.x - l.x, P.z - l.z) : 0;
    if (!l) { for (let i = 60; i >= 0; i--) tr.push({ x: P.x - Math.sin(P.psi) * i, z: P.z - Math.cos(P.psi) * i, s: -i, b: 0 }); } else if (dd > 40) { tr.length = 0; return; } else if (dd > .6) { this.s += dd; tr.push({ x: P.x, z: P.z, s: this.s, b: P.dr ? P.beta * P.dd : 0 }); if (tr.length > 420) tr.shift(); } const head = this.s + (l ? Math.min(dd, .6) : 0); P.vx = Math.sin(P.phi) * P.v; P.vz = Math.cos(P.phi) * P.v;
    for (const f of [...this.L]) {
      if (f.gone) { f.gone += dt; f.want += dt * 9; if (f.gone > 4) { this.G.scene.remove(f.v); this.L.splice(this.L.indexOf(f), 1); continue; } } f.d += (f.want - f.d) * Math.min(1, dt * 1.6); let s = head - f.d, i = tr.length - 1; while (i > 0 && tr[i].s > s) i--; const a = tr[i], b = tr[Math.min(i + 1, tr.length - 1)], k = b.s > a.s ? clamp((s - a.s) / (b.s - a.s), 0, 1) : 0, dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz); f.dir = L > .01 ? Math.atan2(dx, dz) : f.dir ?? P.psi; if (f.a == null) f.a = f.dir; const da = wrap(f.dir - f.a); f.a += da * Math.min(1, dt * 9);
      const fw = Math.max(0, -f.d), ps = P.dr ? P.phi : P.psi; if (fw) f.dir = ps; let x = a.x + dx * k + Math.cos(f.a) * f.off + Math.sin(ps) * fw, z = a.z + dz * k - Math.sin(f.a) * f.off + Math.cos(ps) * fw; if (f.x != null) { const q = Math.min(1, dt * 7), gx = x - f.x - P.vx * dt, gz = z - f.z - P.vz * dt; x = f.x + P.vx * dt + gx * q; z = f.z + P.vz * dt + gz * q; } const h = C.hit(x, z, .3); if (h) { x = h.x; z = h.z; } const v = Math.hypot(x - (f.x ?? x), z - (f.z ?? z)) / Math.max(dt, .001); f.sp += (Math.min(v, 30) - f.sp) * Math.min(1, dt * 6); f.x = x; f.z = z; f.b = (f.b || 0) + ((a.b || 0) - (f.b || 0)) * Math.min(1, dt * 7); f.sl += (clamp(da * 3, -.5, .5) - f.sl) * Math.min(1, dt * 6); const y = ground(x, z), s1 = Math.sin(f.a), c1 = Math.cos(f.a), pit = Math.atan2(ground(x - s1 * .6, z - c1 * .6) - ground(x + s1 * .6, z + c1 * .6), 1.2), dr = Math.abs(f.b) > .15 ? clamp(f.b * 1.5, -1, 1) : 0;
      const U = f.v, S = U.userData; U.position.set(x, y, z); U.rotation.set(pit, f.a + f.b, -f.sl * .5 + dr * .28); S.steer(-f.b * .7 + f.sl * .4); for (const w of S.wheels) w.w.rotation.x += f.sp * dt / S.r; S.anim.forEach(q => q(tm + f.ph, f.sp, f.sl, !!dr, false)); f.r.ride(S.seat, { lean: f.sl * .6, crouch: .25, drift: dr, t: tm + f.ph, sp: f.sp }); f.bg?.set(null, tm);
    }
  }
}

// ---------- bocadillos de los peatones ----------
const txT = new Map(); function bubble(s, mad) {
  const k = mad + s; if (txT.has(k)) return txT.get(k); const c = document.createElement('canvas'), x = c.getContext('2d'), f = '900 34px Rubik,sans-serif'; x.font = f; const w = Math.ceil(x.measureText(s).width) + 44; c.width = w; c.height = 84; x.font = f; x.lineJoin = 'round'; x.fillStyle = mad ? '#fff6e4' : '#c6ff2e'; x.strokeStyle = '#170f22'; x.lineWidth = 7; x.beginPath(); x.roundRect(5, 5, w - 10, 54, 20); x.stroke(); x.beginPath(); x.moveTo(w / 2 - 12, 56); x.lineTo(w / 2 + 2, 79); x.lineTo(w / 2 + 16, 56); x.closePath(); x.stroke(); x.fill(); x.beginPath(); x.roundRect(5, 5, w - 10, 54, 20); x.fill(); x.fillStyle = mad ? '#d2321a' : '#170f22'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, 33);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.userData = { a: w / 84 }; if (txT.size > 40) { const [k0, t0] = txT.entries().next().value; t0.dispose(); txT.delete(k0); } txT.set(k, t); return t;
}
export class Bubbles {
  constructor(scene, n = 8) { this.L = Array.from({ length: n }, () => { const o = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false, fog: false, toneMapped: false })); o.visible = false; o.renderOrder = 8; o.center.set(.5, 0); o.userData.sub = 1; scene.add(o); return { o, t: 0 }; }); this.n = 0; }
  show(p, s, mad = true) { const b = this.L.find(q => q.t <= 0) || this.L.reduce((a, q) => q.t < a.t ? q : a); b.p = p; b.t = 1.9; b.o.material.map = bubble(s, mad); b.o.material.needsUpdate = true; b.a = b.o.material.map.userData.a; }
  step(dt, cam, h) { for (const b of this.L) { if (b.t <= 0) { b.o.visible = false; continue; } b.t -= dt; const p = b.p, d = Math.hypot(p.x - cam.position.x, p.z - cam.position.z), k = Math.min(1, (1.9 - b.t) * 7), e = k < 1 ? k * (1.6 - .6 * k) : 1, q = clamp(d * .066, .52, 2.6) * e; if (p.x > 1e8) { b.t = 0; continue; } b.o.visible = true; b.o.position.set(p.x, (p.my ?? h(p.x, p.z)) + 2.0 + (1.9 - b.t) * .12, p.z); b.o.scale.set(q * b.a, q, 1); b.o.material.opacity = Math.min(1, b.t * 4); } }
}
