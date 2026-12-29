// Personaje del jugador (articulado) y peatones (instanciados, animados en el shader).
import * as THREE from 'three';
import { rnd } from './ciudad.js';
const mat = (c, r = .8) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
export function unpack(buf) {          // lee los modelos esculpidos (herramientas/esculpir.py)
  const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), o = 4 + n, out = {};
  for (const k in h) {
    const q = h[k], g = new THREE.BufferGeometry(), I = new Int16Array(buf, o + q.p, q.n * 3), P = new Float32Array(q.n * 3); for (let i = 0; i < P.length; i++) P[i] = I[i] * q.k;
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, o + q.q, q.n * 3), 3, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, o + q.i, q.t), 1)); g.userData.at = a => new Uint8Array(buf, o + q[a], q.n * (a === 'j' || a === 'w' ? 4 : 1)); out[k] = g;
  } return out;
}
export const outlineMat = (w = 1, c = 0x140d1c) => { const m = new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position;{float q=-(modelViewMatrix*vec4(position,1.)).z;transformed+=normal*clamp(q*.0017,.0028,.03)*${w.toFixed(2)};}`); }; m.customProgramCacheKey = () => 'ol' + w; return m; };
const ramp = () => { const d = new Uint8Array(24 * 4); for (let i = 0; i < 24; i++) { const t = i / 23, q = t < .46 ? 92 : t < .56 ? 92 + (t - .46) / .1 * 128 : t < .93 ? 220 : 255; d.set([q, q, q, 255], i * 4); } const x = new THREE.DataTexture(d, 24, 1); x.magFilter = x.minFilter = THREE.LinearFilter; x.needsUpdate = true; return x; };
const rampT = ramp(); const MATS = ['skin', 'hair', 'top', 'trim', 'leg', 'shoe', 'sole', 'acc', 'bag'];
export const CHARS = {
  nil: { price: 0, skin: 0xe2a47c, hair: 0x2a1712, top: 0x24262f, trim: 0xc6ff2e, leg: 0x4b5a4a, shoe: 0xf6f5f0, sole: 0xc6ff2e, acc: 0xc6ff2e, bag: 0xff5a2e, eye: '#6b4a24', brow: '#24130f' },
  julia: { price: 0, skin: 0xf0bd9c, hair: 0xff5fa8, top: 0x18b7b0, trim: 0xffffff, leg: 0x2a2440, shoe: 0xffffff, sole: 0xff5fa8, acc: 0x232030, bag: 0xffc21a, eye: '#1f8f9c', brow: '#8a2c58', f: 1, fr: 1 },
  samir: { price: 1500, skin: 0x8a5636, hair: 0x17100d, top: 0xf2efe6, trim: 0x1c4fa0, leg: 0x23262f, shoe: 0xff6a1a, sole: 0xffffff, acc: 0xff6a1a, bag: 0x1c4fa0, eye: '#3a2212', brow: '#120b08' },
  vera: { price: 3500, skin: 0xcb8a62, hair: 0x6a35d9, top: 0x6a35d9, trim: 0x23e0c8, leg: 0x15151c, shoe: 0x17171d, sole: 0x23e0c8, acc: 0x121218, bag: 0x23e0c8, eye: '#8b3df0', brow: '#371a70', f: 1 },
};
function face(c) {                     // cara pintada: ojos grandes, cejas y sonrisa de medio lado
  const W = 512, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d'), K = W / .34, X = v => W / 2 + v * K, Y = v => (1.80 - v) * K; x.lineCap = 'round'; x.lineJoin = 'round';
  for (const s of [-1, 1]) {
    x.save(); x.translate(X(s * .056), Y(1.628)); x.scale(s, 1); const w = 46, h = c.f ? 39 : 34, shp = () => { x.beginPath(); x.moveTo(-w * .92, 10); x.quadraticCurveTo(-w * .55, -h * .95, w * .25, -h * .92); x.quadraticCurveTo(w * .85, -h * .75, w * 1.06, -h * .28); x.quadraticCurveTo(w * .75, h * .85, 0, h * .82); x.quadraticCurveTo(-w * .7, h * .75, -w * .92, 10); };
    shp(); x.fillStyle = '#fdfcfa'; x.fill(); x.save(); x.clip(); x.fillStyle = 'rgba(60,40,70,.22)'; x.fillRect(-w, -h, w * 2.2, h * .55); const g = x.createLinearGradient(0, -30, 0, 32); g.addColorStop(0, '#140a10'); g.addColorStop(.45, c.eye); g.addColorStop(1, '#ffffffaa'); x.fillStyle = c.eye; x.beginPath(); x.ellipse(-2, 1, 27, 33, 0, 0, 7); x.fill(); x.fillStyle = g; x.fill(); x.strokeStyle = '#180c14'; x.lineWidth = 5; x.stroke(); x.fillStyle = '#0c070b'; x.beginPath(); x.ellipse(-2, 0, 12, 17, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(-2 + s * -10, -13, 9, 11, 0, 0, 7); x.fill(); x.beginPath(); x.arc(-2 + s * 9, 14, 5, 0, 7); x.fill(); x.restore();
    x.strokeStyle = '#1a0d14'; x.lineWidth = c.f ? 11 : 9; x.beginPath(); x.moveTo(-w * .94, 10); x.quadraticCurveTo(-w * .55, -h * .98, w * .25, -h * .95); x.quadraticCurveTo(w * .88, -h * .78, w * 1.1, -h * .28); x.stroke(); if (c.f) { x.lineWidth = 7; x.beginPath(); x.moveTo(w * .95, -h * .5); x.lineTo(w * 1.42, -h * .85); x.moveTo(w * .75, -h * .75); x.lineTo(w * 1.1, -h * 1.15); x.stroke(); }
    x.strokeStyle = c.brow; x.lineWidth = c.f ? 13 : 19; x.beginPath(); x.moveTo(-w * .85, -h * 1.42); x.quadraticCurveTo(w * .1, -h * 1.95, w * 1.2, -h * (1.72 - (s > 0 ? .12 : 0))); x.stroke(); x.fillStyle = 'rgba(235,90,80,.17)'; x.beginPath(); x.ellipse(6, 62, 30, 17, 0, 0, 7); x.fill(); if (c.fr) { x.fillStyle = 'rgba(150,70,40,.5)'; for (const [a, b] of [[-14, 56], [0, 66], [12, 54], [22, 64], [-2, 50]]) { x.beginPath(); x.arc(a, b, 2.6, 0, 7); x.fill(); } } x.restore();
  }
  x.strokeStyle = 'rgba(90,30,24,.55)'; x.lineWidth = 6; x.beginPath(); x.moveTo(X(-.007), Y(1.577)); x.quadraticCurveTo(X(.002), Y(1.572), X(.01), Y(1.579)); x.stroke(); x.strokeStyle = '#5a2020'; x.lineWidth = 8; x.beginPath(); x.moveTo(X(-.028), Y(1.544)); x.quadraticCurveTo(X(.008), Y(1.527), X(.040), Y(1.555)); x.stroke(); x.lineWidth = 5; x.beginPath(); x.moveTo(X(.037), Y(1.562)); x.lineTo(X(.045), Y(1.550)); x.stroke(); x.strokeStyle = 'rgba(200,90,80,.6)'; x.lineWidth = 7; x.beginPath(); x.moveTo(X(-.008), Y(1.522)); x.lineTo(X(.016), Y(1.523)); x.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export const toon = (m, rim = .55) => { const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f?.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{float q=1.-saturate(dot(normalize(vViewPosition),normal));float w=smoothstep(.62,.74,q);outgoingLight+=w*${rim.toFixed(2)}*(diffuseColor.rgb*.8+.12)*(reflectedLight.directDiffuse.g+reflectedLight.indirectDiffuse.g+.05);}\n#include <opaque_fragment>`); }; return m; };
