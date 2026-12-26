/* Animación por posturas: cada postura dice hacia dónde apuntan brazos y pala; las piernas se resuelven
   con cinemática inversa según el paso. En el marco del cuerpo: +z delante, +y arriba, -x la derecha. */
import * as THREE from 'three';
import { ESTILO, POSTURAS, FIESTA, ENFADO, ESPERA } from './gestos.js';

/** Tamaño de los animales en la pista; en los menús van algo más pequeños. */
export const SCALE = 1.34;
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
const P = (uR, fR, pd, uL, fL, o = {}) => ({ uR: V(...uR).normalize(), fR: V(...fR).normalize(), pd: V(...pd).normalize(), uL: V(...uL).normalize(), fL: V(...fL).normalize(), tw: 0, ln: 0, rl: 0, hy: 0, hp: 0, nw: 0, ...o });
const POSE = {
  ready: P([-.45, -.78, .3], [.25, .05, .95], [.25, .8, .5], [.45, -.78, .3], [-.3, .1, .95], { ln: .16, hy: -.05 }),
  idle: P([-.38, -.9, .12], [-.1, -.45, .85], [.1, .5, .85], [.38, -.9, .05], [.1, -.75, .5], { ln: .02 }),
  run: P([-.5, -.8, .15], [-.05, .1, .95], [-.2, .85, .35], [.4, -.85, .1], [-.1, .2, .95], { ln: .3, hy: -.04 }),
  fh0: P([-.8, -.2, -.5], [-.45, .4, -.75], [-.2, .95, -.15], [.25, -.15, .95], [-.3, .2, .92], { tw: -.75, ln: .12, hy: -.08 }),
  fh1: P([-.65, -.4, .65], [-.62, -.05, .78], [-.9, .25, .3], [.6, -.6, .3], [.3, .1, .9], { tw: .12, ln: .16, hy: -.06 }),
  fh2: P([.25, .1, .95], [.75, .55, .15], [.35, .8, -.5], [.75, -.55, -.2], [.5, -.2, .6], { tw: .8, ln: .1 }),
  bh0: P([.35, -.35, .85], [.85, .05, .2], [.5, .85, -.1], [.45, -.5, .75], [-.35, .1, .9], { tw: .85, ln: .12, hy: -.08 }),
  bh1: P([-.05, -.35, .92], [.25, -.02, .95], [.9, .3, .25], [.6, -.6, .1], [.4, -.1, .8], { tw: .05, ln: .16, hy: -.06 }),
  bh2: P([-.75, .15, .6], [-.6, .55, .5], [-.55, .8, -.1], [.7, -.6, -.3], [.4, -.5, .4], { tw: -.7, ln: .08 }),
  sm0: P([-.6, .6, -.5], [.05, .45, -.9], [.15, -.65, -.7], [.2, .85, .5], [0, .97, .2], { tw: -.55, ln: -.24, hp: -.25 }),
  sm1: P([-.3, .92, .2], [-.25, .95, .12], [.15, .97, .22], [.5, .1, .7], [-.1, -.2, .9], { tw: .1, ln: .05, hp: -.1 }),
  sm2: P([.2, -.15, .95], [.35, -.7, .6], [.4, -.85, .35], [.6, -.6, -.2], [.2, -.3, .7], { tw: .6, ln: .55 }),
  lb2: P([-.25, .75, .6], [.05, .95, .2], [.1, .92, -.25], [.6, -.5, .2], [.3, .2, .9], { tw: .3, ln: -.1 }),
  lb0: P([-.6, -.7, -.35], [-.4, -.85, -.1], [-.4, -.75, -.5], [.35, -.3, .9], [-.3, .2, .93], { tw: -.5, ln: .2, hy: -.12 }), lb1: P([-.45, -.6, .65], [-.35, -.1, .93], [-.75, -.1, .65], [.6, -.6, .3], [.3, .1, .9], { tw: .05, ln: .16, hy: -.09 }),
  // Volea: la pala siempre delante, sin tomar vuelo. Bandeja: de lado, alta y barriendo. Dejada: la pala frena. Saque: de abajo arriba.
  vf0: P([-.6, -.55, .5], [-.55, .45, .7], [-.55, .8, .2], [.45, -.55, .7], [-.3, .3, .9], { tw: -.32, ln: .16, hy: -.09 }), vf1: P([-.5, -.4, .78], [-.45, .15, .88], [-.75, .6, .3], [.6, -.6, .4], [.1, .1, .95], { tw: .02, ln: .2, hy: -.09 }), vf2: P([-.25, -.35, .9], [-.1, .1, .98], [-.4, .75, .52], [.65, -.6, .25], [.3, 0, .9], { tw: .24, ln: .24, hy: -.08 }),
  vb0: P([.15, -.5, .85], [.55, .4, .7], [.45, .85, .15], [.45, -.5, .75], [-.3, .3, .9], { tw: .45, ln: .16, hy: -.09 }), vb1: P([-.05, -.4, .92], [.25, .15, .95], [.7, .62, .3], [.6, -.6, .2], [.4, 0, .9], { tw: .12, ln: .2, hy: -.09 }), vb2: P([-.4, -.3, .85], [-.25, .15, .95], [.2, .85, .5], [.7, -.6, 0], [.5, -.2, .8], { tw: -.18, ln: .22, hy: -.08 }),
  tr0: P([-.85, .35, -.35], [-.2, .85, -.45], [.05, .6, -.8], [.35, .75, .55], [.05, .97, .25], { tw: -.9, ln: -.14, rl: .06, hp: -.2 }), tr1: P([-.62, .7, .35], [-.4, .85, .35], [-.35, .85, .4], [.6, .1, .55], [.2, .1, .95], { tw: -.15, ln: -.02, hp: -.12 }), tr2: P([.1, .05, 1], [.7, -.05, .7], [.75, .25, .6], [.7, -.55, -.2], [.4, -.3, .8], { tw: .62, ln: .2 }),
  dr1: P([-.5, -.55, .66], [-.4, .1, .9], [-.6, .7, .4], [.55, -.6, .45], [.05, .15, .95], { tw: -.05, ln: .24, hy: -.1 }), dr2: P([-.4, -.45, .8], [-.3, .25, .92], [-.45, .6, .65], [.6, -.6, .4], [.15, .1, .95], { tw: .06, ln: .26, hy: -.1 }),
  sv0: P([-.62, -.62, -.45], [-.45, -.75, -.45], [-.4, -.55, -.7], [.2, -.4, .9], [-.2, -.1, .97], { tw: -.55, ln: .16, hy: -.08 }), sv1: P([-.5, -.72, .5], [-.4, -.4, .82], [-.7, -.2, .68], [.55, -.6, .4], [.2, .1, .95], { tw: 0, ln: .2, hy: -.07 }), sv2: P([-.05, .05, 1], [.4, .75, .5], [.3, .9, .1], [.7, -.6, -.1], [.45, -.2, .75], { tw: .55, ln: .12 }),
  dv: P([-.15, .95, .2], [-.05, .98, .15], [.05, .98, .2], [.5, .75, .1], [.3, .9, .2], { hp: -.5 }),
  up: P([-.5, .82, .05], [-.12, .98, .1], [-.2, .97, .1], [.5, .82, .05], [.12, .98, .1], { ln: -.1, hp: -.2 }),
  sad: P([-.16, -.97, .12], [-.02, -.93, .35], [0, -.45, .9], [.16, -.97, .12], [.02, -.93, .35], { ln: .42, hp: .5, hy: -.05 }),
  dz: P([-.6, -.75, 0], [-.3, -.85, .3], [-.3, -.6, .7], [.6, -.75, 0], [.3, -.85, .3], { hp: .25, hy: -.06 }),
  cast: P([-.9, .15, .3], [-.35, .9, .3], [-.2, .95, .2], [.9, .15, .3], [.35, .9, .3], { ln: -.18, hp: -.2, hy: -.05 }),
  pound: P([-.55, -.45, .55], [.8, .35, .5], [-.8, -.45, .45], [.55, -.45, .55], [-.8, .35, .5], { ln: -.15, hp: -.15 }),
};
for (const k of ['fh0', 'fh1', 'fh2', 'bh0', 'bh1', 'bh2', 'sm1', 'sm2', 'lb2', 'dv']) POSE[k].nw = 1;
POSE.show = P([-.62, -.78, .12], [-.86, .42, .3], [.1, 1, -.06], [.45, -.86, .1], [-.42, -.55, .72], { ln: .02 });
// Chulería: pala al hombro, brazos cruzados y señalar a quien mira
POSE.hombro = P([-.42, -.84, .34], [.06, .82, .57], [-.22, .62, -.75], [.66, -.72, -.2], [-.72, -.5, .48], { ln: -.05, tw: .12, rl: -.05, hp: -.1, nw: 1 });
POSE.cruz = P([-.3, -.9, .32], [.82, .12, .56], [.9, .42, .2], [.32, -.9, .3], [-.86, .06, .5], { ln: -.06, hp: -.12, nw: 1 });
POSE.reta = P([-.42, -.84, .34], [.06, .82, .57], [-.22, .62, -.75], [.3, -.14, .94], [.02, .06, 1], { ln: .06, tw: -.16, hp: .06, nw: 1 });
// Bailes: posturas que van cayendo a compás, y lo que hace el cuerpo mientras (b: tiempo en compases)
Object.assign(POSE, {
  b1: P([-.75, -.6, .25], [-.85, -.45, .3], [-.3, .5, .8], [-.05, -.85, .55], [-.75, -.5, .45], { rl: .1 }), b2: P([.05, -.85, .55], [.75, -.5, .45], [.3, .5, .8], [.75, -.6, .25], [.85, -.45, .3], { rl: -.1 }),
  b3: P([-.95, -.05, .2], [.1, -.7, .7], [.2, .5, .8], [.95, -.05, .2], [-.1, -.7, .7], { ln: .12, hp: -.15 }), b4: P([-.8, .4, .1], [-.5, -.75, .35], [-.2, .6, .8], [.8, .4, .1], [.5, -.75, .35], { ln: .22, hp: .15, hy: -.05 }),
  b5: P([-.62, .78, .1], [-.55, .83, .05], [-.5, .8, .2], [.55, -.8, .1], [-.35, -.55, .75], { tw: -.3, rl: -.12 }), b6: P([.3, -.6, .75], [.75, -.6, .3], [.6, -.5, .6], [.7, -.65, -.1], [-.2, -.5, .85], { tw: .35, rl: .1, hy: -.07 }),
  b7: P([-1, 0, .05], [-.05, 1, .05], [0, 1, .1], [1, 0, .05], [.05, -1, .05], { nw: 0 }), b8: P([-1, 0, .05], [-.05, -1, .05], [0, -1, .1], [1, 0, .05], [.05, 1, .05], { nw: 0 }), b9: P([-.4, -.5, .8], [-.05, .1, 1], [0, .6, .8], [.4, -.5, .8], [.05, .1, 1], {}),
  b10: P([-1, .35, .05], [-.95, .2, .1], [-.6, .7, .3], [1, -.35, .05], [.95, -.2, .1], { rl: .16 }), b11: P([-1, -.35, .05], [-.95, -.2, .1], [-.6, .4, .5], [1, .35, .05], [.95, .2, .1], { rl: -.16 }),
  b13: P([-.5, -.75, .45], [.35, -.35, .85], [.8, .45, .3], [.75, -.55, .35], [.5, .1, .85], { ln: -.12, rl: .1, hy: -.05 }), b14: P([-.5, -.78, .4], [.3, -.75, .6], [.8, .45, .3], [.75, -.5, .4], [.55, .2, .8], { ln: .16, rl: -.08, hy: -.1 }),
  b15: P([-.2, .98, .05], [-.1, 1, .05], [0, 1, .2], [.2, .98, .05], [.1, 1, .05], { ln: 0 }), b16: P([-.8, -.55, .3], [.55, .45, .75], [.7, .7, .2], [.75, -.6, .3], [.6, -.8, .2], { rl: .12, hp: .1 }), b17: P([-.75, -.6, .3], [-.6, -.8, .2], [-.3, -.6, .8], [.8, -.55, .3], [-.55, .45, .75], { rl: -.12, hp: .1 }), b18: P([-.85, -.3, .35], [-.35, .9, .3], [-.1, 1, .2], [.75, -.5, .45], [-.6, -.35, .8], { ln: .24, hp: .2 }),
  b12: P([-.98, .1, .1], [-.98, .15, .1], [-.5, .8, .3], [.98, .1, .1], [.98, .15, .1], { ln: -.05 }),
});
const NADA = {}, TAU = Math.PI * 2, hopy = (b, k = 1) => Math.abs(Math.sin(b * Math.PI)) * .22 * k;
Object.assign(POSE, POSTURAS(P));
/** Cada baile: posturas (dos por compás), rapidez con que cambian y movimiento del cuerpo. */
export const DANCE = {
  salto: null,
  vaiven: { p: ['b1', 'b2'], k: 15, m: (b) => ({ x: Math.cos(b * TAU) * -.13, y: hopy(b * 2, .25) }) },
  aleteo: { p: ['b3', 'b4'], k: 20, m: (b) => ({ y: hopy(b * 2, .7), ry: Math.floor(b / 4) % 2 ? .5 * Math.sin(b * Math.PI) : 0, x: Math.sin(b * Math.PI / 2) * .18 }) },
  disco: { p: ['b5', 'b6'], k: 13, m: (b) => ({ x: Math.sin(b * TAU) * .12, y: hopy(b * 2, .2), ry: b % 8 > 6 ? (b % 8 - 6) * Math.PI : 0 }) },
  robot: { p: ['b7', 'b9', 'b8', 'b9'], k: 42, m: (b) => ({ ry: [0, .55, 0, -.55][Math.floor(b * 2) % 4], y: 0 }) },
  ondas: { p: ['b10', 'b11'], k: 9, m: (b) => ({ x: Math.sin(b * Math.PI) * .22, rz: Math.sin(b * Math.PI) * .09, y: 0 }) },
  peonza: { p: ['b12', 'b12', 'b12', 'up'], k: 12, m: (b) => ({ ry: b * TAU * .9, y: b % 2 > 1.5 ? Math.sin((b % 2 - 1.5) * TAU) * .5 : 0 }) },
  /* La pala hace de guitarra: rasgueo, golpe de cadera y un salto con la última nota. */
  guitarra: { p: ['b13', 'b14'], k: 30, m: (b) => ({ x: Math.sin(b * Math.PI) * .1, rz: Math.sin(b * Math.PI) * .12, ry: .35, y: b % 4 > 3 ? Math.sin((b % 4 - 3) * Math.PI) * .55 : hopy(b * 2, .25) }) },
  tornado: { p: ['b12', 'b15', 'b12', 'up'], k: 18, m: (b) => { const q = b % 4; return q < 3 ? { ry: b * TAU * (.8 + q * .5), y: 0, x: 0 } : { ry: b * TAU * 2.3, y: Math.sin((q - 3) * Math.PI) * .95 }; } },
  /* Se sacude los hombros, señala a la grada y saluda como un rey. */
  rey: { p: ['b16', 'b17', 'b16', 'b17', 'b5', 'b6', 'b18', 'b18'], k: 14, m: (b) => { const q = b % 4; return { x: q < 2 ? Math.sin(b * TAU) * .16 : 0, ry: q >= 2 && q < 3 ? (q - 2) * TAU : 0, y: q >= 2 && q < 3 ? Math.sin((q - 2) * Math.PI) * .5 : hopy(b * 2, .3) }; } },
  estrella: { p: ['b5', 'b6', 'b10', 'b11', 'b3', 'b4', 'b12', 'up'], k: 16, m: (b) => ({ x: Math.sin(b * Math.PI) * .2, y: hopy(b * 2, .8), ry: b % 4 > 3 ? (b % 4 - 3) * TAU : 0 }) },
};
const KEYS = ['uR', 'fR', 'pd', 'uL', 'fL'], NUM = ['tw', 'ln', 'rl', 'hy', 'hp', 'nw'];
const clone = (p) => { const o = { ...p }; for (const k of KEYS) o[k] = p[k].clone(); return o; };
/** El golpe nace en la cadera y llega tarde a la muñeca: cada parte del cuerpo sigue a la anterior con un poco de retraso. */
const SLOW = { uR: 1, uL: .9, fR: .84, fL: .8, pd: .68 }, blend = (a, b, k, dt) => { for (const j of KEYS) a[j].lerp(b[j], 1 - Math.exp(-k * SLOW[j] * dt)).normalize(); const t = 1 - Math.exp(-k * 1.15 * dt); for (const j of NUM) a[j] = lerp(a[j], b[j], t); a.tH = lerp(a.tH || 0, b.tw, 1 - Math.exp(-k * 1.7 * dt)); };
const q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), a1 = V(0, 0, 0), a2 = V(0, 0, 0), a3 = V(0, 0, 0), a4 = V(0, 0, 0), e0 = new THREE.Euler();

