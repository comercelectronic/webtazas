// La gente que rueda contigo: jugadores de verdad (llegan por xarxa.js) y, cuando no hay bastantes, la colla que pone el juego.
// La colla se distingue siempre: etiqueta lila y sin punto verde. Nunca se hace pasar por nadie real.
import * as THREE from 'three';
import { VEH, PAINTS } from './datos.js';
import { RARE } from './progres.js';
import { build, need, hasBeast, algun, free } from './vehiculos.js';
import { poseGeo } from './vida.js';
import { CHARS, toon, outlineMat } from './gente.js';
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
export const EMO = ['👋', '😂', '🔥', '👏', '😱', '❤️', '🤘', '🛴'];
const NOMS = ['Laia', 'Pau', 'Nour', 'Biel', 'Aya', 'Marc', 'Ona', 'Izan', 'Júlia', 'Omar', 'Mei', 'Arnau', 'Irene', 'Yusuf'], PNJ = [['gat', 1, 0, 'julia'], ['gat', 2, 3, 'samir'], ['cotorra', 1, 0, 'vera'], ['colom', 1, 5, 'nil'], ['tauro', 1, 0, 'samir'], ['cotorra', 2, 0, 'julia'], ['gat', 3, 0, 'vera'], ['senglar', 1, 0, 'nil'], ['gat', 1, 8, 'samir'], ['tauro', 2, 0, 'vera'], ['senglar', 2, 0, 'julia'], ['gat', 2, 6, 'nil'], ['colom', 1, 0, 'vera'], ['colom', 2, 4, 'samir']];
// ---------- modelo ligero: patinete y piloto fundidos en una sola malla de color por vértice ----------
const GEO = {}, C0 = new THREE.Color(), V = new THREE.Vector3(), Nn = new THREE.Matrix3();
export function lite(id, f, col = 0, ch = 'nil') {
  const key = `${id}${f}|${col}|${ch}`; if (GEO[key]) return GEO[key]; const pt = RARE[col] || PAINTS[col] || null, v = build(id, f, pt, false), U = v.userData, pal = VEH[id].pal.map(c => new THREE.Color(c)), S = .031, cel = new Map(), P = [], N = [], K = [], W = [], I = [], dup = new Set();
  U.anim.forEach(q => q(.6, 7, 0, false, false)); v.updateMatrixWorld(true); v.remove(U.glow, U.floats); let mi = 0;
  v.traverse(m => {                                      // se juntan los vértices que caen en la misma celda de 3 cm: de 30.000 triángulos a unos 5.000
    if (!m.isMesh) return; mi++; const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, ix = g.index, mt = m.material, mos = !!mt.map, R = new Uint32Array(p.count); Nn.getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); const k = `${mi},${Math.round(V.x / S)},${Math.round(V.y / S)},${Math.round(V.z / S)}`; let j = cel.get(k); if (j === undefined) { cel.set(k, j = W.length); W.push(0); P.push(0, 0, 0); N.push(0, 0, 0); C0.copy(mos && RARE[col]?.t ? C0.set(RARE[col].c) : mos ? pal[Math.abs(Math.round(V.x / .07) * 7 + Math.round(V.y / .07) * 13 + Math.round(V.z / .07) * 5) % pal.length] : mt.color); if (mt.isMeshBasicMaterial) C0.multiplyScalar(.6); K.push(C0.r, C0.g, C0.b); } R[i] = j; W[j]++; P[j * 3] += V.x; P[j * 3 + 1] += V.y; P[j * 3 + 2] += V.z; V.fromBufferAttribute(n, i).applyMatrix3(Nn); N[j * 3] += V.x; N[j * 3 + 1] += V.y; N[j * 3 + 2] += V.z; }
    for (let i = 0; i < ix.count; i += 3) { const a = R[ix.getX(i)], b = R[ix.getX(i + 1)], c = R[ix.getX(i + 2)]; if (a === b || b === c || a === c) continue; const s = [a, b, c].sort((x, y) => x - y).join(); if (dup.has(s)) continue; dup.add(s); I.push(a, b, c); }
  });
  for (let j = 0; j < W.length; j++) { const l = Math.hypot(N[j * 3], N[j * 3 + 1], N[j * 3 + 2]) || 1; for (let q = 0; q < 3; q++) { P[j * 3 + q] /= W[j]; N[j * 3 + q] /= l; } }
  { const c = CHARS[ch] || CHARS.nil, kd = ch === 'julia' ? 'vera' : ch, g = poseGeo(kd, '_p', 'patinet'), p = g.attributes.position, n = g.attributes.normal, gr = g.attributes.gr, ix = g.index, o = W.length, T = [c.top, c.skin, c.hair, c.leg, c.shoe].map(h => new THREE.Color(h)), dy = U.seat.y - .165, dz = U.seat.z; for (let i = 0; i < p.count; i++) { W.push(1); P.push(p.getX(i), p.getY(i) + dy, p.getZ(i) + dz); N.push(n.getX(i), n.getY(i), n.getZ(i)); const q = T[Math.round(gr.getX(i))] || T[0]; K.push(q.r, q.g, q.b); } for (let i = 0; i < ix.count; i++) I.push(ix.getX(i) + o); }
  { const g = new THREE.BoxGeometry(.33, .37, .24).rotateX(.24).translate(0, 1.26 + U.seat.y - .165, U.seat.z - .37), p = g.attributes.position, n = g.attributes.normal, o = W.length; C0.set(0x6a35ff); for (let i = 0; i < p.count; i++) { W.push(1); P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); K.push(C0.r, C0.g, C0.b); } for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + o); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeBoundingSphere(); const rw = U.wheels.find(w => !w.fr).h.position; g.userData.rear = [rw.y, rw.z]; free(v); return GEO[key] = g;
}
// ---------- etiqueta con el nombre ----------
const TG = {}; function tag(n, real) {
  const k = n + real; if (TG[k]) return TG[k]; const c = document.createElement('canvas'), x = c.getContext('2d'), F = '800 34px Rubik, sans-serif'; x.font = F; const w = Math.ceil(x.measureText(n).width) + (real ? 74 : 44); c.width = w; c.height = 58; x.font = F; x.beginPath(); x.roundRect(4, 4, w - 8, 50, 25); x.fillStyle = real ? '#170f22' : '#7b5bd6'; x.fill(); x.lineWidth = 5; x.strokeStyle = real ? '#2fe08a' : '#170f22'; x.stroke(); if (real) { x.beginPath(); x.arc(30, 29, 9, 0, 7); x.fillStyle = '#2fe08a'; x.fill(); } x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(n, real ? 48 : 22, 31); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.userData = { a: w / 58 }; return TG[k] = t;
}
let mat = null, out = null;
class Avatar {
  constructor(scene, q) {
    mat ||= toon(new THREE.MeshToonMaterial({ vertexColors: true }), .5); out ||= outlineMat(1); const g = this.g = new THREE.Group(), t = this.t = new THREE.Group(); g.rotation.order = 'YXZ'; this.m = new THREE.Mesh(undefined, mat); this.o = q ? new THREE.Mesh(undefined, out) : null; this.m.castShadow = q > 0; t.add(this.m); if (this.o) t.add(this.o); g.add(t); this.s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: true, fog: false, toneMapped: false })); this.s.center.set(.5, 0); this.s.userData.sub = 1; scene.add(g, this.s); this.hide();
  }
  hide() { this.g.visible = this.s.visible = false; this.k = null; this.who = null; }
  look(j) { const k = j.lk.join(); if (this.k === k) return; if (!hasBeast(j.lk[0])) { need(j.lk[0]).catch(() => { }); if (this.k) return; } const lk = hasBeast(j.lk[0]) ? j.lk : [algun(), 1, j.lk[2], j.lk[3]], g = lite(...lk), [y, z] = g.userData.rear; this.k = lk === j.lk ? k : 'x'; this.m.geometry = g; if (this.o) this.o.geometry = g; this.t.position.set(0, y, z); this.m.position.set(0, -y, -z); this.o?.position.set(0, -y, -z); }
  put(j, y, cam, sl) {
    this.look(j); const g = this.g, d = Math.hypot(j.x - cam.x, j.z - cam.z); g.visible = d > 2.4 || j.real; g.position.set(j.x, y + (j.up || 0), j.z); g.rotation.set(sl || 0, j.a, -(j.l || 0)); this.t.rotation.x = -(j.wh || 0); this.s.visible = !Avatar.mut && d < 95 && d > 2.4; if (this.s.visible) { const m = tag(j.n, j.real); if (this.s.material.map !== m) { this.s.material.map = m; this.s.material.needsUpdate = true; } const q = clamp(d * .030, .20, 1.3); this.s.scale.set(q * m.userData.a, q, 1); this.s.position.set(j.x, g.position.y + 2.02 + (j.wh || 0) * .35, j.z); this.s.material.opacity = clamp((95 - d) / 25, 0, 1); }
  }
}
// ---------- la colla ----------
export class Colla {
  constructor(G, q, ring) { this.PNJ = NOMS.map((n, i) => ({ n, lk: PNJ[i] })); this.G = G; this.q = q; this.ring = ring; this.max = [10, 16, 20][q]; this.nb = [6, 10, 14][q]; this.A = Array.from({ length: this.max }, () => new Avatar(G.scene, q)); this.B = Array.from({ length: this.nb }, (_, i) => ({ id: 'b' + i, n: NOMS[i], lk: PNJ[i], x: 1e9, z: 0, a: 0, v: 0, wh: 0, w: 0, l: 0, t: i * 1.7, ph: i / this.nb * TAU, em: 4 + i * 3, pl: i < 3 })); this.rt = 0; this.near = []; this.real = 0; this.slow = 0; }
  /** Va cargando los demás patinetes cuando la partida ya está en marcha: no cuentan para empezar a jugar. */
  warm(t) { if (this.wm || t < 25) return; this.wm = 1; const L = this.q ? ['cotorra', 'tauro', 'senglar'] : ['cotorra']; (async () => { for (const id of L) { try { await need(id); } catch { return; } await new Promise(r => setTimeout(r, 2500)); } })(); }
  route(b) { const { C, P } = this.G, q = this.G.road(P.x, P.z, 45, 170); if (!q) return; const e = this.G.road(q.x, q.z, 300, 700); if (!e) return; const p = C.route(q.x, q.z, e.x, e.z); if (!p || p.length < 2) return; b.p = p; b.i = 0; b.s = 0; [b.x, b.z] = p[0]; b.a = Math.atan2(p[1][0] - p[0][0], p[1][1] - p[0][1]); b.v = 9; b.vm = 9.5 + Math.random() * 4.5; }
  drive(b, dt, tm) {
    const { P, T, C } = this.G, R = this.ring, dR = Math.hypot(P.x - R[0], P.z - R[1]);
    if (b.pl && dR < 230) { const r = 6.2 + +b.id[1] * 1.7; b.ph += dt * .52; b.x = R[0] + Math.sin(b.ph) * r; b.z = R[1] + Math.cos(b.ph) * r; b.a = b.ph + Math.PI / 2; b.v = Math.max(3.4, r * .52); b.l = -.16; b.p = null; }      // en la plaza dan vueltas a la estrella
    else {
      b.l = 0; if (!b.p || Math.hypot(b.x - P.x, b.z - P.z) > 260 || b.i >= b.p.length - 1) { b.p = null; b.x = 1e9; if (this.rt <= 0) { this.rt = .9; this.route(b); } return; }
      let v = b.vm; const fx = Math.sin(b.a), fz = Math.cos(b.a); for (const c of T.cars) { const dx = c.x - b.x, dz = c.z - b.z; if (Math.abs(dx) > 11 || Math.abs(dz) > 11) continue; const f = dx * fx + dz * fz; if (f > 0 && f < 9 && Math.abs(dx * fz - dz * fx) < 1.4) v = Math.min(v, Math.max(0, c.v)); } b.v += clamp(v - b.v, -9 * dt, 5 * dt); b.s += b.v * dt; let a = b.p[b.i], e = b.p[b.i + 1], l = Math.hypot(e[0] - a[0], e[1] - a[1]); while (b.s > l) { b.s -= l; if (++b.i >= b.p.length - 1) return; a = b.p[b.i]; e = b.p[b.i + 1]; l = Math.hypot(e[0] - a[0], e[1] - a[1]) || .01; }
      const an = Math.atan2(e[0] - a[0], e[1] - a[1]), k = b.s / l, tx = a[0] + (e[0] - a[0]) * k - Math.cos(an) * 1.9, tz = a[1] + (e[1] - a[1]) * k + Math.sin(an) * 1.9, u = Math.min(1, dt * 5); if (Math.hypot(tx - b.x, tz - b.z) > 9) { b.x = tx; b.z = tz; } else { b.x += (tx - b.x) * u; b.z += (tz - b.z) * u; } const da = wrap(an - b.a); b.a += da * Math.min(1, dt * 6); b.l = clamp(-da * .5, -.4, .4);
    }
    b.t -= dt; const me = this.G.whee(); if (b.t <= 0) { b.on = !b.on; b.t = b.on ? 2.5 + Math.random() * 5 : 2 + Math.random() * 5; } const dP = Math.hypot(b.x - P.x, b.z - P.z); if (me && dP < 16) { b.on = true; b.t = Math.max(b.t, 1); } b.wh += ((b.on && b.v > 3 ? .72 + Math.sin(tm * 3 + b.ph * 5) * .12 : 0) - b.wh) * Math.min(1, dt * 5);      // si haces un caballito cerca, se apuntan
    b.em -= dt; if (b.em <= 0) { b.em = 9 + Math.random() * 14; if (dP < 26) this.G.emote(b, Math.random() < .5 ? 0 : 2 + (Math.random() * 3 | 0)); }
  }
  /** Contestan a tu bocina o a tu gesto. */
  hola() { for (const b of this.B) if (Math.hypot(b.x - this.G.P.x, b.z - this.G.P.z) < 28) b.em = Math.min(b.em, .3 + Math.random() * .9); }
  /** ¿Hay alguien haciendo caballitos contigo? */
  junts() { return this.near.some(j => (j.wh > .3 || j.dr) && Math.hypot(j.x - this.G.P.x, j.z - this.G.P.z) < 17); }
  step(dt, tm, J, hid, mut) {
    Avatar.mut = mut;     const { P, cam } = this.G; this.rt -= dt; const R = J.filter(j => j.x < 1e8 && Math.hypot(j.x - P.x, j.z - P.z) < 400), nR = R.filter(j => Math.hypot(j.x - P.x, j.z - P.z) < 200).length, nb = Math.max(0, this.nb - nR); this.real = nR;      // cuantos más jugadores reales, menos colla
    const L = [...R]; this.B.forEach((b, i) => { if (i >= nb) { b.x = 1e9; b.p = null; return; } this.drive(b, dt, tm); if (b.x < 1e8) L.push(b); }); for (const j of L) j.d = Math.hypot(j.x - P.x, j.z - P.z) - (j.real ? 40 : 0); L.sort((a, b) => a.d - b.d); this.near = hid ? [] : L.slice(0, this.max);
    const N = new Set(this.near); for (const a of this.A) if (a.who && !N.has(a.who)) a.hide(); let nou = 0; for (const j of this.near) { let a = this.A.find(a => a.who === j); if (!a) { if (nou++) continue; a = this.A.find(a => !a.who); if (!a) continue; a.who = j; } const h = this.G.ground, e = .55, s = Math.sin(j.a), c = Math.cos(j.a), y = h(j.x, j.z), up = Math.atan2(h(j.x + s * e, j.z + c * e) - h(j.x - s * e, j.z - c * e), 2 * e); j.my = y + (j.up || 0) + .2; a.put(j, y, cam.position, j.up > .3 ? 0 : -up); }
  }
}
