/* Animación por posturas: cada postura dice hacia dónde apuntan brazos y pala; las piernas se resuelven
   con cinemática inversa según el paso. En el marco del cuerpo: +z delante, +y arriba, -x la derecha. */
import * as THREE from 'three';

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
  dv: P([-.15, .95, .2], [-.05, .98, .15], [.05, .98, .2], [.5, .75, .1], [.3, .9, .2], { hp: -.5 }),
  up: P([-.5, .82, .05], [-.12, .98, .1], [-.2, .97, .1], [.5, .82, .05], [.12, .98, .1], { ln: -.1, hp: -.2 }),
  sad: P([-.16, -.97, .12], [-.02, -.93, .35], [0, -.45, .9], [.16, -.97, .12], [.02, -.93, .35], { ln: .42, hp: .5, hy: -.05 }),
  dz: P([-.6, -.75, 0], [-.3, -.85, .3], [-.3, -.6, .7], [.6, -.75, 0], [.3, -.85, .3], { hp: .25, hy: -.06 }),
  cast: P([-.9, .15, .3], [-.35, .9, .3], [-.2, .95, .2], [.9, .15, .3], [.35, .9, .3], { ln: -.18, hp: -.2, hy: -.05 }),
  pound: P([-.55, -.45, .55], [.8, .35, .5], [.4, .85, .3], [.55, -.45, .55], [-.8, .35, .5], { ln: -.15, hp: -.15 }),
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
  b12: P([-.98, .1, .1], [-.98, .15, .1], [-.5, .8, .3], [.98, .1, .1], [.98, .15, .1], { ln: -.05 }),
});
const TAU = Math.PI * 2, hopy = (b, k = 1) => Math.abs(Math.sin(b * Math.PI)) * .22 * k;
/** Cada baile: posturas (dos por compás), rapidez con que cambian y movimiento del cuerpo. */
export const DANCE = {
  salto: null,
  vaiven: { p: ['b1', 'b2'], k: 15, m: (b) => ({ x: Math.cos(b * TAU) * -.13, y: hopy(b * 2, .25) }) },
  aleteo: { p: ['b3', 'b4'], k: 20, m: (b) => ({ y: hopy(b * 2, .7), ry: Math.floor(b / 4) % 2 ? .5 * Math.sin(b * Math.PI) : 0, x: Math.sin(b * Math.PI / 2) * .18 }) },
  disco: { p: ['b5', 'b6'], k: 13, m: (b) => ({ x: Math.sin(b * TAU) * .12, y: hopy(b * 2, .2), ry: b % 8 > 6 ? (b % 8 - 6) * Math.PI : 0 }) },
  robot: { p: ['b7', 'b9', 'b8', 'b9'], k: 42, m: (b) => ({ ry: [0, .55, 0, -.55][Math.floor(b * 2) % 4], y: 0 }) },
  ondas: { p: ['b10', 'b11'], k: 9, m: (b) => ({ x: Math.sin(b * Math.PI) * .22, rz: Math.sin(b * Math.PI) * .09, y: 0 }) },
  peonza: { p: ['b12', 'b12', 'b12', 'up'], k: 12, m: (b) => ({ ry: b * TAU * .9, y: b % 2 > 1.5 ? Math.sin((b % 2 - 1.5) * TAU) * .5 : 0 }) },
  estrella: { p: ['b5', 'b6', 'b10', 'b11', 'b3', 'b4', 'b12', 'up'], k: 16, m: (b) => ({ x: Math.sin(b * Math.PI) * .2, y: hopy(b * 2, .8), ry: b % 4 > 3 ? (b % 4 - 3) * TAU : 0 }) },
};
const KEYS = ['uR', 'fR', 'pd', 'uL', 'fL'], NUM = ['tw', 'ln', 'rl', 'hy', 'hp', 'nw'];
const clone = (p) => { const o = { ...p }; for (const k of KEYS) o[k] = p[k].clone(); return o; };
const blend = (a, b, t) => { for (const k of KEYS) a[k].lerp(b[k], t).normalize(); for (const k of NUM) a[k] = lerp(a[k], b[k], t); };
const q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), a1 = V(0, 0, 0), a2 = V(0, 0, 0), a3 = V(0, 0, 0), a4 = V(0, 0, 0), e0 = new THREE.Euler();