export class Puppet {
  constructor(A) {
    this.A = A; const s = A.spec, sub = (a, b) => V(a[0] - b[0], a[1] - b[1], a[2] - b[2]); this.cur = clone(POSE.idle); this.ph = 0; this.t = Math.random() * 9; this.bl = 2; this.lag = V(0, 0, 0); this.yaw = 0; this.sq = 0; this.sqv = 0; this.look = [0, 0]; this.mouth = '';
    this.l1 = sub(s.sh, s.th).length(); this.l2 = sub(s.ft, s.sh).length(); this.th = sub(s.th, s.hip); this.ft = V(...s.ft); this.dU = V(.5, -.866, 0); this.leg = this.l1 + this.l2; this.has = !!(A.C.o.noLeg !== true); this.hipY = s.hip[1]; this.a1 = sub(s.fa, s.ua).length(); this.a2 = sub(s.ha, s.fa).length() + A.C.o.hand * .5 + .475; this.pd = V(0, 0, 1); this.pL = V(0, 0, 1); this.rw = 0;
    this.E = ESTILO[A.kind]; this.sd = Math.random() * 9; this.ht = 0; this.low = 0; this.wt = 0; this.foot = { L: [0, 0], R: [0, 0] }; this.split = 0; this.vb = 0; this.dB = 0; this.mt = 0; this.md = 0; this.var = 0; this.gs = null; this.gw = 1; this.ev = ''; this.gy = 0; this.sw0 = 0;
  }
  /** Estira el brazo para que el centro de la pala llegue a un punto del mundo (dos huesos: brazo y antebrazo con pala). */
  reach(n, p, w) {
    const B = this.A.B, s = n === 'L' ? 1 : -1, ch = B.chest; ch.updateWorldMatrix(true, false); const T = V(...p).applyMatrix4(m4.copy(ch.matrixWorld).invert()).sub(B['ua' + n].position), l1 = this.a1, l2 = this.a2, D = clamp(T.length(), Math.abs(l1 - l2) + .05, l1 + l2 - .01), d = T.normalize(), an = Math.acos(clamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1)), pole = V(s * .9, -.7, -.25); pole.addScaledVector(d, -pole.dot(d)).normalize();
    const u = d.clone().multiplyScalar(Math.cos(an)).addScaledVector(pole, Math.sin(an)), f = d.multiplyScalar(D).addScaledVector(u, -l1).normalize(), U = n === 'L' ? this.uL : this.uR, F = n === 'L' ? this.fL : this.fR, H = n === 'L' ? this.pL : this.pd; U.lerp(u, w).normalize(); F.lerp(f, w).normalize(); H.lerp(f, w).normalize();
  }
  setMouth(m) { if (this.mouth === m) return; this.mouth = m; for (const [k, v] of Object.entries(this.A.face.mouths)) v.visible = k === m; }
  arm(n, u, f, pd, nw = 0) { // orienta brazo, antebrazo y mano a partir de direcciones
    const B = this.A.B, s = n === 'L' ? 1 : -1, d = a1.set(s * .5, -.866, 0); q0.setFromUnitVectors(d, u); B['ua' + n].quaternion.copy(q0); q1.setFromUnitVectors(d, f); B['fa' + n].quaternion.copy(q0).invert().multiply(q1);
    if (!pd) { B['ha' + n].quaternion.identity(); return; }
    const z = a2.copy(pd), y = a3.copy(f).addScaledVector(pd, -f.dot(pd)); if (y.lengthSq() < 1e-4) y.set(0, .01, 1); y.normalize(); if (nw > .01) { a4.set(-pd.x * pd.z, -pd.y * pd.z, 1 - pd.z * pd.z); if (a4.lengthSq() > .02) { const k = V(0, 0, 0).crossVectors(pd, a4.normalize()); if (k.dot(y) < -.05) k.negate(); y.lerp(k, nw).normalize(); } } const x = a4.crossVectors(y, z); m4.makeBasis(x, y, z); q2.setFromRotationMatrix(m4);
    a2.set(0, 0, 1); a3.copy(d); a4.crossVectors(a3, a2); m4.makeBasis(a4, a3, a2); const q3 = this.q3 || (this.q3 = new THREE.Quaternion()); q3.setFromRotationMatrix(m4).invert(); q2.multiply(q3); B['ha' + n].quaternion.copy(q1).invert().multiply(q2);
  }
  /** s: { x, y, z, vx, vz, yaw, pose, mood, want, hitT, swing, dive, stun, ball, phase, cast, t } */
  update(dt, s) {
    const A = this.A, B = A.B, c = this.cur, o = A.spec, E = this.E, sc = (s.scale || SCALE) * (this.k || 1), ex = (k) => 1 - Math.exp(-k * dt), to = (k, v, r) => { this[k] = lerp(this[k], v, ex(r)); }; this.t += dt; const t = this.t, sp = Math.hypot(s.vx, s.vz), cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), lx = s.vx * cy - s.vz * sy, lz = s.vx * sy + s.vz * cy, air = s.y > .02, run = clamp(sp / 5.5, 0, 1.25), q = s.ball;
    // Cuánto falta para que llegue la bola: con eso la pala sale a tiempo, y el cuerpo reacciona cuando pega el rival.
    let bx = -1, D = 9, ttc = 9; if (q) { const dx = q[0] - s.x, dz = q[2] - s.z; bx = dx * cy - dz * sy; D = Math.hypot(dx, q[1] - s.y - 1.2, dz); if (dt > 0) { const v = (this.dB - D) / dt, was = this.vb; if (Math.abs(v) < 60) this.vb = lerp(this.vb, v, ex(30)); if (was < -1 && this.vb > 1 && D > 5 && !s.want && s.phase === 'play' && sp < 4) this.split = .34; } this.dB = D; ttc = (D - .8) / Math.max(1, this.vb); }
    this.split = Math.max(0, this.split - dt);
    // Qué postura toca
    let p = sp > 1.4 ? POSE.run : s.phase === 'idle' ? POSE.idle : POSE.ready, k = 9, mouth = 'smile', mv = null, side = 0, pre = 0; const sw = s.swing, fh = sw && sw.fh, hh = s.hitT;
    if (s.want) { const hi = s.want === 'smash' || (s.want === 'hit' && (air || (q && q[1] > 2.1))), f = bx <= .1, net = Math.abs(s.z) < 5.4 && q && q[1] > .55 && D < 7; p = POSE[hi ? (s.want === 'smash' || air ? 'sm0' : 'tr0') : s.phase === 'ready' ? 'sv0' : s.want === 'lob' ? (f ? 'lb0' : 'bh0') : net ? (f ? 'vf0' : 'vb0') : f ? 'fh0' : 'bh0']; k = 13; side = f || hi ? 1 : -1; pre = 1; }
    if (sw && hh < .62) {
      const kd = sw.kind, sm = /smash|kick/.test(kd) || (kd === 'super' && sw.y > 1.9), n = kd === 'dive' ? null : sm ? ['sm1', 'sm2'] : kd === 'tray' ? ['tr1', 'tr2'] : kd === 'serve' ? ['sv1', 'sv2'] : /^(lob|pared|fuera)$/.test(kd) ? (fh ? ['lb1', 'lb2'] : ['bh1', 'lb2']) : kd === 'drop' ? (fh ? ['dr1', 'dr2'] : ['vb1', 'vb1']) : kd === 'volley' ? (fh ? ['vf1', 'vf2'] : ['vb1', 'vb2']) : fh ? ['fh1', 'fh2'] : ['bh1', 'bh2'], end = /volley|drop/.test(kd) ? .3 : .42;
      if (!n) { if (hh < .4) { p = POSE.dv; k = hh < .05 ? 60 : 20; } } else if (hh < .05) { p = POSE[n[0]]; k = 60; } else if (hh < end) { p = POSE[n[1]]; k = kd === 'drop' ? 11 : 21; } else if (!s.want) k = 6; if (hh < end) { side = n ? (fh || sm ? 1 : -1) : 0; pre = 0; } if (hh < .45 && /smash|kick|super|dive/.test(kd)) mouth = 'open';
    }
    if (s.dive > 0) { p = POSE.dv; k = 24; mouth = 'open'; } if (s.cast > 0) { p = POSE.cast; k = 20; mouth = 'open'; } if (s.stun > 0) { p = s.slip > 0 ? POSE.up : POSE.dz; mouth = s.slip > 0 ? 'open' : 'sad'; }
    // Punto ganado o perdido: cada uno a su manera. Si hay baile, manda el baile.
    const Dn = s.dance && DANCE[s.dance], md = s.stun > 0 || s.dive > 0 || air || (sw && hh < .34) ? 0 : Math.sign(s.mood || 0); if (md !== this.md) { this.md = md; this.mt = 0; this.var = (this.var + 1 + Math.floor(Math.random() * 1.6)) % 2; } else if (md) this.mt += dt; let ang = 0;
    if (Dn) { const b = (s.beat || 0); mv = Dn.m(b); p = POSE[Dn.p[Math.floor(b * 2) % Dn.p.length]]; k = Dn.k; mouth = 'open'; } else if (md) { if (s.loop && this.mt > s.loop) { this.mt = 0; this.var ^= 1; } const u = this.mt, was = this.mu || 0; mv = (md > 0 ? FIESTA : ENFADO)[A.kind][this.var](u); this.mu = u; p = POSE[mv.p]; k = mv.k; mouth = mv.open ? 'open' : md > 0 ? 'smile' : 'sad'; ang = mv.ang || 0; if (mv.pum) for (const w of mv.pum) if (was < w && u >= w) this.ev = 'pum'; if (mv.pisa) { const w = Math.PI / mv.pisa; if (Math.floor(was / w) !== Math.floor(u / w)) this.ev = 'pisa'; } if (mv.polvo && Math.floor(was * 3.6) !== Math.floor(u * 3.6)) this.ev = 'polvo'; if (mv.humo && Math.floor(was * 2.4) !== Math.floor(u * 2.4)) this.ev = 'humo'; }
    else if (s.phase === 'ready' && !s.want && sp < .5 && !s.pose && s.hitT > .6 && s.stun <= 0) { if (this.gs) { const g = this.gs; g.t += dt; if (g.t > g.d) { this.gs = null; this.gw = 1.6 + Math.random() * 3; } else { mv = g.f(g.t / g.d); if (mv.p) p = POSE[mv.p]; if (mv.k) k = mv.k; } } else if ((this.gw -= dt) < 0) { const l = ESPERA[A.kind]; this.gs = { ...l[Math.floor(Math.random() * l.length)], t: 0 }; } } else { this.gs = null; if (s.phase !== 'ready') this.gw = .15 + Math.random() * 1.6; }
    if (s.pose) p = POSE[s.pose] || p; if (s.mouth) mouth = s.mouth; blend(c, p, k, dt); this.setMouth(mouth); mv = mv || NADA; const M = this.mv || (this.mv = { x: 0, z: 0, rz: 0, hp: 0, hy: 0, hz: 0, low: 0, tr: 0 }); for (const n of ['x', 'z', 'rz', 'hp', 'hy', 'hz', 'low']) M[n] = lerp(M[n], mv[n] || 0, ex(18)); M.hy += ((mv.no || 0) * Math.sin(t * 13) - (this.nn || 0)); this.nn = (mv.no || 0) * Math.sin(t * 13); M.tr = lerp(M.tr, mv.trompa || 0, ex(9));
    // Muelle vertical: aplasta y estira al saltar, frenar y caer
    this.sqv += (-this.sq * 260 - this.sqv * 15) * dt; this.sq += this.sqv * dt; if (this.air && !air) this.sqv -= 2.6; if (!this.air && air) this.sqv += 2; if (sw && s.hitT < dt * 1.5) this.sqv += 1; this.air = air; const S = clamp(this.sq + (air ? .05 : 0), -.22, .22); A.root.scale.set(1 - S * .5, 1 + S, 1 - S * .5).multiplyScalar(sc);
    let dy = Math.atan2(Math.sin(s.yaw - this.yaw), Math.cos(s.yaw - this.yaw)); this.yaw += dy * Math.min(1, dt * 12); const lie = this.lie = lerp(this.lie || 0, s.dive > 0 || s.slip > .12 || (sw && sw.kind === 'dive' && s.hitT < .38) ? 1 : 0, ex(16));
    const still = 1 - clamp(sp / 1.6, 0, 1), calm = still * (s.want || md || Dn ? 0 : 1), fl = mv.rx || 0, H = this.hipY * sc, jump = (mv.y || 0) * (s.jmp || 1) + (this.split > .1 ? Math.sin((this.split - .1) / .24 * Math.PI) * .1 : 0) + Math.abs(Math.sin(t * 5.6 + this.sd)) * .022 * E.toe * calm * (s.phase === 'play' ? 1.6 : s.phase === 'ready' ? 1 : 0); // salto de reacción cuando pega el rival y botecitos mientras espera
    A.root.rotation.order = 'YXZ'; const yw = this.yaw + (mv.ry || 0), fz = -H * Math.sin(fl); A.root.position.set(s.x + fz * Math.sin(yw), s.y + jump + lie * .16 + H - H * Math.cos(fl), s.z + fz * Math.cos(yw)); A.root.rotation.set(fl, yw, 0); const up = air || jump > .16;
    // Paso: el pie que apoya se queda quieto en el suelo y el otro pasa por el aire
    const hz = sp > .25 ? (1.3 + sp * .2) / E.cad : 0, duty = lerp(.6, E.hop ? .46 : .36, Math.min(1, run)); this.ph += hz * dt * TAU; const ph = this.ph, amp = hz ? Math.min(this.leg * .66, .5 * sp * duty / hz / sc) : 0, bob = up ? 0 : E.hop ? Math.max(0, Math.sin((((ph / TAU) % 1) - duty) / (1 - duty) * Math.PI)) * .16 * run * (((ph / TAU) % 1) > duty ? 1 : 0) : -Math.cos(ph * 2 - TAU * duty) * .026 * run * E.bob;
    const ax = (lx - this.lag.x), az = (lz - this.lag.z); this.lag.x += ax * Math.min(1, dt * 6); this.lag.z += az * Math.min(1, dt * 6); // ax, az: lo que está acelerando
    // La cadera se gira hacia donde corre; los hombros y la cara siguen con la bola
    to('ht', run * (lz > -.35 * Math.abs(lx) ? clamp(Math.atan2(lx, Math.max(.01, lz)), -1.15, 1.15) * .72 : clamp(Math.atan2(-lx, -lz), -.7, .7) * .5), 9);
    const far = sw && sw.p && hh < .4 ? clamp((Math.abs((sw.p[0] - s.x) * cy - (sw.p[2] - s.z) * sy) - .95) * .16, 0, .1) : pre && D < 3 ? clamp((Math.abs(bx) - .95) * .14, 0, .08) : 0; to('low', E.low * (s.phase === 'idle' ? .3 : 1) + (pre ? .02 : 0) + far + (this.split && this.split < .12 ? .07 : 0) + (q && pre && D < 3 && q[1] < .75 ? .06 : 0) + (E.hop && ((ph / TAU) % 1) < duty ? .05 * run : 0), 12);
    to('wt', side ? (pre ? -.05 : hh < .3 ? .1 : .04) * (.4 + .6 * still) : 0, pre ? 8 : 14); // el peso pasa del pie de atrás al de delante
    const rock = E.rock ? Math.round(Math.sin(t * 3.1 + this.sd) * 2) / 2 : Math.sin(t * 1.25 + this.sd), leanF = c.ln * (p === POSE.run ? .34 * E.lean + .1 : .5) + clamp(this.lag.z * .03 * E.lean, -.2, .3) + clamp(az * .05, -.2, .26), leanS = clamp(-this.lag.x * .035 - ax * .045, -.36, .36), roll = Math.cos(ph) * .045 * run * E.roll;
    B.hips.position.set((mv.x && Dn ? mv.x : M.x) + rock * .02 * E.sway * calm - roll * .3, this.hipY + c.hy * this.hipY * 2 + bob - run * .03 - this.low - M.low, this.wt + M.z + (E.rock ? rock * .02 * calm : 0));
    B.hips.rotation.set(leanF * .45 + lie * 1.15, c.tH * .34 + this.ht + Math.cos(ph) * .1 * run, leanS * .7 + roll + rock * .018 * E.sway * calm + (s.stun > 0 ? Math.sin(t * 9) * .12 : 0) + M.rz * .6); B.chest.rotation.set(leanF * .75 + Math.sin(t * 2.3 + this.sd) * .014, c.tw * .72 - this.ht * .82 - Math.cos(ph) * .2 * run, leanS * .4 + c.rl - roll * 1.5 - rock * .025 * E.sway * calm + M.rz * .6); if (Dn) { B.hips.rotation.z += -(mv.x || 0) * .9 + (mv.rz || 0); B.chest.rotation.z += (mv.x || 0) * .7 + (mv.rz || 0); }
    // Brazos: al correr se balancean al revés que las piernas
    const uL = this.uL || (this.uL = V(0, 0, 0)), fL = this.fL || (this.fL = V(0, 0, 0)), uR = this.uR || (this.uR = V(0, 0, 0)), fR = this.fR || (this.fR = V(0, 0, 0)); uL.copy(c.uL); fL.copy(c.fL); uR.copy(c.uR); fR.copy(c.fR); { const w = (E.hop ? Math.sin(ph) : Math.cos(ph)) * run * E.arm * (p === POSE.run ? 1 : .25); uL.z -= w * .75; fL.y -= w * .45; uR.z += w * .5; fR.y += w * .2; } if (p === POSE.pound) { const w = Math.sin(t * 15) * .28; fL.z += w; fR.z -= w; } if (p === POSE.up) { uL.x += Math.sin(t * 11) * .16; uR.x += Math.sin(t * 11) * .16; } if (s.stun > 0) { uL.z += Math.sin(t * 6) * .3; uR.z -= Math.sin(t * 6) * .3; } if (calm) { const w = Math.sin(t * 2.3 + this.sd) * .02; uL.x += w; uR.x -= w; }
    this.pd.copy(c.pd); if (mv.tl) this.pd.applyAxisAngle(a1.copy(fR).normalize(), mv.tl); this.pL.set(-c.pd.x, c.pd.y, c.pd.z); let w = 0, tg = null; if (sw && sw.p && s.hitT < .16) { tg = sw.p; w = clamp((.16 - s.hitT) / .1, 0, 1); } else if (s.want && q && !s.pose && D < 3.6) { tg = q; w = Math.max(clamp(1 - ttc / .15, 0, 1), clamp((1.25 - D) / .6, 0, 1)) * clamp((3.6 - D) / 1.2, 0, 1); w = w * w * (3 - 2 * w); }
    if (w > .01) { const left = A.palas[1] && (tg[0] - s.x) * cy - (tg[2] - s.z) * sy > 0; this.reach(left ? 'L' : 'R', tg, w); }
    this.arm('R', uR.normalize(), fR.normalize(), this.pd, Math.max(c.nw, w)); if (A.palas[1]) this.arm('L', uL.normalize(), fL.normalize(), this.pL, Math.max(c.nw, w)); else this.arm('L', uL.normalize(), fL.normalize());
    // Cabeza, ojos y párpados: siguen la bola
    let hy = 0, hx = 0; if (q && !md) { const bz = (q[0] - s.x) * sy + (q[2] - s.z) * cy, by = q[1] - 1.5; hy = clamp(Math.atan2(bx, Math.max(.3, bz)), -1, 1); hx = clamp(-Math.atan2(by, Math.hypot(bx, bz) + .4), -.85, .5); } if (s.gaze) { hy = s.gaze[0]; hx = s.gaze[1]; }
    const lk = this.look, sad = md < 0 && !ang ? 1 : 0; lk[0] += (hy - lk[0]) * Math.min(1, dt * 11); lk[1] += (hx - lk[1]) * Math.min(1, dt * 11); B.head.rotation.set(lk[1] * .6 + c.hp * .6 + M.hp - leanF * (md ? .3 : .9) - lie * .75, lk[0] * .6 - c.tw * (md ? .3 : .75) + M.hy, (s.stun > 0 ? Math.sin(t * 8) * .22 : 0) - leanS * .5 + M.hz - M.rz * .5 + rock * .012 * E.sway * calm);
    this.bl -= dt; if (this.bl < 0) this.bl = 1.6 + Math.random() * 3.2; const cl = this.bl < .12 ? 1 : 0, bad = Math.max(ang, s.want ? .3 : 0); for (const e of A.face.eyes) e.rotation.set(clamp(lk[1] * .4, -.3, .3), clamp(lk[0] * .45, -.4, .4), 0);
    for (const l of A.face.lids) { const op = -.98 + l.tone * 1.5 + bad * .55 + sad * .5 + (s.stun > 0 ? .7 : 0); l.g.rotation.set(cl ? .95 : op, 0, l.s * ((bad * -.6 - l.tilt * (1 - sad)) + sad * .55) * -1); }
    // Piernas
    if (this.has) {
      const dir = a1.set(lx, 0, lz); if (sp > .2) dir.divideScalar(sp); else dir.set(0, 0, 0); const dx = dir.x, dz = dir.z, across = Math.abs(Math.sin(Math.atan2(lx, lz) - this.ht)) * Math.min(1, run * 2), wide = E.wide * (1 + still * (s.phase === 'idle' ? .22 : .5) * (md ? .7 : 1) + (this.split > 0 ? .5 : 0) + across * .35), st = side && lie < .1 ? still * .85 + .15 : 0, sh = Math.sin(this.ht), chh = Math.cos(this.ht);
      for (const [n, sd, off] of [['L', 1, 0], ['R', -1, E.hop ? .06 : .5]]) {
        const u = (((ph / TAU + off) % 1) + 1) % 1, on = u < duty, v = on ? u / duty : (u - duty) / (1 - duty), go = hz ? (on ? 1 - 2 * v : -1 + 2 * v * v * (3 - 2 * v)) * amp : 0, lift = on || !hz ? 0 : Math.sin(Math.pow(v, .8) * Math.PI) * (.05 + .17 * run) * E.up * Math.min(1, sp / 1.2), T = a2.copy(this.th); T.x *= sd; T.applyEuler(B.hips.rotation).add(B.hips.position);
        const ft = this.foot[n], lead = side * sd > 0 ? 1 : -1, tz = st * (lead > 0 ? .2 : -.17), tx = st * (lead > 0 ? .02 : -.05) * sd * -1; ft[0] = lerp(ft[0], tx, ex(13)); ft[1] = lerp(ft[1], tz, ex(13)); const w0 = this.ft.x * sd * wide, F = a3.set(w0 * chh + ft[0], this.ft.y, -w0 * sh * .8 + ft[1]), e = mv[n]; F.x += dx * go * (1 - across * .3); F.z += dz * go; F.y += lift; const heel = on && hz ? Math.max(0, v - .55) / .45 * run : 0; F.y += heel * .045; if (e) { F.x += e[0]; F.y += e[1]; F.z += e[2]; } if (up) { F.y += mv.tuck ? .24 : sd < 0 ? .24 : .1; F.z -= mv.tuck ? -.06 : sd < 0 ? .36 : -.07; } /* en el aire, la pierna de la pala se dobla hacia atrás */ if (lie > .02) { F.lerp(a4.set(this.ft.x * sd * 1.3, .18, -this.leg * 1.05), lie); }
        const d = F.sub(T), L = clamp(d.length(), .04, this.leg * .999), l1 = this.l1, l2 = this.l2; d.normalize(); const ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), an = Math.acos(ca), px = sd * .22 * chh + sh, pz = chh - sd * .22 * sh, pole = a4.set(px, 0, pz).addScaledVector(d, -(px * d.x + pz * d.z)).normalize();
        const kd = V(0, 0, 0).copy(d).multiplyScalar(Math.cos(an)).addScaledVector(pole, Math.sin(an)), kn = kd.clone().multiplyScalar(l1), shn = d.clone().multiplyScalar(L).sub(kn).normalize(); const iq = q2.setFromEuler(B.hips.rotation).invert(); kd.applyQuaternion(iq); shn.applyQuaternion(iq); const dn = this.dn || (this.dn = V(0, -1, 0)); q0.setFromUnitVectors(dn, kd); B['th' + n].quaternion.copy(q0); q1.setFromUnitVectors(dn, shn); B['sh' + n].quaternion.copy(q0).invert().multiply(q1);
        const fwd = dz * chh + dx * sh, fw = (hz ? (on ? (v < .2 ? -.3 * (1 - v * 5) : 0) + heel * .75 : lerp(.95, -.35, Math.min(1, v * 1.25))) * Math.min(1, run * 1.2) * (fwd > 0 ? fwd : fwd * .4) : 0) + (up ? .55 : 0) + lie * 1.1 + (e && e[2] < 0 ? .35 : 0); q0.setFromEuler(B.hips.rotation).multiply(q1).invert(); q2.setFromEuler(e0.set(fw, sd * .22 + this.ht, 0, 'YXZ')); B['ft' + n].quaternion.copy(q0).multiply(q2);
      }
    }
    const joy = md > 0 ? .3 : 0;
    // Tentáculos, colas, orejas y trompa
    for (let i = 0; i < 6 && B['te' + i + 'a']; i++) { const a = (i + .5) / 6 * Math.PI * 2, w = Math.sin(this.ph * 1.2 + i * 2.1) * .5 * Math.min(1, run + .02) + Math.sin(t * 2.4 + i) * .07 + (air ? -.25 : 0) + joy * .8; B['te' + i + 'a'].rotation.set(-Math.cos(a) * w * .5 + this.lag.z * .035, 0, Math.sin(a) * w * .5 - this.lag.x * .035); B['te' + i + 'b'].rotation.set(-Math.cos(a) * w, 0, Math.sin(a) * w); }
    if (B.tail1) { const w = Math.sin(t * (s.mood > 0 ? 14 : 3) + (sp > 1 ? this.ph : 0)) * (s.mood > 0 ? .4 : .16); B.tail1.rotation.set(-this.lag.z * .02 + bob, w - this.lag.x * .03, 0); if (B.tail2) B.tail2.rotation.set(0, w * .8 - this.lag.x * .03, 0); if (B.tail3) B.tail3.rotation.set(0, w * .6, 0); }
    if (B.earL) { const el = A.kind === 'elefante', w = el ? Math.sin(t * (s.mood > 0 || s.cast > 0 ? 13 : 2.2)) * (s.mood > 0 || s.cast > 0 ? .45 : .1) + run * .3 : sad * .5 + run * -.25; if (el) { B.earL.rotation.y = w; B.earR.rotation.y = -w; } else { B.earL.rotation.set(run * -.35, 0, -w); B.earR.rotation.set(run * -.35, 0, w); } }
    if (B.tr1) { const w = Math.sin(t * 2.6) * .1, u = s.cast > 0 || s.wind > 0 ? -1.15 : this.mv.tr ? this.mv.tr * -1.3 + Math.sin(t * 12) * .15 * this.mv.tr : md < 0 ? .3 : 0; this.tk = lerp(this.tk || 0, u, Math.min(1, dt * 9)); B.tr1.rotation.set(this.tk + run * .1, w - this.lag.x * .04, 0); B.tr2.rotation.set(this.tk * .35, w * 1.4, 0); }
  }
}
