// La vida de la ciudad: complementos de los peatones, gente sentada, castellers, sardanas, gegants, palomas, cotorras y jabalíes.
import * as THREE from 'three';
import { rnd, merge, paint, boxG, cyl } from './ciudad.js';
import { PK, rampT, toon, walkGeo, peopleMat, dress, unpack } from './gente.js';
import { ll } from './datos.js';
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), Y = new THREE.Vector3(0, 1, 0);
const MV = ['paint', 'dark', 'chrome', 'glass', 'coat', 'leg', 'helmet', 'visor', 'light', 'case', 'skin', 'red', 'fur', 'fur2', 'white', 'gold', 'robe', 'trim', 'hair'];
let VD = null; export const setVida = b => { VD = unpack(b); };
/** Modelo con los colores de la paleta horneados; las piezas de `tint` se multiplican por el color de cada ejemplar. */
export function dye(name, pal, tint = []) {
  const src = VD[name], g = src.clone(), m = src.userData.at('m'), n = m.length, a = new Float32Array(n * 3), t = new Float32Array(n), C = MV.map(k => new THREE.Color(pal[k] ?? 0xffffff)), T = MV.map(k => tint.includes(k) ? 1 : 0); for (let i = 0; i < n; i++) { const c = C[m[i]]; a.set([c.r, c.g, c.b], i * 3); t[i] = T[m[i]]; }
  g.setAttribute('kc', new THREE.BufferAttribute(a, 3)); g.setAttribute('tn', new THREE.BufferAttribute(t, 1)); return g;
}
/** Grupo instanciado con dos niveles de detalle. quad > 0: las patas se mueven (altura de la cadera). */
export class Pack2 {
  constructor(scene, name, pal, cap, { tint = [], quad = 0, near = 45, mat = null, cast = true } = {}) {
    this.near = near; this.cap = cap; this.L = ['', '_l'].map((s, k) => {
      const g = dye(name + s, pal, tint), m = mat || toon(new THREE.MeshToonMaterial({ gradientMap: rampT }), .45), f0 = m.onBeforeCompile; for (const [a, n] of [['ic', 3], ['ph', 2]]) { const b = new THREE.InstancedBufferAttribute(new Float32Array(cap * n), n); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(a, b); }
      if (!m.userData.v) { m.userData.v = 1; m.onBeforeCompile = (q, r) => { f0?.call(m, q, r); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 kc,ic;attribute float tn;attribute vec2 ph;varying vec3 vC;').replace('#include <begin_vertex>', `vec3 transformed=position;vC=kc*mix(vec3(1.),ic,tn);${quad ? `{float l=max(0.,${quad.toFixed(3)}-position.y),s=(position.x>0.)==(position.z>0.)?1.:-1.;transformed.z+=sin(ph.x)*s*ph.y*l;transformed.y+=abs(sin(ph.x))*ph.y*.05+max(0.,cos(ph.x)*s)*ph.y*.25*l;}` : ''}`); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;').replace('#include <color_fragment>', 'diffuseColor.rgb*=vC;'); }; }
      const o = new THREE.InstancedMesh(g, m, cap); o.frustumCulled = false; o.castShadow = cast && !k; o.count = 0; scene.add(o); return o;
    }); this.M = new THREE.Matrix4(); this.E = new THREE.Euler(0, 0, 0, 'YXZ'); this.Q = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.S = new THREE.Vector3(); this.C = new THREE.Color();
  }
  begin() { this.L[0].count = this.L[1].count = 0; }
  add(x, y, z, a, d, { s = 1, pit = 0, rol = 0, t = 0, amp = 0, c = 0xffffff } = {}) { const o = this.L[d < this.near ? 0 : 1]; if (o.count >= this.cap) return; const i = o.count++; this.M.compose(this.V.set(x, y, z), this.Q.setFromEuler(this.E.set(pit, a, rol)), this.S.setScalar(s)); o.setMatrixAt(i, this.M); this.C.set(c); o.geometry.attributes.ic.setXYZ(i, this.C.r, this.C.g, this.C.b); o.geometry.attributes.ph.setXY(i, t, amp); }
  end() { for (const o of this.L) { o.instanceMatrix.needsUpdate = o.geometry.attributes.ic.needsUpdate = o.geometry.attributes.ph.needsUpdate = true; } }
}
const FUR = { fur: 0xb98a5a, fur2: 0xf2e6d2, dark: 0x17131a, red: 0xe2402a };
// ---------- lo que lleva la gente ----------
const P = (g, c) => paint(g.index ? g.toNonIndexed() : g, c);
export class Acc {
  constructor(scene, n) {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75, side: THREE.DoubleSide }), G = {
      mobil: [P(boxG(.08, .15, .012, .20, 1.24, .34).rotateX(0), 0x15151d), P(boxG(.068, .13, .004, .20, 1.24, .333), 0xbfe8ff)],
      basto: [P(cyl(.014, .012, .82, 5, .30, .41, .22), 0x6b4526), P(boxG(.03, .03, .12, .30, .82, .20), 0x4a2b18)],
      barret: [P(cyl(.23, .25, .02, 12, 0, 1.76, -.01), 0xf0dcb0), P(cyl(.115, .145, .12, 12, 0, 1.82, -.01), 0xf0dcb0), P(cyl(.147, .149, .03, 12, 0, 1.785, -.01), 0xe2402a), P(boxG(.14, .10, .08, 0, 1.15, .24), 0x22252b), P(cyl(.04, .04, .06, 8, 0, 1.15, .30, 0, Math.PI / 2), 0x55595d)],
      motxilla: [P(boxG(.34, .46, .20, 0, 1.20, -.26), 0xff7a1a), P(boxG(.26, .20, .08, 0, 1.10, -.39), 0x2b3a5a), P(cyl(.05, .05, .34, 7, 0, 1.48, -.26, Math.PI / 2), 0x18b7b0)],
      carret: [P(boxG(.36, .62, .26, .30, .52, -.42).rotateX(0), 0xb8342c), P(boxG(.37, .05, .27, .30, .42, -.42), 0xf2ead8), P(boxG(.37, .05, .27, .30, .62, -.42), 0xf2ead8), P(boxG(.05, .63, .27, .30, .52, -.42), 0x1f7a5c), P(boxG(.40, .10, .30, .30, .87, -.42), 0x8a241e), P(cyl(.09, .09, .05, 10, .14, .10, -.46, Math.PI / 2), 0x222222), P(cyl(.09, .09, .05, 10, .46, .10, -.46, Math.PI / 2), 0x222222), P(boxG(.02, .30, .02, .30, 1.0, -.32), 0x9da2ab), P(cyl(.035, .03, .42, 6, .36, 1.05, -.45), 0xd9a45a)],
      maleta: [P(boxG(.42, .60, .24, .32, .42, -.50), 0x2b8fd0), ...[-.14, 0, .14].map(q => P(boxG(.03, .58, .26, .32 + q, .42, -.50), 0x1d6fa8)), P(boxG(.02, .36, .02, .22, .88, -.44), 0x9da2ab), P(boxG(.02, .36, .02, .42, .88, -.44), 0x9da2ab), P(boxG(.24, .03, .03, .32, 1.05, -.44), 0x22252b), P(cyl(.045, .045, .04, 7, .16, .06, -.50, Math.PI / 2), 0x222222), P(cyl(.045, .045, .04, 7, .48, .06, -.50, Math.PI / 2), 0x222222)],
      selfi: [P(cyl(.011, .011, 1.30, 5, 0, .65, 0).rotateX(.62).translate(.30, .84, .10), 0x22252b), P(boxG(.17, .09, .014, .30, 1.93, .88), 0x15151d), P(boxG(.15, .075, .004, .30, 1.93, .872), 0xbfe8ff), P(cyl(.02, .02, .14, 6, 0, .07, 0).rotateX(.62).translate(.30, .80, .06), 0xff4fa0)],
      sombrer: [P(cyl(.44, .40, .05, 16, 0, 1.76, -.01), 0xf0c23a), P(cyl(.45, .45, .025, 16, 0, 1.795, -.01), 0xd8262e), P(cyl(.07, .17, .26, 12, 0, 1.90, -.01), 0xf0c23a), P(cyl(.165, .178, .05, 12, 0, 1.81, -.01), 0x1f7a3c)],
      got: [P(cyl(.045, .034, .13, 9, .30, .90, .10), 0xf5b32a), P(cyl(.046, .045, .03, 9, .30, .98, .10), 0xfffdf4)],
      flota: [P(new THREE.TorusGeometry(.33, .105, 7, 16).rotateX(Math.PI / 2).translate(0, .98, 0), 0xff6fae), P(cyl(.05, .07, .44, 7, 0, .22, 0).rotateX(-.18).translate(0, 1.0, .42), 0xff6fae), P(boxG(.12, .11, .15, 0, 1.48, .40), 0xff6fae), P(boxG(.06, .06, .10, 0, 1.45, .51), 0x22181c), P(boxG(.13, .03, .03, 0, 1.51, .43), 0xffffff)],
      maleti: [P(boxG(.09, .28, .42, .32, .60, .02), 0x3a1d14), P(boxG(.03, .05, .14, .32, .77, .02), 0xc9a24a), P(boxG(.055, .30, .02, 0, 1.20, .150), 0xd8262e), P(boxG(.24, .05, .05, 0, 1.585, .135), 0x0c0d12)],
      bufanda: [P(new THREE.TorusGeometry(.115, .045, 6, 12).rotateX(Math.PI / 2 - .15).translate(0, 1.44, .01), 0x9c1230), ...[0, 1, 2, 3, 4].map(i => P(boxG(.085, .085, .03, .07, 1.36 - i * .085, .155 - i * .004), i & 1 ? 0x1b3f9c : 0x9c1230)), ...[0, 1, 2].map(i => P(boxG(.085, .085, .03, -.06, 1.36 - i * .085, .155), i & 1 ? 0x9c1230 : 0x1b3f9c))],
      bandera: [P(cyl(.014, .014, 2.0, 5, .30, 1.75, .12), 0xd8dadd), ...[0, 1, 2, 3, 4, 5].map(i => P(boxG(.17, .78, .012, .40 + i * .165, 2.36 - Math.abs(Math.sin(i * .9)) * .05, .12 + Math.sin(i * 1.15) * .07).rotateY(0), i & 1 ? 0x9c1230 : 0x1b3f9c))],
      bombona: [P(cyl(.15, .15, .46, 10, .30, 1.42, -.04), 0xff7a1a), P(cyl(.07, .13, .10, 8, .30, 1.70, -.04), 0xe86a10), P(cyl(.06, .06, .10, 6, .30, 1.78, -.04), 0x3a3f45)],
      para: [P(cyl(.012, .012, .8, 5, .24, 1.95, .06), 0x22252b), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => P(new THREE.ConeGeometry(.42, .20, 1, 1, true, i * Math.PI / 4, Math.PI / 4).translate(.24, 2.36, .06), i & 1 ? 0xffffff : 0xff4fa0))] };
    this.O = {}; for (const k in G) { const o = new THREE.InstancedMesh(merge(G[k].map(g => { g.deleteAttribute('uv'); return g; })), m, Math.ceil(n * .4)); o.frustumCulled = false; o.castShadow = true; o.count = 0; scene.add(o); this.O[k] = o; }
    this.dog = new Pack2(scene, 'gos', FUR, Math.ceil(n * .3), { tint: ['fur'], quad: .32, near: 22 }); const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(Math.ceil(n * .3) * 6), 3)); this.ln = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x2a1f2a })); this.ln.frustumCulled = false; scene.add(this.ln);
    this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.S = new THREE.Vector3();
  }
  begin() { for (const k in this.O) this.O[k].count = 0; this.dog.begin(); this.nl = 0; }
  add(k, p, y, dt) {
    if (k === 'gos') { const s = Math.sin(p.a), c = Math.cos(p.a), w = Math.sin(p.t * .21 + p.i) * .3, x = p.x + s * 1.15 + c * (.55 + w), z = p.z + c * 1.15 - s * (.55 + w), h = y, sc = .7 + p.r * .5; this.dog.add(x, h, z, p.a + Math.cos(p.t * .21 + p.i) * .25, 1, { s: sc, t: p.t * 2.2, amp: .55, c: [0xffffff, 0x4a3a30, 0xf0d8b0, 0x8a5a3a][p.i % 4] }); const L = this.ln.geometry.attributes.position; if (this.nl < L.count - 1) { L.setXYZ(this.nl++, p.x + c * .28, y + .92, p.z - s * .28); L.setXYZ(this.nl++, x + s * .22, h + .5 * sc, z + c * .22); } return; }
    const o = this.O[k]; if (!o || o.count >= o.instanceMatrix.count) return; o.setMatrixAt(o.count++, this.M.compose(this.V.set(p.x, y, p.z), this.Q.setFromAxisAngle(Y, p.a), this.S.setScalar(p.s)));
  }
  end() { for (const k in this.O) this.O[k].instanceMatrix.needsUpdate = true; this.dog.end(); const g = this.ln.geometry; g.setDrawRange(0, this.nl); g.attributes.position.needsUpdate = true; }
}
// ---------- posturas fijas (se calculan una vez moviendo los huesos) ----------
const POSE = {
  dret: b => { b.ra.rotation.z = .12; b.la.rotation.z = -.12; b.rf.rotation.x = b.lf.rotation.x = -.15; },
  seu: b => { b.hip.position.y = .56; b.hip.rotation.x = -.06; for (const [l, n, s] of [['rl', 'rn', 1], ['ll', 'ln', -1]]) { b[l].rotation.set(-1.50, 0, s * .10); b[n].rotation.x = 1.45; } b.ra.rotation.set(-.75, 0, .16); b.rf.rotation.x = -1.35; b.la.rotation.set(-.45, 0, -.12); b.lf.rotation.x = -.75; b.head.rotation.set(.08, .25, 0); },
  pinya: b => { b.torso.rotation.x = .30; for (const [a, f, s] of [['ra', 'rf', 1], ['la', 'lf', -1]]) { b[a].rotation.set(-2.55, 0, s * .12); b[f].rotation.x = -.15; } b.head.rotation.x = .1; },
  casteller: b => { for (const [a, f, s] of [['ra', 'rf', 1], ['la', 'lf', -1]]) { b[a].rotation.set(-1.50, 0, s * .55); b[f].rotation.x = -.35; } b.rl.rotation.z = .07; b.ll.rotation.z = -.07; b.head.rotation.x = .22; },
  enxaneta: b => { b.ra.rotation.set(-3.05, 0, .10); b.la.rotation.z = -.35; b.rl.rotation.z = .16; b.ll.rotation.z = -.16; },
  sardana: b => { for (const [a, f, s] of [['ra', 'rf', 1], ['la', 'lf', -1]]) { b[a].rotation.set(0, 0, s * 1.35); b[f].rotation.set(0, 0, s * 1.25); } },
  foto: b => { b.ra.rotation.set(-1.25, 0, -.12); b.rf.rotation.x = -.95; b.la.rotation.set(-1.25, 0, .12); b.lf.rotation.x = -.95; b.head.rotation.x = -.18; },
  anim: b => { b.ra.rotation.set(-2.85, 0, .22); b.rf.rotation.x = -.15; b.la.rotation.set(-2.75, 0, -.25); b.lf.rotation.x = -.2; b.head.rotation.x = -.16; b.rl.rotation.z = .10; b.ll.rotation.z = -.10; },
  cambrer: b => { b.ra.rotation.set(-.55, 0, .30); b.rf.rotation.x = -2.05; b.la.rotation.set(.15, 0, -.18); b.lf.rotation.x = -1.2; b.rl.rotation.x = -.22; b.ll.rotation.x = .20; b.head.rotation.y = .3; },
  music: b => { b.ra.rotation.set(-.65, 0, .15); b.rf.rotation.set(-1.45, 0, -.5); b.la.rotation.set(-.75, 0, -.5); b.lf.rotation.set(-1.25, 0, .3); b.head.rotation.set(.22, -.2, 0); },
};
const posed = {}; let pMat = null;
function poseGeo(kd, lod, pose) {
  const key = kd + lod + pose; if (posed[key]) return posed[key]; const base = walkGeo(kd, lod), src = PK[kd + lod], J = src.userData.at('j'), W = src.userData.at('w'), p0 = src.attributes.position, n0 = src.attributes.normal, B = {}, g = new THREE.Group(), bn = (k, p, x, y, z) => { const b = new THREE.Bone(); b.position.set(x, y, z); p.add(b); return B[k] = b; };
  const hip = bn('hip', g, 0, .88, 0), tor = bn('torso', hip, 0, .02, 0); bn('head', tor, 0, .53, 0); for (const [k, s] of [['r', 1], ['l', -1]]) { const a = bn(k + 'a', tor, s * .165, .45, 0); bn(k + 'f', a, 0, -.26, 0); const l = bn(k + 'l', hip, s * .09, -.02, 0); bn(k + 'n', l, s * .01, -.41, 0); a.rotation.z = s * .62; }
  const L = [B.hip, B.torso, B.head, B.ra, B.rf, B.la, B.lf, B.rl, B.rn, B.ll, B.ln]; g.updateMatrixWorld(true); const inv = L.map(b => b.matrixWorld.clone().invert()); B.ra.rotation.z = B.la.rotation.z = 0; POSE[pose](B); g.updateMatrixWorld(true); const M = L.map((b, i) => b.matrixWorld.clone().multiply(inv[i])), v = new THREE.Vector3(), a = new THREE.Vector3(), N = new Float32Array(p0.count * 3), Q = new Float32Array(p0.count * 3);
  for (let i = 0; i < p0.count; i++) { a.set(0, 0, 0); for (let k = 0; k < 4; k++) { const w = W[i * 4 + k] / 255; if (w) a.addScaledVector(v.fromBufferAttribute(p0, i).applyMatrix4(M[J[i * 4 + k]]), w); } Q.set([a.x, a.y, a.z], i * 3); v.fromBufferAttribute(n0, i).transformDirection(M[J[i * 4]]); N.set([v.x, v.y, v.z], i * 3); }
  base.setAttribute('position', new THREE.BufferAttribute(Q, 3)); base.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return posed[key] = base;
}
/** Personas quietas: L = [{x,y,z,a,s,pose,kd,r,o (ropa), pit}] → mallas instanciadas (una por modelo y postura). */
export function people(L, lod = '_q', cast = true) {
  pMat ||= peopleMat(); const by = {}; for (const p of L) (by[(p.kd || 'nil') + '|' + (p.pose || 'dret')] ||= []).push(p); const out = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), V = new THREE.Vector3(), S = new THREE.Vector3();
  for (const k in by) { const [kd, ps] = k.split('|'), src = poseGeo(kd, lod, ps), g = new THREE.BufferGeometry(), A = by[k], n = A.length; for (const a in src.attributes) g.setAttribute(a, src.attributes[a]); g.setIndex(src.index); const c = [0, 1, 2, 3].map(() => new Float32Array(n * 3)); const o = new THREE.InstancedMesh(g, pMat, n); A.forEach((p, i) => { const q = dress(p.r ?? i, p.o); for (let j = 0; j < 4; j++) c[j].set(q.slice(j * 3, j * 3 + 3), i * 3); o.setMatrixAt(i, M.compose(V.set(p.x, p.y, p.z), Q.setFromEuler(E.set(p.pit || 0, p.a || 0, 0)), S.setScalar(p.s || 1))); }); c.forEach((q, j) => g.setAttribute('c' + (j + 1), new THREE.InstancedBufferAttribute(q, 3))); g.setAttribute('ph', new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)); o.castShadow = cast; o.computeBoundingSphere(); o.userData.own = g; o.userData.L = A; out.push(o); } return out;
}
const KD = ['nil', 'vera', 'samir'];
/** Gente de las terrazas. sit: [[[x,z], ry, semilla]…] */
export const seated = (sit, h) => people(sit.flatMap(([[x, z], ry, q, busy = .8]) => [-1, 1].filter(s => rnd(q + s * 3 + 9) < busy).map(s => { const a = ry + Math.PI / 2 + (rnd(q) - .5) * .5, X = x + Math.sin(a) * .66 * s, Z = z + Math.cos(a) * .66 * s; return { x: X, y: h(X, Z) + .02, z: Z, a: a + (s > 0 ? Math.PI : 0), s: .97, pose: 'seu', kd: KD[(q + s + 9) % 3], r: q * 7 + s }; })));
/** Camareros: camisa blanca, pantalón negro y la bandeja en alto. */
let trayG = null, trayM = null; export const staff = (L, h) => { const W = L.map(([x, z, a, q]) => ({ x, y: h(x, z) + .02, z, a, pose: 'cambrer', kd: KD[q % 3], r: q * 5, o: { top: 0xf6f3ec, leg: 0x15151d } })), O = people(W); trayG ||= merge([P(new THREE.CylinderGeometry(.19, .17, .025, 12), 0xb9bec2), ...[[-.07, .05, 0xe0502a], [.06, .06, 0xf4d36a], [0, -.08, 0x8a2a1e]].map(([a, b, c]) => P(new THREE.CylinderGeometry(.032, .026, .13, 6).translate(a, .075, b), c))]); trayM ||= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .4, metalness: .2 }); const im = new THREE.InstancedMesh(trayG, trayM, W.length), M = new THREE.Matrix4(); W.forEach((p, i) => { const c = Math.cos(p.a), s = Math.sin(p.a), u = -.30, v = .20; im.setMatrixAt(i, M.makeRotationY(p.a).setPosition(p.x + c * u + s * v, p.y + 1.53, p.z - s * u + c * v)); }); im.computeBoundingSphere(); O.push(im); return O; };
// ---------- escenas fijas de la ciudad ----------
export class Scenes {
  constructor(scene, city, q) {
    this.sc = scene; this.C = city; this.q = q; this.t = 0; const S = this.L = [], add = (lon, lat, f, r = 200, w = 4.5) => { const [x, z] = ll(lon, lat); S.push({ x, z, f, r, w }); };
    const colla = [0xc8161f, 0x1f7a3c, 0x7a1f5a], ring = (n, r, f) => Array.from({ length: n }, (_, i) => f(i / n * TAU, r, i));
    // castell de cuatro: piña, cinco pisos y el enxaneta con el brazo en alto
    const castell = (col, nu = 4, pis = 5) => (x, z, h) => { const o = { top: col, leg: 0xf4f1ea }, L = []; for (const [n, r] of [[10, .95], [16, 1.6], [22, 2.3], [26, 3.0]]) for (const p of ring(n, r, (a, r) => ({ x: x + Math.sin(a) * r, z: z + Math.cos(a) * r, a: a + Math.PI, pose: 'pinya' }))) L.push(p); let y = 0; for (let k = 0; k < pis; k++) { const r = .44 - k * .035, s = 1 - k * .055; for (const p of ring(nu, r, (a, r) => ({ x: x + Math.sin(a + .78) * r, z: z + Math.cos(a + .78) * r, a: a + .78 + Math.PI, dy: y, s, pose: 'casteller', up: 1 }))) L.push(p); y += 1.36 * s; } L.push({ x: x - .15, z, dy: y, s: .70, pose: 'casteller', a: 1.57, up: 1 }, { x: x + .15, z, dy: y, s: .70, pose: 'casteller', a: -1.57, up: 1 }, { x, z, dy: y + .92, s: .60, pose: 'enxaneta', a: .6, up: 1 }); const pub = ring(14, 6.2, (a, r, i) => ({ x: x + Math.sin(a) * (r + rnd(i) * 2.4), z: z + Math.cos(a) * (r + rnd(i) * 2.4), a: a + Math.PI, pose: rnd(i * 3) < .5 ? 'foto' : 'dret', o: null })); L.forEach((p, i) => { p.o = o; p.kd = KD[i % 3]; p.r = i; }); pub.forEach((p, i) => { p.kd = KD[i % 3]; p.r = i * 9 + 5; }); return { L: [...L, ...pub], solid: 3.4, tick: (o, t) => { for (const m of o) if (m.userData.L[0].up) m.position.x = Math.sin(t * 1.7) * .02; } }; };
    add(2.17690, 41.38270, castell(colla[0])); add(2.15653, 41.39975, castell(colla[1], 3, 5)); add(2.18555, 41.40335, castell(colla[2], 4, 4)); add(2.14895, 41.37340, castell(colla[0], 4, 5));
    // sardana: el corro sube y baja y gira despacio; las bolsas, en el centro
    const sard = n => (x, z) => { const r = n * .115 + .3, L = ring(n, r, (a, r, i) => ({ x: Math.sin(a) * r, z: Math.cos(a) * r, a: a + Math.PI, pose: 'sardana', kd: KD[i % 3], r: i * 5, o: rnd(i) < .5 ? { hair: 0xd8d6d2 } : null })); return { L, local: 1, bags: 5, solid: 0, tick: (o, t) => { const s = Math.floor(t * 1.05), u = t * 1.05 - s; for (const m of o) { m.rotation.y = (s % 8 < 4 ? s % 4 + u : 4 - s % 4 - u) * .16; m.position.y = m.userData.y + Math.abs(Math.sin(t * 6.6)) * .07; } } }; };
    add(2.17585, 41.38400, sard(14)); add(2.17618, 41.38418, sard(10)); add(2.15120, 41.37180, sard(16));
    // gegants bailando, con música y público
    const geg = (x, z) => ({ giants: 1, L: [...[-1, 0, 1].map(i => ({ x: x + 3.6 + i * .3, z: z + i * 1.1, a: -1.57, pose: 'music', kd: KD[i + 1], r: i + 50, o: { top: 0x8a1f2c, leg: 0x15151d } })), ...ring(12, 6.5, (a, r, i) => ({ x: x + Math.sin(a) * (r + rnd(i)), z: z + Math.cos(a) * (r + rnd(i)), a: a + Math.PI, pose: rnd(i + 2) < .4 ? 'foto' : 'dret', kd: KD[i % 3], r: i * 3 + 80, s: rnd(i * 5) < .3 ? .7 : 1 }))], solid: 0 });
    add(2.15670, 41.40260, geg); add(2.17370, 41.38185, geg); add(2.18950, 41.37960, geg);
    // culés cantando a las puertas del estadio: saltan todos a una, con banderas a rayas y sin escudos
    const penya = n => (x, z) => { const L = Array.from({ length: n }, (_, i) => { const a = i * 2.4, r = .5 + Math.sqrt(i) * .72; return { x: Math.sin(a) * r, z: Math.cos(a) * r, a: 2.4 + (rnd(i) - .5) * 1.4, pose: rnd(i * 3) < .62 ? 'anim' : 'dret', kd: KD[i % 3], r: i * 7 + 31, s: rnd(i * 5) < .12 ? .72 : 1, o: { str: 1, top: 0x1c4fa0, leg: [0x26314f, 0x1b1b22, 0x3d4a5c][i % 3], curt: i % 4 === 0 } }; }); return { L, local: 1, flags: Math.max(3, n / 5 | 0), solid: 0, fans: 1, tick: (o, t) => { const b = Math.max(0, Math.sin(t * 7.2)) * (t % 16 < 11 ? .20 : 0); for (const m of o) m.position.y = m.userData.y + (m.userData.flag ? b * .5 : b); } }; };
    for (const [a, b, n] of [[2.12055, 41.38170, 34], [2.12480, 41.38010, 28], [2.12350, 41.38265, 24], [2.12180, 41.37870, 20], [2.12800, 41.37990, 14]]) add(a, b, penya(n), 220, 4);
    // turistas haciendo la foto
    const fotos = (n, dx, dz) => (x, z) => ({ L: Array.from({ length: n }, (_, i) => { const u = (rnd(i * 3) - .5) * 9, v = (rnd(i * 7) - .5) * 4, a = Math.atan2(dx, dz); return { x: x + u * Math.cos(a) + v * Math.sin(a), z: z - u * Math.sin(a) + v * Math.cos(a), a: a + (rnd(i) - .5) * .7, pose: rnd(i * 11) < .7 ? 'foto' : 'dret', kd: KD[i % 3], r: i * 17 + 3, o: { skin: rnd(i * 5) < .3 ? 0xf09a80 : null } }; }), solid: 0 });
    add(2.17360, 41.40385, fotos(16, .9, .2)); add(2.16530, 41.39150, fotos(10, -.8, -.7)); add(2.16240, 41.39490, fotos(10, -.6, .8)); add(2.15305, 41.41355, fotos(12, -.8, .3)); add(2.16165, 41.41900, fotos(9, .4, 1));
    // playa: toallas con gente sentada al sol
    const beach = a => (x, z) => { const L = []; for (let i = 0; i < 90 && L.length < 30; i++) { const X = x + (rnd(i * 3) - .5) * 74, Z = z + (rnd(i * 7) - .5) * 74; if (!city.pip(a.r[0], X, Z) || L.some(p => Math.hypot(p.x - X, p.z - Z) < 2.2)) continue; L.push({ x: X, z: Z, a: 2.2 + rnd(i) * .8, pose: 'seu', dy: -.40, kd: KD[i % 3], r: i * 31 + 7, o: { leg: [0x18b7b0, 0xff5436, 0x1d4aa8, 0xffc21a][i % 4] } }); } return { beach: 1, L, solid: 0 }; };
    for (const a of city.areas) { if (a.t !== 7) continue; const b = city.box(a.r[0]); if (b[2] - b[0] < 70 && b[3] - b[1] < 70 || (b[0] + b[2]) * .37 + (b[1] + b[3]) * .335 < 3000) continue; for (let x = b[0] + 35; x < b[2]; x += 74) for (let z = b[1] + 35; z < b[3]; z += 74) S.push({ x, z, f: beach(a), r: 170, w: 0, ok: 1 }); }
    this.towG = P(boxG(.95, .03, 1.75), 0xffffff); this.towM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }); this.bagG = merge([P(boxG(.4, .3, .22, 0, .15, 0), 0xffffff)]);
    this.gig = [new Pack2(scene, 'gegant', { robe: 0x9a1f2c, trim: 0xffc92e, skin: 0xe8b08a, hair: 0x3a2214, gold: 0xffc92e, dark: 0x1a1218, red: 0xc0453a }, 3, { near: 90 }), new Pack2(scene, 'geganta', { robe: 0x1f4fa8, trim: 0xf4f1ea, skin: 0xf0bd9c, hair: 0x8a5a2a, gold: 0xffc92e, dark: 0x1a1218, red: 0xd0384a }, 3, { near: 90 })];
  }
  /** Hueco despejado más cercano: sin muros, sin agua y sin invadir la calzada. */
  open(x, z, w) { const C = this.C, ok = (x, z) => { for (let i = 0; i < 12; i++) for (const r of [w, w * .5, 0]) { const a = i / 12 * TAU, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r; if (C.inside(X, Z) || C.water(X, Z)) return false; } const q = C.near(x, z, 14, 4); return !(q && q.d < q.e.w / 2 + w); }; for (let r = 0; r < 70; r += 3) for (let i = 0, n = Math.max(1, r * 1.3 | 0); i < n; i++) { const a = i / n * TAU, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r; if (ok(X, Z)) return [X, Z]; } return null; }
  step(dt, X, Z) {
    this.t += dt; this.gig.forEach(g => g.begin()); for (const s of this.L) {
      const d = Math.hypot(s.x - X, s.z - Z); if (s.on && d > s.r + 60) { for (const m of s.on) { this.sc.remove(m); m.userData.own?.dispose(); m.dispose?.(); } s.on = null; }
      if (!s.on && d < s.r && !this.busy) { if (!s.ok) { s.ok = 1; const q = this.open(s.x, s.z, s.w); if (!q) { s.r = -1; continue; } [s.x, s.z] = q; } const C = this.C, o = s.f(s.x, s.z), y0 = C.h(s.x, s.z); s.o = o; o.L = o.L.filter(p => { if (o.local) return true; if (!p.up && (C.inside(p.x, p.z) || C.water(p.x, p.z))) return false; p.y = (p.up ? y0 : C.h(p.x, p.z)) + (p.dy || 0); return true; }); if (!o.L.length) { s.r = -1; continue; } if (o.local) o.L.forEach(p => p.y = 0); s.on = people(o.L, this.q > 1 && d < 90 ? '_p' : '_q'); if (o.local) for (const m of s.on) { m.position.set(s.x, y0, s.z); m.userData.y = y0; m.frustumCulled = false; }
        if (o.beach || o.bags) { const N = o.beach ? o.L.length : o.bags, m = new THREE.InstancedMesh(o.beach ? this.towG : this.bagG, this.towM, N), M = new THREE.Matrix4(), c = new THREE.Color(); for (let i = 0; i < N; i++) { const p = o.beach ? o.L[i] : { x: s.x + (rnd(i) - .5) * .9, z: s.z + (rnd(i + 5) - .5) * .9, a: i }; M.makeRotationY(p.a).setPosition(p.x, C.h(p.x, p.z) + .02, p.z); m.setMatrixAt(i, M); m.setColorAt(i, c.setHSL(rnd(i * 5), .75, .58)); } m.receiveShadow = true; m.computeBoundingSphere(); s.on.push(m); }
        if (o.flags) { this.flG ||= merge([P(cyl(.018, .018, 2.6, 5, 0, 1.3, 0), 0xd8dadd), ...Array.from({ length: 7 }, (_, i) => P(boxG(.23, 1.05, .014, .12 + i * .225, 2.02 - Math.abs(Math.sin(i * .8)) * .07, Math.sin(i * 1.05) * .11), i & 1 ? 0x9c1230 : 0x1b3f9c))]); const N = o.flags, m = new THREE.InstancedMesh(this.flG, this.towM, N), M = new THREE.Matrix4(), E = new THREE.Euler(); for (let i = 0; i < N; i++) { const p = o.L[(i * 5 + 1) % o.L.length]; M.makeRotationFromEuler(E.set(-.18, p.a + 1.2 + rnd(i) * .6, .12 * (i & 1 ? 1 : -1))).setPosition(p.x + .25, 1.0, p.z); m.setMatrixAt(i, M); } m.position.set(s.x, y0, s.z); m.castShadow = true; m.frustumCulled = false; m.userData = { y: y0, flag: 1, L: [{}] }; s.on.push(m); }
        for (const m of s.on) this.sc.add(m); if (o.solid && !s.wall) { s.wall = 1; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, b = (i + 1) / 14 * TAU, w = [s.x + Math.sin(a) * o.solid, s.z + Math.cos(a) * o.solid, s.x + Math.sin(b) * o.solid, s.z + Math.cos(b) * o.solid]; C.put(C.key(w[0], w[1]), w); } } }
      if (s.on && d < 160) { s.o.tick?.(s.on.filter(m => m.userData.L), this.t); if (s.o.giants) for (const k of [0, 1]) { const a = this.t * .55 + k * Math.PI, x = s.x + Math.sin(a) * 1.5, z = s.z + Math.cos(a) * 1.5; this.gig[k].add(x, this.C.h(x, z), z, this.t * 1.1 * (k ? -1 : 1), d, { rol: Math.sin(this.t * 2.6 + k) * .05 }); } }
    } this.gig.forEach(g => g.end());
  }
}
// ---------- palomas en las plazas, cotorras en las palmeras y gaviotas en la costa ----------
export class Birds {
  constructor(scene, city, q) {
    this.C = city; const V = [], N = [], K = [], t = (a, b, c, k) => { for (const p of [a, b, c]) { V.push(...p); K.push(k); N.push(0, 1, 0); } };
    t([0, .05, .20], [-.05, .05, -.05], [.05, .05, -.05], 0); t([0, .10, .08], [-.05, .02, -.05], [0, .03, -.24], 0); t([0, .10, .08], [0, .03, -.24], [.05, .02, -.05], 0); t([0, .05, .20], [0, .10, .08], [-.05, .05, -.05], 0); t([0, .05, .20], [.05, .05, -.05], [0, .10, .08], 0); t([0, .12, .16], [-.03, .07, .22], [.03, .07, .22], 0); t([-.05, .06, .06], [-.05, .06, -.10], [-.34, .06, -.06], 1); t([.05, .06, .06], [.34, .06, -.06], [.05, .06, -.10], 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('wg', new THREE.Float32BufferAttribute(K, 1)); const n = this.n = [36, 60, 90][q]; const ph = this.ph = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2); g.setAttribute('ph', ph);
    const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8 }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float wg;attribute vec2 ph;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{float w=wg*abs(position.x);transformed.y+=sin(ph.x)*w*ph.y*1.2;transformed.x*=mix(1.,mix(.32,1.,ph.y),wg);}'); }; const o = this.o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; scene.add(o); this.F = []; const c = new THREE.Color(); for (let f = 0; f < n / 12; f++) { const kd = f % 5 === 3 ? 'cotorra' : f % 5 === 4 ? 'gavina' : 'colom', B = []; for (let i = 0; i < 12; i++) { const k = f * 12 + i; o.setColorAt(k, kd === 'cotorra' ? c.set(0x4fd13a) : kd === 'gavina' ? c.set(0xffffff) : c.setHSL(.6, .08, .35 + rnd(k) * .35)); B.push({ k, ox: 0, oz: 0, x: 1e9, y: 0, z: 0, a: 0, vx: 0, vy: 0, vz: 0 }); } this.F.push({ kd, B, st: 0, x: 1e9, z: 0, t: 0 }); }
    this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.S = new THREE.Vector3(); this.tt = 0;
  }
  place(f, X, Z, back) {
    const C = this.C; for (let k = 0; k < 10; k++) { const a = Math.random() * TAU, r = back ? 60 + Math.random() * 90 : 40 + Math.random() * 110, x = X + Math.sin(a) * r, z = Z + Math.cos(a) * r; if (f.kd === 'gavina') { if (!C.water(x, z)) continue; } else { if (C.inside(x, z) || C.water(x, z)) continue; const q = C.near(x, z, 14, 6); if (q && q.d < q.e.w / 2 + 2) continue; } f.x = x; f.z = z; f.st = f.kd === 'colom' ? 0 : 2; f.t = 0; f.y = C.h(x, z); for (const b of f.B) { b.x = x + (Math.random() - .5) * 7; b.z = z + (Math.random() - .5) * 7; b.y = C.h(b.x, b.z) + (f.st ? 9 + Math.random() * 4 : 0); b.a = Math.random() * TAU; b.vx = b.vy = b.vz = 0; } return; } f.x = 1e9;
  }
  step(dt, X, Z, sp) {
    this.tt += dt; const t = this.tt, C = this.C; for (const f of this.F) {
      const d = Math.hypot(f.x - X, f.z - Z); if (d > 190 || f.st === 1 && f.t > 6) { if (Math.random() < .1) this.place(f, X, Z, d < 1e8); }
      if (f.st === 0 && d < 5 + sp * .45 && sp > 2) { f.st = 1; f.t = 0; this.fly?.(d); for (const b of f.B) { const a = Math.atan2(b.x - X, b.z - Z) + (Math.random() - .5); b.vx = Math.sin(a) * (4 + Math.random() * 4); b.vz = Math.cos(a) * (4 + Math.random() * 4); b.vy = 3.5 + Math.random() * 3; b.a = a; } } f.t += dt;
      for (const [i, b] of f.B.entries()) { let amp = 0, ph = 0; if (b.x < 1e8) {
        if (f.st === 1) { b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vy += (1.2 - b.vy) * dt; amp = 1; ph = t * 34 + i; } else if (f.st === 2) { const r = f.kd === 'gavina' ? 13 + i * 1.6 : 9, w = f.kd === 'gavina' ? .35 : .9, a = t * w + i * (f.kd === 'gavina' ? .9 : .22), q = f.kd === 'cotorra' ? 26 : 1; b.x = f.x + Math.sin(a * (q > 1 ? .55 : 1)) * (r + q); b.z = f.z + Math.cos(a) * (r + (i & 3)); b.y = f.y + (q > 1 ? 9 : 14) + Math.sin(a * 2 + i) * 1.4 + (i & 3) * .5; b.a = a * (q > 1 ? .55 : 1) + 1.57; amp = q > 1 ? .9 : .25 + .3 * Math.max(0, Math.sin(t * .7 + i)); ph = t * (q > 1 ? 30 : 7) + i; }
        else { if (Math.sin(t * 1.3 + i * 2.1) > .3) { b.a += Math.sin(t * .9 + i) * dt * 2; b.x += Math.sin(b.a) * .35 * dt; b.z += Math.cos(b.a) * .35 * dt; } } }
        const s = b.x > 1e8 ? 0 : f.kd === 'gavina' ? 1.9 : 1.05; this.M.compose(this.V.set(b.x, b.y + .06, b.z), this.Q.setFromAxisAngle(Y, b.a), this.S.setScalar(s)); this.o.setMatrixAt(b.k, this.M); this.ph.setXY(b.k, ph, amp); }
    } this.o.instanceMatrix.needsUpdate = this.ph.needsUpdate = true;
  }
}
// ---------- jabalíes: bajan de Collserola a buscar comida, y tú llevas comida en la espalda ----------
export class Boars {
  constructor(scene, city) {
    this.C = city; this.ad = new Pack2(scene, 'senglar', { fur: 0x4d453f, hair: 0x241d1b, skin: 0xa8786c, white: 0xf4ecd8, dark: 0x120d10 }, 8, { quad: .46, near: 40 }); this.ba = new Pack2(scene, 'rayo', { fur: 0x86684a, fur2: 0xe6d2a6, skin: 0xb88a7a, dark: 0x120d10 }, 20, { quad: .23, near: 26 }); this.G = [0, 1, 2].map(i => ({ on: false, B: Array.from({ length: 1 + 3 + i }, (_, k) => ({ baby: k > (i === 2 ? 1 : 0), r: rnd(i * 9 + k), x: 0, z: 0, a: 0, v: 0, t: k })) })); this.w = 0;
  }
  zone(x, z) { return this.C.h(x, z) > 95; }         // laderas de Collserola y barrios de montaña
  place(g, X, Z, phi) { const C = this.C; for (let k = 0; k < 8; k++) { const a = phi + (Math.random() - .5) * 1.5, r = 42 + Math.random() * 45, x = X + Math.sin(a) * r, z = Z + Math.cos(a) * r; if (!this.zone(x, z) || C.inside(x, z) || C.water(x, z)) continue; g.on = true; g.x = x; g.z = z; g.a = Math.random() * TAU; g.st = 'menja'; g.t = 0; g.B.forEach((b, i) => { b.x = x - Math.sin(g.a) * i * .8; b.z = z - Math.cos(g.a) * i * .8; b.a = g.a; b.v = 0; }); return; } }
  /** P: {x,z,v,phi,on}; food: 0-1 temperatura del pedido o null; cb(tipo, jabalí) */
  step(dt, P, food, cb) {
    const near = this.zone(P.x, P.z); this.ad.begin(); this.ba.begin(); const C = this.C, sp = Math.abs(P.v); this.w -= dt;
    for (const g of this.G) {
      if (!g.on) { if (near && this.w <= 0 && !this.off) { this.w = 1.5; this.place(g, P.x, P.z, P.phi || 0); } continue; } const L = g.B[0], d = Math.hypot(L.x - P.x, L.z - P.z); if (d > 150 || !near && d > 90) { g.on = false; continue; } g.t += dt;
      if (g.st === 'menja') { if (food != null && d < 34 && g.t > 1) { g.st = 'caça'; g.t = 0; cb('oloren', L); } else if (d < 7 + sp * .35 && sp > 3) { g.st = 'fuig'; g.t = 0; g.a = Math.atan2(L.x - P.x, L.z - P.z) + (Math.random() - .5); cb('fuig', L); } }
      else if (g.st === 'caça') { if (food == null || g.t > 9 || d > 60) { g.st = 'fuig'; g.t = 0; g.a = Math.atan2(L.x - P.x, L.z - P.z); } } else if (g.t > 4) { g.st = 'menja'; g.t = 0; }
      g.B.forEach((b, i) => {
        let tx, tz, tv; if (g.st === 'caça' && i === 0) { tx = P.x; tz = P.z; tv = Math.min(14.5, Math.max(7.5, sp * .92 + 1)); } else if (i) { const q = g.B[b.baby ? i - 1 : 0]; tx = q.x - Math.sin(q.a) * (b.baby ? .62 : 1.3) + (b.r - .5) * .5; tz = q.z - Math.cos(q.a) * (b.baby ? .62 : 1.3) + (b.r - .5) * .5; const e = Math.hypot(tx - b.x, tz - b.z); tv = clamp(e * 2.6, 0, 13); if (e < .25) tv = 0; } else { const w = g.st === 'fuig' ? 8.5 : Math.sin(g.t * .5 + b.r * 6) > 0 ? .9 : 0; g.a += (Math.random() - .5) * dt * (g.st === 'fuig' ? 1.2 : 2); tx = b.x + Math.sin(g.a) * 4; tz = b.z + Math.cos(g.a) * 4; tv = w; }
        b.v += clamp(tv - b.v, -16 * dt, 11 * dt); if (tv > .1) b.a += clamp(wrap(Math.atan2(tx - b.x, tz - b.z) - b.a), -5 * dt, 5 * dt); const nx = b.x + Math.sin(b.a) * b.v * dt, nz = b.z + Math.cos(b.a) * b.v * dt, h = C.hit(nx, nz, .4); if (h || C.water(nx, nz)) { if (h) { b.x = h.x; b.z = h.z; } if (!i) g.a = b.a + 1.4; } else { b.x = nx; b.z = nz; } b.t += dt * (2 + b.v * (b.baby ? 3.6 : 2.1));
        const e = Math.hypot(b.x - P.x, b.z - P.z); if (e < (b.baby ? .55 : .95) && P.on && (b.cd = b.cd || 0) <= 0) { b.cd = 1.6; cb(g.st === 'caça' && food != null ? 'mossega' : 'xoc', b); if (g.st === 'caça') { g.st = 'fuig'; g.t = 0; g.a = Math.atan2(b.x - P.x, b.z - P.z); } } b.cd = Math.max(0, (b.cd || 0) - dt);
        const e0 = 1, y = C.h(b.x, b.z), pit = Math.atan2(C.h(b.x - Math.sin(b.a) * .5, b.z - Math.cos(b.a) * .5) - C.h(b.x + Math.sin(b.a) * .5, b.z + Math.cos(b.a) * .5), 1); (b.baby ? this.ba : this.ad).add(b.x, y, b.z, b.a, e, { s: b.baby ? .95 + b.r * .2 : 1 + b.r * .15, t: b.t, amp: clamp(b.v * .22, 0, .75), pit: pit + (g.st === 'menja' && !b.baby && b.v < .3 ? .10 : 0) });
      });
    } this.ad.end(); this.ba.end();
  }
}