let PK = null; const texF = {}; export const setPeople = p => { PK = p; };
export class Rider {
  constructor(id = 'nil') {
    const c = CHARS[id], src = PK[id], g = this.g = new THREE.Group(), geo = src.clone(), at = src.userData.at, m = at('m'), n = m.length, col = new Float32Array(n * 3), pal = MATS.map(k => new THREE.Color(c[k])); for (let i = 0; i < n; i++) { const q = pal[m[i]]; col[i * 3] = q.r; col[i * 3 + 1] = q.g; col[i * 3 + 2] = q.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setAttribute('fc', new THREE.BufferAttribute(at('f'), 1, true)); geo.setAttribute('skinIndex', new THREE.BufferAttribute(at('j'), 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(at('w'), 4, true));
    const B = {}, bn = (k, p, x, y, z) => { const b = new THREE.Bone(); b.position.set(x, y, z); p.add(b); return B[k] = b; }; this.hip = bn('hip', g, 0, .88, 0); this.torso = bn('torso', this.hip, 0, .02, 0); this.head = bn('head', this.torso, 0, .53, 0); this.L = {};
    for (const [k, s] of [['r', 1], ['l', -1]]) { const a = bn(k + 'a', this.torso, s * .165, .45, 0), f = bn(k + 'f', a, 0, -.26, 0), l = bn(k + 'l', this.hip, s * .09, -.02, 0), q = bn(k + 'n', l, s * .01, -.41, 0); a.rotation.z = s * .62; this.L[k] = { a, f, l, n: q, s }; }
    const sk = new THREE.Skeleton([B.hip, B.torso, B.head, B.ra, B.rf, B.la, B.lf, B.rl, B.rn, B.ll, B.ln]); g.updateMatrixWorld(true); sk.calculateInverses();
    const tx = texF[id] ||= face(c), mt = toon(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: rampT }), .7), f0 = mt.onBeforeCompile;
    mt.onBeforeCompile = (s, r) => { f0(s, r); s.uniforms.uFace = { value: tx }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fc;varying float vF;varying vec3 vR;varying float vNz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvF=fc;vR=position;vNz=normal.z;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vF;varying vec3 vR;varying float vNz;uniform sampler2D uFace;').replace('#include <color_fragment>', '#include <color_fragment>\nif(vF>.9&&vNz>.05&&vR.z>.03){vec4 q=texture2D(uFace,vec2(vR.x/.34+.5,(vR.y-1.46)/.34));diffuseColor.rgb=mix(diffuseColor.rgb,q.rgb,q.a);}'); };
    for (const q of [mt, outlineMat(1)]) { const o = new THREE.SkinnedMesh(geo, q); o.bind(sk, new THREE.Matrix4()); o.frustumCulled = false; o.castShadow = q === mt; o.receiveShadow = q === mt; g.add(o); }
    this.v = [0, 1, 2, 3].map(() => new THREE.Vector3());
  }
  reach(root, el, tgt, l1, l2, pole) {          // IK de dos huesos, tgt en coordenadas del padre de root; el hueso cuelga hacia -y
    const [d, x, y, z] = this.v; d.copy(tgt).sub(root.position); const D = Math.min(d.length(), (l1 + l2) * .999), a = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D)))), b = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + l2 * l2 - D * D) / (2 * l1 * l2))));
    y.copy(d).normalize().negate(); x.crossVectors(y, pole).normalize(); z.crossVectors(x, y); const M = new THREE.Matrix4().makeBasis(x, y, z); root.quaternion.setFromRotationMatrix(M).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -a)); el.rotation.set(Math.PI - b, 0, 0);
  }
  walk(t, sp) {
    const k = Math.min(1, sp / 5.5), A = .25 * Math.min(1, sp) + k * .55, w = Math.sin(t); this.hip.position.set(0, .88 + Math.abs(Math.cos(t)) * .035 * k, 0); this.hip.rotation.set(0, 0, 0); this.torso.rotation.set(k * .22, w * .1 * k, 0); this.head.rotation.set(-k * .15, 0, 0);
    for (const q of [this.L.r, this.L.l]) { const p = w * q.s; q.l.rotation.set(-p * A * 1.1, 0, 0); q.n.rotation.set(Math.max(0, Math.sin(t * 1 + (q.s > 0 ? 1.4 : 1.4 + Math.PI))) * A * 1.5 + .04, 0, 0); q.a.rotation.set(p * A * 1.1, 0, q.s * .16); q.f.rotation.set(-.25 - k * 1.1, 0, 0); }
  }
  /** Postura sobre el patinete. o: {lean, crouch 0-1, drift -1..1 (lado de la curva), air 0-1, whip 0-1 (pies fuera de la tabla), spin 0-1 (manos sueltas), t, sp, pass} */
  ride(S, o = {}) {
    const { lean = 0, crouch: c = .3, drift = 0, air = 0, whip = 0, spin = 0, t = 0, sp = 0 } = o, d = Math.abs(drift), sd = Math.sign(drift), b = Math.sin(t * 9) * Math.min(1, sp / 20) * .006, tuck = Math.max(whip, air * .7), V = this.w ||= [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], [p, pole] = V;
    const hy = S.y + .80 - c * .17 - d * .13 + tuck * .10 + b; this.hip.position.set(-lean * .06 + drift * .11, hy, S.z - .10 - c * .10 - d * .08); this.hip.rotation.set(.10 + c * .12, .42 * (1 - d * .5) + drift * .25, -drift * .16); this.torso.rotation.set(.16 + c * .42 + d * .06 + tuck * .12, -.40 * (1 - d * .5) - drift * .10, -lean * .20 - drift * .14); this.head.rotation.set(-.12 - c * .36, drift * .22 - lean * .1, lean * .26 + drift * .24); this.g.updateMatrixWorld(true);
    for (const [q, i] of [[this.L.r, 0], [this.L.l, 1]]) { p.copy(S.hand[i]); if (!spin && S.dir) p.sub(S.A).applyQuaternion(S.dir.quaternion).add(S.A); if (spin > 0) { p.x += q.s * spin * .22; p.y += spin * .16; p.z -= spin * .16; } this.torso.worldToLocal(this.g.localToWorld(p)); this.reach(q.a, q.f, p, .26, .27, pole.set(q.s * (.42 + d * .35), -1, -.62)); }
    for (const [q, i] of [[this.L.r, 0], [this.L.l, 1]]) { const fr = i === 1, out = d * Math.max(0, q.s * sd); p.set(q.s * .035 + out * q.s * .40, S.y + .075 - out * .13 + tuck * (.16 + whip * .16), S.z + (fr ? .17 : -.19) + out * (fr ? .06 : .42)); this.hip.worldToLocal(this.g.localToWorld(p)); this.reach(q.l, q.n, p, .41, .40, pole.set(q.s * (.30 + d * .3), 0, 1)); }
  }
}
export class Crowd {
  constructor(scene, city, n, uni) {
    this.c = city; this.n = n; this.P = []; const kinds = ['nil', 'vera', 'samir'], per = this.per = Math.ceil(n / 3); this.os = []; this.phs = []; const col = new THREE.Color(), HA = [0x1c120d, 0x4a2b18, 0xb98a4a, 0x8a3b1c, 0x2b2b30, 0xd8d2c8], SK = [0xe8b08a, 0xc98d62, 0x8a5636, 0xf2c6a6, 0x6b4128];
    kinds.forEach((kd, ki) => {
      const src = PK[kd + '_p'], g = src.clone(), mm = src.userData.at('m'), J = src.userData.at('j'), Wt = src.userData.at('w'), nv = mm.length, sw = new Float32Array(nv), gr = new Float32Array(nv);
      for (let i = 0; i < nv; i++) { let q = 0; for (let k = 0; k < 4; k++) { const b = J[i * 4 + k], w = Wt[i * 4 + k] / 255; q += w * ([0, 0, 0, -.7, -.8, .7, .8, 1, 1.05, -1, -1.05][b]); } sw[i] = q; gr[i] = mm[i] === 0 ? 1 : mm[i] === 1 ? 2 : mm[i] === 4 ? 3 : mm[i] === 5 || mm[i] === 6 ? 4 : mm[i] === 7 && kd !== 'samir' ? 2 : 0; }
      const p = g.attributes.position; for (let i = 0; i < nv; i++) { const b = J[i * 4]; if (b >= 3 && b <= 6) { const s = b < 5 ? 1 : -1, x = p.getX(i) - s * .165, y = p.getY(i) - 1.35, c = Math.cos(.45), k = Math.sin(.45) * s; p.setXY(i, s * .165 + x * c + y * k, 1.35 - x * k + y * c); } }
      g.setAttribute('sw', new THREE.BufferAttribute(sw, 1)); g.setAttribute('gr', new THREE.BufferAttribute(gr, 1)); for (const a of ['c1', 'c2', 'c3', 'c4']) g.setAttribute(a, new THREE.InstancedBufferAttribute(new Float32Array(per * 3), 3)); const ph = new THREE.InstancedBufferAttribute(new Float32Array(per * 2), 2); ph.setUsage(THREE.DynamicDrawUsage); g.setAttribute('ph', ph); this.phs.push(ph);
      const m = toon(new THREE.MeshToonMaterial({ gradientMap: rampT }), .5), f0 = m.onBeforeCompile, sh = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float sw,gr;attribute vec3 c1,c2,c3,c4;attribute vec2 ph;varying vec3 vC;').replace('#include <begin_vertex>', 'vec3 transformed=position;vC=gr<.5?c1:gr<1.5?c4:gr<2.5?c3:gr<3.5?c2:vec3(.85);{float h=abs(sw)<.9?1.35:.86,l=max(0.,h-position.y);float a=sin(ph.x)*sw*ph.y;transformed.z+=a*l;transformed.y+=abs(a)*.1*l;}'); }; m.onBeforeCompile = (s, r) => { f0(s, r); sh(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;').replace('#include <color_fragment>', 'diffuseColor.rgb*=vC;'); };
      const o = new THREE.InstancedMesh(g, m, per); o.castShadow = true; o.frustumCulled = false; scene.add(o); this.os.push(o); const set = (a, i, h) => { col.set(h); g.attributes[a].setXYZ(i, col.r, col.g, col.b); };
      for (let i = 0; i < per; i++) { const r = i * 13 + ki * 101; col.setHSL(rnd(r), .25 + .6 * rnd(r + 3), .3 + rnd(r * 11) * .5); g.attributes.c1.setXYZ(i, col.r, col.g, col.b); set('c2', i, [0x26314f, 0x1b1b22, 0x6b6250, 0x3d4a5c, 0xc9bfa8][rnd(r + 5) * 5 | 0]); set('c3', i, HA[rnd(r + 7) * 6 | 0]); set('c4', i, SK[rnd(r + 9) * 5 | 0]); this.P.push({ x: 1e9, z: 0, a: 0, t: 0, v: 1, j: 0, r: rnd(r * 3), o, ph, i }); }
    }); this.n = this.P.length; this.M = new THREE.Matrix4(); this.E = new THREE.Euler(); this.Q = new THREE.Quaternion(); this.Vv = new THREE.Vector3(); this.Sc = new THREE.Vector3();
  }
  spawn(p, x, z, far) {         // en la acera de una calle cercana
    const cs = this.c.cellsAt(x, z, 1); for (let k = 0; k < 6; k++) { const c = cs[Math.random() * cs.length | 0]; if (!c.e.length) continue; const e = c.e[Math.random() * c.e.length | 0]; if (e.cls === 8 || e.cls === 0) continue; const o = this.c.at(e, Math.random() * e.len), s = Math.random() < .5 ? 1 : -1, d = e.cls >= 5 ? (Math.random() - .5) * e.w * .8 : (e.w / 2 + 1.6 + Math.random() * 1.6) * s, X = o.x - o.dz * d, Z = o.z + o.dx * d, D = Math.hypot(X - x, Z - z); if (D > far || D < (this.boot ? 45 : 6) || this.c.inside(X, Z) || this.c.water(X, Z)) continue; p.x = X; p.z = Z; p.e = e; p.a = Math.atan2(o.dx, o.dz) + (Math.random() < .5 ? Math.PI : 0); p.v = .9 + Math.random() * .7; p.j = 0; return; } p.x = 1e9;
  }
  step(dt, X, Z, vx, vz, onDodge) {
    const sp = Math.hypot(vx, vz), F = 95; let q = 0; for (let i = 0; i < this.n; i++) {
      const p = this.P[i]; let dx = p.x - X, dz = p.z - Z, d = Math.hypot(dx, dz); if (d > F + 15) { if (q++ < 3) this.spawn(p, X, Z, F); }
      else {
        if (p.j <= 0 && sp > 5 && d < 3 + sp * .42 && (dx * vx + dz * vz) > 0) { const s = dx * vz - dz * vx > 0 ? 1 : -1, l = sp; p.jx = vz / l * s * 6.5; p.jz = -vx / l * s * 6.5; p.j = .75; p.a = Math.atan2(p.jx, p.jz); if (d < 3.4 + sp * .1) onDodge?.(p); p.n = 0; }
        if (p.j > 0) { p.j -= dt; p.x += p.jx * dt; p.z += p.jz * dt; const h = this.c.hit(p.x, p.z, .3); if (h) { p.x = h.x; p.z = h.z; } } else { const a = p.a, nx = p.x + Math.sin(a) * p.v * dt, nz = p.z + Math.cos(a) * p.v * dt; const h = this.c.hit(nx, nz, .35); if (h) { p.a += 1.8 + Math.random(); p.x = h.x; p.z = h.z; } else { p.x = nx; p.z = nz; } }
        p.t += dt * (p.j > 0 ? 16 : p.v * 4.6);
      }
      if (p.x > 1e8) { this.M.makeScale(0, 0, 0); } else { const j = p.j > 0 ? Math.sin((.75 - p.j) / .75 * Math.PI) * .8 : 0, s = .92 + p.r * .16; this.M.compose(this.Vv.set(p.x, this.c.h(p.x, p.z) + j, p.z), this.Q.setFromEuler(this.E.set(p.j > 0 ? .5 : 0, p.a, 0)), this.Sc.set(s, s, s)); }
      p.o.setMatrixAt(p.i, this.M); p.ph.setXY(p.i, p.t, p.j > 0 ? 1.2 : .42);
    } this.os.forEach((o, i) => { o.instanceMatrix.needsUpdate = this.phs[i].needsUpdate = true; });
  }
}