export class Puppet {
  constructor(A) {
    this.A = A; const s = A.spec, sub = (a, b) => V(a[0] - b[0], a[1] - b[1], a[2] - b[2]); this.cur = clone(POSE.idle); this.ph = 0; this.t = Math.random() * 9; this.bl = 2; this.lag = V(0, 0, 0); this.yaw = 0; this.sq = 0; this.sqv = 0; this.look = [0, 0]; this.mouth = '';
    this.l1 = sub(s.sh, s.th).length(); this.l2 = sub(s.ft, s.sh).length(); this.th = sub(s.th, s.hip); this.ft = V(...s.ft); this.dU = V(.5, -.866, 0); this.leg = this.l1 + this.l2; this.has = !!(A.C.o.noLeg !== true); this.hipY = s.hip[1]; this.a1 = sub(s.fa, s.ua).length(); this.a2 = sub(s.ha, s.fa).length() + A.C.o.hand * .5 + .475; this.pd = V(0, 0, 1); this.pL = V(0, 0, 1); this.rw = 0;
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
    const A = this.A, B = A.B, c = this.cur, o = A.spec; this.t += dt; const t = this.t, sp = Math.hypot(s.vx, s.vz), cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), lx = s.vx * cy - s.vz * sy, lz = s.vx * sy + s.vz * cy, air = s.y > .02;
    // Qué postura toca
    let p = sp > 1.4 ? POSE.run : s.phase === 'idle' ? POSE.idle : POSE.ready, k = 11, mouth = 'smile'; const sw = s.swing, fh = sw && sw.fh;
    if (s.want) { const bx = s.ball ? (s.ball[0] - s.x) * cy - (s.ball[2] - s.z) * sy : -1, hi = s.want === 'smash' || (s.want === 'hit' && (air || (s.ball && s.ball[1] > 2.1))); p = hi ? POSE.sm0 : bx <= .1 ? POSE.fh0 : POSE.bh0; k = 16; }
    if (sw && s.hitT < .5) { const hh = s.hitT, kd = sw.kind, sm = /smash|kick|tray|flub/.test(kd) || (kd === 'super' && sw.y > 1.9), up = kd === 'lob' || kd === 'drop'; if (hh < .05) { p = kd === 'dive' ? POSE.dv : sm ? POSE.sm1 : fh ? POSE.fh1 : POSE.bh1; k = 60; } else if (hh < .4) { p = kd === 'dive' ? POSE.dv : sm ? POSE.sm2 : up ? POSE.lb2 : fh ? POSE.fh2 : POSE.bh2; k = 20; } if (hh < .45) mouth = 'open'; }
    if (s.dive > 0) { p = POSE.dv; k = 24; mouth = 'open'; } if (s.cast > 0) { p = POSE.cast; k = 20; mouth = 'open'; } if (s.stun > 0) { p = s.slip > 0 ? POSE.up : POSE.dz; mouth = s.slip > 0 ? 'open' : 'sad'; }
    if (s.mood > 0) { mouth = 'open'; const w = A.kind; p = w === 'gorila' || w === 'toro' ? POSE.pound : POSE.up; k = 14; } else if (s.mood < 0) { p = POSE.sad; k = 5; mouth = 'sad'; }
    const D = s.dance && DANCE[s.dance]; let mv = null; if (D) { const b = (s.beat || 0); mv = D.m(b); p = POSE[D.p[Math.floor(b * 2) % D.p.length]]; k = D.k; mouth = 'open'; } if (s.pose) { p = POSE[s.pose] || p; } if (s.mouth) mouth = s.mouth; blend(c, p, 1 - Math.exp(-k * dt)); this.setMouth(mouth);
    // Muelle vertical: aplasta y estira al saltar, frenar y caer
    this.sqv += (-this.sq * 260 - this.sqv * 15) * dt; this.sq += this.sqv * dt; if (this.air && !air) this.sqv -= 2.6; if (!this.air && air) this.sqv += 2; if (sw && s.hitT < dt * 1.5) this.sqv += 1; this.air = air; const S = clamp(this.sq + (air ? .05 : 0), -.22, .22); A.root.scale.set(1 - S * .5, 1 + S, 1 - S * .5).multiplyScalar(s.scale || SCALE);
    const joy = s.mood > 0 && !D ? Math.abs(Math.sin(t * 7.5)) * .32 : 0; let dy = Math.atan2(Math.sin(s.yaw - this.yaw), Math.cos(s.yaw - this.yaw)); this.yaw += dy * Math.min(1, dt * 14); const lie = this.lie = lerp(this.lie || 0, s.dive > 0 || s.slip > .12 || (sw && sw.kind === 'dive' && s.hitT < .38) ? 1 : 0, 1 - Math.exp(-16 * dt));
    A.root.position.set(s.x, s.y + joy + lie * .16, s.z); A.root.rotation.set(0, this.yaw + (mv ? mv.ry || 0 : s.mood > 0 && (A.kind === 'zorro' || A.kind === 'camaleon') ? Math.sin(t * 3.7) * .9 : 0), 0); if (mv) A.root.position.y += mv.y || 0;
    // Paso
    const run = clamp(sp / 5.5, 0, 1.25), stride = .62 + sp * .13; this.ph += sp * dt / stride * Math.PI * 2 * .72; const bob = air ? 0 : Math.abs(Math.sin(this.ph)) * .05 * run + Math.sin(t * 2.3) * .008 * (1 - run); this.lag.x += (lx - this.lag.x) * Math.min(1, dt * 6); this.lag.z += (lz - this.lag.z) * Math.min(1, dt * 6);
    const hop = c.hy * this.hipY * 2, leanF = c.ln * .5 + clamp(this.lag.z * .035, -.22, .28), leanS = clamp(-this.lag.x * .04, -.3, .3); B.hips.position.y = this.hipY + hop + bob - run * .03; B.hips.rotation.set(leanF * .45 + lie * 1.15, c.tw * .28, leanS * .7 + (s.stun > 0 ? Math.sin(t * 9) * .12 : 0)); B.chest.rotation.set(leanF * .75 + Math.sin(t * 2.3) * .012, c.tw * .72 + Math.sin(this.ph) * -.13 * run, leanS * .4 + c.rl); B.hips.position.x = mv ? (mv.x || 0) : 0; if (mv) { B.hips.rotation.z += -(mv.x || 0) * .9 + (mv.rz || 0); B.chest.rotation.z += (mv.x || 0) * .7 + (mv.rz || 0); } if (s.mood > 0 && p === POSE.pound) B.chest.rotation.z += Math.sin(t * 15) * .08;
    // Brazos: al correr se balancean
    const uL = this.uL || (this.uL = V(0, 0, 0)), fL = this.fL || (this.fL = V(0, 0, 0)), uR = this.uR || (this.uR = V(0, 0, 0)), fR = this.fR || (this.fR = V(0, 0, 0)); uL.copy(c.uL); fL.copy(c.fL); uR.copy(c.uR); fR.copy(c.fR); if (p === POSE.run) { const w = Math.sin(this.ph) * .6 * run; uL.z += w; fL.y += w * .4; uR.z -= w * .5; } if (p === POSE.pound) { const w = Math.sin(t * 15) * .28; fL.z += w; fR.z -= w; } if (p === POSE.up) { uL.x += Math.sin(t * 11) * .16; uR.x += Math.sin(t * 11) * .16; } if (s.stun > 0) { uL.z += Math.sin(t * 6) * .3; uR.z -= Math.sin(t * 6) * .3; }
    this.pd.copy(c.pd); this.pL.set(-c.pd.x, c.pd.y, c.pd.z); let w = 0, tg = null; if (sw && sw.p && s.hitT < .16) { tg = sw.p; w = clamp((.16 - s.hitT) / .1, 0, 1); } else if (s.want && s.ball && !s.pose) { const d = Math.hypot(s.ball[0] - s.x, s.ball[1] - s.y - 1.2, s.ball[2] - s.z); tg = s.ball; w = clamp((2.5 - d) / 1.3, 0, 1); w *= w; }
    if (w > .01) { const left = A.palas[1] && (tg[0] - s.x) * cy - (tg[2] - s.z) * sy > 0; this.reach(left ? 'L' : 'R', tg, w); }
    this.arm('R', uR.normalize(), fR.normalize(), this.pd, Math.max(c.nw, w)); if (A.palas[1]) this.arm('L', uL.normalize(), fL.normalize(), this.pL, Math.max(c.nw, w)); else this.arm('L', uL.normalize(), fL.normalize());
    // Cabeza, ojos y párpados: siguen la bola
    let hy = 0, hx = 0; if (s.ball) { const bx = (s.ball[0] - s.x) * cy - (s.ball[2] - s.z) * sy, bz = (s.ball[0] - s.x) * sy + (s.ball[2] - s.z) * cy, by = s.ball[1] - 1.5; hy = clamp(Math.atan2(bx, Math.max(.3, bz)), -1, 1); hx = clamp(-Math.atan2(by, Math.hypot(bx, bz) + .4), -.85, .5); } if (s.gaze) { hy = s.gaze[0]; hx = s.gaze[1]; }
    const lk = this.look; lk[0] += (hy - lk[0]) * Math.min(1, dt * 9); lk[1] += (hx - lk[1]) * Math.min(1, dt * 9); const sad = s.mood < 0 ? 1 : 0; B.head.rotation.set(lk[1] * .6 * (1 - sad) + c.hp * .6 - leanF * .9 - lie * .75, lk[0] * .6 * (1 - sad) - c.tw * .75, (s.stun > 0 ? Math.sin(t * 8) * .22 : 0) - leanS * .5 + (s.mood > 0 ? Math.sin(t * 7.5) * .1 : 0));
    this.bl -= dt; if (this.bl < 0) this.bl = 1.6 + Math.random() * 3.2; const cl = this.bl < .12 ? 1 : 0, angry = s.want ? .3 : 0; for (const e of A.face.eyes) e.rotation.set(clamp(lk[1] * .4, -.3, .3), clamp(lk[0] * .45, -.4, .4), 0);
    for (const l of A.face.lids) { const op = -.98 + l.tone * 1.5 + angry * .55 + sad * .5 + (s.stun > 0 ? .7 : 0); l.g.rotation.set(cl ? .95 : op, 0, l.s * ((angry * -.6 - l.tilt * (1 - sad)) + sad * .55) * -1); }
    // Piernas
    if (this.has) {
      const dir = a1.set(lx, 0, lz); if (sp > .2) dir.divideScalar(sp); else dir.set(0, 0, 0); const amp = Math.min(this.leg * .85, stride * .32) * Math.min(1, sp / 2), dx = dir.x, dz = dir.z;
      for (const [n, sd, off] of [['L', 1, 0], ['R', -1, Math.PI]]) {
        const w = this.ph + off, cs = Math.cos(w), sn = Math.max(0, Math.sin(w)), T = a2.copy(this.th); T.x *= sd; T.applyEuler(B.hips.rotation).add(B.hips.position); const F = a3.set(this.ft.x * sd * (1 + (1 - run) * .28), this.ft.y, 0); F.x += dx * amp * cs; F.z += dz * amp * cs; F.y += sn * (.07 + .11 * run) * Math.min(1, sp / 1.5) * this.leg * 2.4; if (air || joy > .05) { F.y -= .02; F.z -= sd * .1 + .06; F.y += .08; } if (lie > .02) { F.lerp(a4.set(this.ft.x * sd * 1.3, .18, -this.leg * 1.05), lie); }
        const d = F.sub(T), L = clamp(d.length(), .04, this.leg * .999), l1 = this.l1, l2 = this.l2; d.normalize(); const ca = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), an = Math.acos(ca), pole = a4.set(sd * .22, 0, 1).addScaledVector(d, -(sd * .22 * d.x + d.z)).normalize();
        const kd = V(0, 0, 0).copy(d).multiplyScalar(Math.cos(an)).addScaledVector(pole, Math.sin(an)), kn = kd.clone().multiplyScalar(l1), sh = d.clone().multiplyScalar(L).sub(kn).normalize(); const iq = q2.setFromEuler(B.hips.rotation).invert(); kd.applyQuaternion(iq); sh.applyQuaternion(iq); const dn = this.dn || (this.dn = V(0, -1, 0)); q0.setFromUnitVectors(dn, kd); B['th' + n].quaternion.copy(q0); q1.setFromUnitVectors(dn, sh); B['sh' + n].quaternion.copy(q0).invert().multiply(q1);
        const fw = dz * cs * -.25 * run + (sn > 0 ? sn * .5 * run : 0) + (air ? .5 : 0) + lie * 1.1; q0.setFromEuler(B.hips.rotation).multiply(q1).invert(); q2.setFromEuler(e0.set(fw, sd * .22, 0)); B['ft' + n].quaternion.copy(q0).multiply(q2);
      }
    }
    // Tentáculos, colas, orejas y trompa
    for (let i = 0; i < 6 && B['te' + i + 'a']; i++) { const a = (i + .5) / 6 * Math.PI * 2, w = Math.sin(this.ph * 1.2 + i * 2.1) * .5 * Math.min(1, run + .02) + Math.sin(t * 2.4 + i) * .07 + (air ? -.25 : 0) + joy * .8; B['te' + i + 'a'].rotation.set(-Math.cos(a) * w * .5 + this.lag.z * .035, 0, Math.sin(a) * w * .5 - this.lag.x * .035); B['te' + i + 'b'].rotation.set(-Math.cos(a) * w, 0, Math.sin(a) * w); }
    if (B.tail1) { const w = Math.sin(t * (s.mood > 0 ? 14 : 3) + (sp > 1 ? this.ph : 0)) * (s.mood > 0 ? .4 : .16); B.tail1.rotation.set(-this.lag.z * .02 + bob, w - this.lag.x * .03, 0); if (B.tail2) B.tail2.rotation.set(0, w * .8 - this.lag.x * .03, 0); if (B.tail3) B.tail3.rotation.set(0, w * .6, 0); }
    if (B.earL) { const el = A.kind === 'elefante', w = el ? Math.sin(t * (s.mood > 0 || s.cast > 0 ? 13 : 2.2)) * (s.mood > 0 || s.cast > 0 ? .45 : .1) + run * .3 : sad * .5 + run * -.25; if (el) { B.earL.rotation.y = w; B.earR.rotation.y = -w; } else { B.earL.rotation.set(run * -.35, 0, -w); B.earR.rotation.set(run * -.35, 0, w); } }
    if (B.tr1) { const w = Math.sin(t * 2.6) * .1, u = s.cast > 0 || s.wind > 0 ? -1.15 : s.mood > 0 ? -1.3 + Math.sin(t * 12) * .15 : sad * .25; this.tk = lerp(this.tk || 0, u, Math.min(1, dt * 9)); B.tr1.rotation.set(this.tk + run * .1, w - this.lag.x * .04, 0); B.tr2.rotation.set(this.tk * .35, w * 1.4, 0); }
  }
}
