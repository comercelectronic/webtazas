// Personaje del jugador (articulado) y peatones (instanciados, animados en el shader).
import * as THREE from 'three';
import { rnd, lessIx } from './ciudad.js';
import { tur, fans, sortida } from './datos.js';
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
export const rampT = ramp(); const MATS = ['skin', 'hair', 'top', 'trim', 'leg', 'shoe', 'sole', 'acc', 'bag'];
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
export let PK = null; const texF = {}; export const setPeople = p => { PK = p; };
// con casco puesto, el pelo y la gorra se recogen por dentro
const HATV = 'if(uHat>.5&&fc>.3&&fc<.8&&position.y>1.66){float q=smoothstep(1.66,1.74,position.y);transformed=mix(transformed,vec3(0.,1.64,-.01)+(transformed-vec3(0.,1.64,-.01))*.72,q);}';
export class Rider {
  constructor(id = 'nil') {
    const hatU = this.hat = { value: 0 }, c = CHARS[id], src = PK[id], g = this.g = new THREE.Group(), geo = src.clone(), at = src.userData.at, m = at('m'), n = m.length, col = new Float32Array(n * 3), pal = MATS.map(k => new THREE.Color(c[k])); for (let i = 0; i < n; i++) { const q = pal[m[i]]; col[i * 3] = q.r; col[i * 3 + 1] = q.g; col[i * 3 + 2] = q.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); const ff = Uint8Array.from(at('f')), jj = at('j'); for (let i = 0; i < n; i++) if ((m[i] === 1 || m[i] === 7 || m[i] === 3) && jj[i * 4] === 2) ff[i] = 128; geo.setAttribute('fc', new THREE.BufferAttribute(ff, 1, true)); geo.setAttribute('skinIndex', new THREE.BufferAttribute(at('j'), 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(at('w'), 4, true));
    const B = {}, bn = (k, p, x, y, z) => { const b = new THREE.Bone(); b.position.set(x, y, z); p.add(b); return B[k] = b; }; this.hip = bn('hip', g, 0, .88, 0); this.torso = bn('torso', this.hip, 0, .02, 0); this.head = bn('head', this.torso, 0, .53, 0); this.L = {};
    for (const [k, s] of [['r', 1], ['l', -1]]) { const a = bn(k + 'a', this.torso, s * .165, .45, 0), f = bn(k + 'f', a, 0, -.26, 0), l = bn(k + 'l', this.hip, s * .09, -.02, 0), q = bn(k + 'n', l, s * .01, -.41, 0); a.rotation.z = s * .62; this.L[k] = { a, f, l, n: q, s }; }
    const sk = new THREE.Skeleton([B.hip, B.torso, B.head, B.ra, B.rf, B.la, B.lf, B.rl, B.rn, B.ll, B.ln]); g.updateMatrixWorld(true); sk.calculateInverses();
    const tx = texF[id] ||= face(c), mt = toon(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: rampT }), .7), f0 = mt.onBeforeCompile;
    mt.onBeforeCompile = (s, r) => { f0(s, r); s.uniforms.uFace = { value: tx }; s.uniforms.uHat = hatU; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fc;uniform float uHat;varying float vF;varying vec3 vR;varying float vNz;').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + HATV + '\nvF=fc;vR=position;vNz=normal.z;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vF;varying vec3 vR;varying float vNz;uniform sampler2D uFace;').replace('#include <color_fragment>', '#include <color_fragment>\nif(vF>.9&&vNz>.05&&vR.z>.03){vec4 q=texture2D(uFace,vec2(vR.x/.34+.5,(vR.y-1.46)/.34));diffuseColor.rgb=mix(diffuseColor.rgb,q.rgb,q.a);}'); };
    const ol = outlineMat(1), f1 = ol.onBeforeCompile; ol.onBeforeCompile = (s, r) => { f1(s, r); s.uniforms.uHat = hatU; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fc;uniform float uHat;').replace('vec3 transformed=position;', 'vec3 transformed=position;' + HATV); }; ol.customProgramCacheKey = () => 'olh'; const thin = new THREE.BufferGeometry(); for (const k in geo.attributes) thin.setAttribute(k, geo.attributes[k]); thin.setIndex(lessIx(geo, .022)); if (Rider.lite) geo.setIndex(lessIx(geo, .012)); for (const q of [mt, ol]) { const o = new THREE.SkinnedMesh(q === ol ? thin : geo, q); o.bind(sk, new THREE.Matrix4()); o.frustumCulled = false; o.castShadow = q === mt; o.receiveShadow = q === mt; g.add(o); }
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
    const { lean = 0, crouch: c = .3, drift = 0, air = 0, whip = 0, spin = 0, t = 0, sp = 0, rear: re = 0 } = o, d = Math.abs(drift), sd = Math.sign(drift), b = Math.sin(t * 9) * Math.min(1, sp / 20) * .006, tuck = Math.max(whip, air * .7), V = this.w ||= [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], [p, pole] = V;
    const hy = S.y + .80 - c * .17 - d * .13 + tuck * .10 + b - re * .13; this.hip.position.set(-lean * .06 + drift * .11, hy, S.z - .10 - c * .10 - d * .08 - re * .27); this.hip.rotation.set(.10 + c * .12, .42 * (1 - d * .5) + drift * .25, -drift * .16); this.torso.rotation.set(.16 + c * .42 + d * .06 + tuck * .12 + re * .40, -.40 * (1 - d * .5) - drift * .10, -lean * .20 - drift * .14); this.head.rotation.set(-.12 - c * .36 + re * .20, drift * .22 - lean * .1, lean * .26 + drift * .24); this.g.updateMatrixWorld(true);
    for (const [q, i] of [[this.L.r, 0], [this.L.l, 1]]) { p.copy(S.hand[i]); if (!spin && S.dir) p.sub(S.A).applyQuaternion(S.dir.quaternion).add(S.A); if (spin > 0) { p.x += q.s * spin * .22; p.y += spin * .16; p.z -= spin * .16; } this.torso.worldToLocal(this.g.localToWorld(p)); this.reach(q.a, q.f, p, .26, .27, pole.set(q.s * (.42 + d * .35), -1, -.62)); }
    for (const [q, i] of [[this.L.r, 0], [this.L.l, 1]]) { const fr = i === 1, out = d * Math.max(0, q.s * sd); p.set(q.s * .035 + out * q.s * .40, S.y + .075 - out * .13 + tuck * (.16 + whip * .16), S.z + (fr ? .17 : -.19) + out * (fr ? .06 : .42)); this.hip.worldToLocal(this.g.localToWorld(p)); this.reach(q.l, q.n, p, .41, .40, pole.set(q.s * (.30 + d * .3), 0, 1)); }
  }
}
// ---------- peatones ----------
const SW = [0, 0, 0, -.7, -.8, .7, .8, 1, 1.05, -1, -1.05];
/** Modelo de peatón listo para instanciar: sw = cuánto se balancea cada vértice al andar, gr = qué color de los cuatro usa. */
export function walkGeo(kd, lod) {
  const src = PK[kd + lod], g = src.clone(), mm = src.userData.at('m'), J = src.userData.at('j'), W = src.userData.at('w'), n = mm.length, sw = new Float32Array(n), gr = new Float32Array(n), p = g.attributes.position, oy = new Float32Array(n * 2); for (let i = 0; i < n; i++) { oy[i * 2] = p.getX(i); oy[i * 2 + 1] = p.getY(i); }      // altura en reposo: decide dónde acaba el pantalón corto aunque la persona esté sentada
  for (let i = 0; i < n; i++) { let q = 0; for (let k = 0; k < 4; k++) q += W[i * 4 + k] / 255 * SW[J[i * 4 + k]]; sw[i] = q; gr[i] = mm[i] === 0 ? 1 : mm[i] === 1 ? 2 : mm[i] === 4 ? 3 : mm[i] === 5 || mm[i] === 6 ? 4 : mm[i] === 7 && kd !== 'samir' ? 2 : 0; }
  for (let i = 0; i < n; i++) { const b = J[i * 4]; if (b >= 3 && b <= 6) { const s = b < 5 ? 1 : -1, x = p.getX(i) - s * .165, y = p.getY(i) - 1.35, c = Math.cos(.45), k = Math.sin(.45) * s; p.setXY(i, s * .165 + x * c + y * k, 1.35 - x * k + y * c); } }
  g.setAttribute('sw', new THREE.BufferAttribute(sw, 1)); g.setAttribute('gr', new THREE.BufferAttribute(gr, 1)); g.setAttribute('oy', new THREE.BufferAttribute(oy, 2)); return g;
}
export function peopleMat() {
  const m = toon(new THREE.MeshToonMaterial({ gradientMap: rampT }), .22), f0 = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f0(s, r); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float sw,gr;attribute vec2 oy;varying vec2 vO;varying vec3 vA,vB;attribute vec3 c1,c2,c3,c4;attribute vec3 ph;varying vec3 vC;').replace('#include <begin_vertex>', 'vec3 transformed=position;vC=gr<.5?abs(c1):gr<1.5?c4:gr<2.5?c3:gr<3.5?abs(c2):vec3(.85);vO=vec2(oy.x*8.5,oy.y);vA=vec3(c2.x<0.&&gr>2.5&&gr<3.5?1.:0.,c1.x<0.&&gr<.5?1.:0.,0.);vB=c4;{float h=abs(sw)<.9?1.35:.86,l=max(0.,h-position.y);float a=sin(ph.x)*sw*ph.y;transformed.z+=a*l;transformed.y+=abs(a)*.1*l;float u=max(0.,position.y-.9);transformed.z+=u*u*ph.z*.6;transformed.y-=u*u*ph.z*.22;}'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC,vA,vB;varying vec2 vO;').replace('#include <color_fragment>', 'vec3 kC=vC;if(vA.x>.5)kC=vO.y<.23?vec3(.92):vO.y<.52?vB:vC;else if(vA.y>.5)kC=fract(vO.x+.25)<.5?vec3(.010,.050,.34):vec3(.36,.008,.045);diffuseColor.rgb*=kC;'); }; return m;
}
const HA = [0x1c120d, 0x4a2b18, 0xb98a4a, 0x5e2c18, 0x2b2b30, 0x6a4a30], SK = [0xe8b08a, 0xc98d62, 0x8a5636, 0xf2c6a6, 0x6b4128], LE = [0x26314f, 0x1b1b22, 0x6b6250, 0x3d4a5c, 0xc9bfa8], CC = new THREE.Color();
export function dress(r, o) { o ||= {};        // ropa y tonos de una persona, siempre los mismos para la misma semilla: 12 números
  const a = [], put = h => { CC.set(h); a.push(CC.r, CC.g, CC.b); }; if (o.top != null) put(o.top); else { CC.setHSL(rnd(r), .25 + .6 * rnd(r + 3), .3 + rnd(r * 11) * .5); a.push(CC.r, CC.g, CC.b); } put(o.leg ?? LE[rnd(r + 5) * 5 | 0]); put(o.hair ?? HA[rnd(r + 7) * 6 | 0]); put(o.skin ?? SK[rnd(r + 9) * 5 | 0]); if (o.str) a[0] = -a[0] - .001; if (o.curt) a[3] = -a[3] - .001; return a;       // rojo negativo: camiseta a rayas · pantalón corto con calcetín
}
// quién pasea por la calle: [peso, velocidad, talla, encorvado, complemento, despiste 0-1]
const WHO = { gent: [30, 1.15, 1, 0, null, .1], mobil: [13, .95, 1, .10, 'mobil', .95], avi: [11, .55, .94, .42, 'basto', .6], carret: [9, .8, .95, .16, 'carret', .5], gos: [9, 1, 1, 0, 'gos', .4], turista: [14, .7, 1, 0, 'barret', .8], maleta: [7, 1.2, 1, .05, 'maleta', .5], corre: [5, 3.1, 1, .12, null, .1], nen: [4, 1.4, .70, 0, null, .4], butaner: [2, 1, 1.02, .2, 'bombona', .2] }, WK = Object.entries(WHO), WT = WK.reduce((s, [, w]) => s + w[0], 0);
// guiris: [peso, velocidad, talla, encorvado, complemento, despiste]
const GUI = { turista: [26, .7, 1.03, 0, 'barret', .85], selfi: [20, .34, 1.02, -.06, 'selfi', .97], mapa: [12, .55, 1, .10, 'mobil', .95], sombrer: [11, .8, 1.03, 0, 'sombrer', .9], maleta: [17, 1.15, 1.02, .05, 'maleta', .5], got: [13, .6, 1.04, .02, 'got', .9], flota: [9, .8, 1.02, 0, 'flota', .8], voltor: [5, 1.35, 1.05, 0, 'maleti', .15] }, CULE = { cule: [6, 1.0, 1, 0, 'bufanda', .5], abanderat: [3, .9, 1.02, 0, 'bandera', .5] }, GK = Object.entries(GUI), GT = GK.reduce((s, [, w]) => s + w[0], 0);
const EXTRA = { guia: [0, .8, 1, 0, 'para', .3], comiat: [0, .75, 1.03, 0, 'sombrer', .95], nuvi: [0, .75, 1.04, 0, 'flota', .95] };
export class Crowd {
  constructor(scene, city, n, uni, acc) {
    this.c = city; this.n = n; this.P = []; this.acc = acc; this.G = {}; const m = peopleMat(), cap = Math.ceil(n * .62);
    for (const kd of ['nil', 'vera', 'samir']) for (const l of ['_p', '_q']) { const g = walkGeo(kd, l), o = new THREE.InstancedMesh(g, m, cap); for (const a of ['c1', 'c2', 'c3', 'c4', 'ph']) { const b = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(a, b); } o.castShadow = l === '_p'; o.receiveShadow = false; o.frustumCulled = false; o.count = 0; scene.add(o); this.G[kd + l] = { o, g, n: 0, cap, who: [] }; }
    for (let i = 0; i < n; i++) { const p = { x: 1e9, z: 0, a: 0, t: rnd(i) * 9, v: 1, j: 0, k: 0, r: rnd(i * 3), i }; this.cast(p, i); this.P.push(p); }
    this.M = new THREE.Matrix4(); this.E = new THREE.Euler(0, 0, 0, 'YXZ'); this.Q = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.Sc = new THREE.Vector3(); this.big = 1;
  }
  cast(p, i) {                 // reparte papeles; cada 23 hay un grupo que en zona turística lleva guía o va de despedida
    const g = i % 23; if (this.n > 30 && g < 7 && i + 6 - g < this.n) { p.grp = 1 + (i / 23 | 0) % 2; p.lead = g ? this.P[i - g] : null; p.ox = g ? [-.7, .7, -1.1, .2, 1.1, -.3][g - 1] : 0; p.oz = g ? -1.1 - (g + 1 >> 1) * .75 : 0; p.base = g % 3 === 1 ? 'mobil' : 'gent'; }
    else if (i % 5 === 3 && this.P[i - 1] && !this.P[i - 1].lead && !this.P[i - 1].grp) { p.base = this.P[i - 1].base === 'corre' ? 'corre' : 'gent'; p.lead = this.P[i - 1]; p.ox = .72; p.oz = .06; }
    else { let q = rnd(i * 7 + 1) * WT; p.base = WK.find(([, w]) => (q -= w[0]) <= 0)[0]; }
    this.wear(p, p.base);
  }
  /** Viste a la persona de su papel. */
  wear(p, who, gui = false) {
    if (p.who === who && p.gui === gui) return; const i = p.i, w = (gui && GUI[who]) || CULE[who] || EXTRA[who] || WHO[who] || WHO.gent, r = i * 13 + (gui ? 400 : 0), red = rnd(i * 3 + 8) < .62; p.who = who; p.gui = gui; p.key = (p.key || p.i) + 1000; p.sp = w[1] * (.88 + p.r * .24); p.s = w[2] * (.95 + p.r * .1); p.hu = w[3]; p.dis = w[5]; p.kd = ['nil', 'vera', 'samir'][i % 3];
    p.ac = p.lead && who === 'gent' ? null : who === 'turista' && p.r < .35 ? 'motxilla' : who === 'comiat' && i % 3 === 0 ? 'got' : w[4];
    p.col = dress(r, who === 'avi' ? { hair: 0xd8d6d2, leg: 0x55504a, top: [0x7a8a6a, 0x8a6a5a, 0x5a6a8a][i % 3] } : who === 'butaner' ? { top: 0xff7a1a, leg: 0x2b3a5a } : who === 'guia' ? { top: 0xffe04a } : who === 'comiat' ? { top: 0xff4fa0, leg: 0xf2ead8, curt: 1, skin: red ? 0xf0a48e : null } : who === 'nuvi' ? { curt: 1, top: 0x23e0c8, leg: 0xff4fa0, skin: 0xe8917c } : who === 'voltor' ? { top: 0x1b1f2b, leg: 0x1b1f2b, hair: 0xc9ccd0, skin: 0xf2c6a6 } : CULE[who] ? { str: 1, top: 0x1c4fa0, leg: [0x26314f, 0x1b1b22, 0x3d4a5c][i % 3], curt: i % 4 === 0 } : who === 'corre' ? { top: [0xc6ff2e, 0xff5fa8, 0x18b7b0][i % 3], leg: 0x15151d } : gui ? { curt: who !== 'mapa', skin: red ? [0xf0a48e, 0xf2b39c, 0xe8917c][i % 3] : null, leg: [0xe3d3ad, 0x7fb0d8, 0xf2ead8, 0x9aa86a][i % 4], hair: [0xe8c878, 0xd98a4a, 0xf0dca8, 0x6a4a30][i * 7 % 4], top: [0xff5436, 0x23b8e0, 0xffd23a, 0xff7bb0, 0xffffff, 0x3fc06a, 0xf28a1c][i * 5 % 7] } : {});
  }
  /** Al aparecer en un sitio: ¿vecino o guiri? */
  mix(p) {
    const T = tur(p.x, p.z), L = p.lead, B = fans(p.x, p.z); if (L ? CULE[L.who] : B > 0 && Math.random() < B * .8) return this.wear(p, L ? p.i % 4 === 1 ? 'abanderat' : 'cule' : p.grp || Math.random() < .3 ? 'abanderat' : 'cule'); if (L) { const g = L.grp; return this.wear(p, g ? L.gui ? L.who === 'nuvi' ? 'comiat' : ['turista', 'selfi', 'mapa'][p.i % 3] : p.base : L.gui && L.who !== 'voltor' ? 'turista' : p.base, !!L.gui && L.who !== 'voltor'); }
    const gu = Math.random() < T * .86; if (p.grp) return this.wear(p, gu || T > .3 ? p.grp > 1 ? 'nuvi' : 'guia' : 'gent', gu || T > .3); if (!gu) return this.wear(p, p.base); const beach = p.z > 1500 && p.x > 2600; let q = Math.random() * GT, k = GK.find(([, w]) => (q -= w[0]) <= 0)?.[0] || 'turista'; if (k === 'flota' && !beach && Math.random() < .6) k = 'selfi'; this.wear(p, k, true);
  }
  spawn(p, x, z, far) {         // en la acera de una calle cercana
    if (p.lead) { const q = p.lead; if (q.x > 1e8) { p.x = 1e9; return; } p.x = q.x + Math.cos(q.a) * p.ox + Math.sin(q.a) * p.oz; p.z = q.z - Math.sin(q.a) * p.ox + Math.cos(q.a) * p.oz; p.a = q.a; return this.mix(p); }
    p.cr = null; if (p.i % 4 === 1 && this.c.sig?.near.length) {        // espera en el semáforo y cruza cuando los coches paran
      const H = this.c.sig.near, h = H[Math.random() * H.length | 0], D = Math.hypot(h.cx - x, h.cz - z); if (h.zebra && D < far && D > (this.boot ? 30 : 12)) { const s = Math.random() < .5 ? 1 : -1, w = h.w / 2 + 1.1 + Math.random() * .8, rx = -Math.cos(h.a), rz = Math.sin(h.a), u = (Math.random() - .5) * 1.8, ox = h.cx + Math.sin(h.a) * u, oz = h.cz + Math.cos(h.a) * u; if (!this.c.inside(ox + rx * w * s, oz + rz * w * s) && !this.c.inside(ox - rx * w * s, oz - rz * w * s)) { p.cr = { h, x1: ox - rx * w * s, z1: oz - rz * w * s, go: 0, d: w * 2 }; p.x = ox + rx * w * s; p.z = oz + rz * w * s; p.a = Math.atan2(-rx * s, -rz * s); p.j = p.k = 0; p.e = h.e; p.sd = s; return this.mix(p); } } }
    const cs = this.c.cellsAt(x, z, 1); for (let k = 0; k < 6; k++) { const c = cs[Math.random() * cs.length | 0]; if (!c.e.length) continue; const e = c.e[Math.random() * c.e.length | 0]; if (e.cls > 7 || e.cls === 0) continue; const es = Math.random() * e.len, o = this.c.at(e, es), s = Math.random() < .5 ? 1 : -1, d = e.cls >= 5 ? (Math.random() - .5) * e.w * .8 : (e.w / 2 + 1.7 + Math.random() * 1.4) * s, X = o.x - o.dz * d, Z = o.z + o.dx * d, D = Math.hypot(X - x, Z - z); if (D > far || D < (this.boot ? 45 : 6) || this.c.inside(X, Z) || this.c.water(X, Z) || sortida(X, Z)) continue; const nr = this.c.near(X, Z, 9, 4); if (nr && nr.d < nr.e.w / 2 + .2) continue; p.x = X; p.z = Z; p.e = e; p.s0 = es; p.dir = Math.random() < .5 ? 1 : -1; p.off = d; p.a = Math.atan2(o.dx * p.dir, o.dz * p.dir); p.j = p.k = 0; return this.mix(p); } p.x = 1e9;
  }
  /** Engancha a la persona a la acera de su calle, por el lado en el que está. */
  join(p) { const q = this.c.near(p.x, p.z, 16, 7); if (!q || q.e.cls === 0) { p.x = 1e9; return; } const o = this.c.at(q.e, q.s, {}); p.e = q.e; p.s0 = q.s; p.off = (p.z - o.z) * o.dx - (p.x - o.x) * o.dz; if (q.e.cls < 5) p.off = (p.off < 0 ? -1 : 1) * Math.max(Math.abs(p.off), q.e.w / 2 + 1.3); p.dir = Math.random() < .5 ? 1 : -1; }
  /** Camina por la acera; en la esquina gira hacia su lado y da la vuelta a la manzana, sin cruzar a lo loco. */
  walk(p, dt) {
    const C = this.c; if (!p.e || p.dir === undefined) return this.join(p); const z0 = p.s0; p.s0 += p.dir * p.sp * dt; const o = this.O ||= {}, hd = p.e.sg?.[p.dir > 0 ? 1 : 0];
    if (hd?.zebra && p.e.cls < 5) { const zs = p.dir > 0 ? p.e.len - hd.sb + 2.3 : hd.sb - 2.3; if ((z0 - zs) * (p.s0 - zs) <= 0 && Math.random() < .42) { C.at(p.e, zs, o); const w = p.e.w / 2 + 1.1 + Math.random() * .7, s = p.off > 0 ? -1 : 1; p.cr = { h: hd, x1: o.x - o.dz * w * s, z1: o.z + o.dx * w * s, go: 0, d: w * 2 }; if (C.inside(p.cr.x1, p.cr.z1)) p.cr = null; else return; } }
    if ((p.i + this.fr) % 50 === 0) { const q = C.near(p.x, p.z, 8, 4); if (q && q.e !== p.e && q.d < q.e.w / 2 - .4 && Math.hypot(p.x - this.X, p.z - this.Z) > 22) { p.x = 1e9; return; } }
    if (p.s0 > p.e.len || p.s0 < 0) {
      C.at(p.e, p.dir > 0 ? p.e.len : 0, o); const tx = o.dx * p.dir, tz = o.dz * p.dir, side = p.off * p.dir > 0 ? 1 : -1, n = p.dir > 0 ? p.e.b : p.e.a; let b = null, bd = 0, ba = -9; for (const e of C.adj[n]) { if (e === p.e || e.cls === 0 || e.cls > 7 || e.len < 6) continue; const d = e.a === n ? 1 : -1, q = C.at(e, d > 0 ? 0 : e.len, {}), ux = q.dx * d, uz = q.dz * d, a = Math.atan2(ux * -tz + uz * tx, ux * tx + uz * tz) * side; if (Math.abs(a) < 2.8 && a > ba) { ba = a; b = e; bd = d; } }
      if (b) { p.e = b; p.dir = bd; p.s0 = bd > 0 ? 0 : b.len; const m = b.cls >= 5 ? Math.min(Math.abs(p.off), b.w * .4) : b.w / 2 + 1.5 + p.r * 1.3; p.off = side * bd * m; } else { p.dir *= -1; p.s0 = Math.min(Math.max(p.s0, 0), p.e.len); }
    }
    C.at(p.e, p.s0, o); const tx = o.x - o.dz * p.off + o.dx * p.dir * 1.2 - p.x, tz = o.z + o.dx * p.off + o.dz * p.dir * 1.2 - p.z, d = Math.hypot(tx, tz); if (d > 14) return this.join(p); const v = Math.min(p.sp * (d > 2.6 ? 1.5 : 1) * dt, d); if (d > .1) { const a = Math.atan2(tx, tz); p.a += Math.atan2(Math.sin(a - p.a), Math.cos(a - p.a)) * Math.min(1, dt * 7); p.x += tx / d * v; p.z += tz / d * v; }
    if ((p.i + (this.fr | 0)) % 3 === 0) { if (C.mt.ramp(p.x, p.z) > 2.4) { p.x = 1e9; return; } const h = C.hit(p.x, p.z, .35); if (h) { p.x = h.x; p.z = h.z; if (p.e.cls < 5) p.off -= Math.sign(p.off) * Math.min(.05, Math.max(0, Math.abs(p.off) - p.e.w / 2 - .5)); else p.off *= .98; } }
  }
  flee(x, z, X, Z) { let b = null, bd = 30; for (const p of this.P) { if (p.lead) continue; const d = p.x > 1e8 ? 1e6 : Math.hypot(p.x - X, p.z - Z); if (d > bd && p.j <= 0) { bd = d; b = p; } } if (!b) return; const a = Math.atan2(x - X, z - Z) + (Math.random() - .5); b.x = x; b.z = z; b.a = a; b.jx = Math.sin(a) * 6; b.jz = Math.cos(a) * 6; b.j = .75; b.k = 0; }
  step(dt, X, Z, vx, vz, onDodge, onHit, yaw) {
    this.fr = (this.fr | 0) + 1; this.X = X; this.Z = Z; const sp = Math.hypot(vx, vz), F = 105, C = this.c; let q = 0; for (const k in this.G) this.G[k].n = 0; this.acc?.begin();
    const fx = Math.sin(yaw ?? 0), fz = Math.cos(yaw ?? 0);
    for (const p of this.P) {
      const dx = p.x - X, dz = p.z - Z, d = Math.hypot(dx, dz); if (d > F + 15) { if (p.lead ? p.lead.x < 1e8 : q++ < 3) this.spawn(p, X, Z, F); if (p.x > 1e8) continue; }
      else {
        let mv = 1; if (p.k > 0) p.k -= dt;
        else {
          if (sp > 5 && p.j <= 0 && d < 1.7 + sp * (.42 - p.dis * .28) + (1 - p.dis) * 1.3 && dx * vx + dz * vz > 0) { const s = dx * vz - dz * vx > 0 ? 1 : -1, l = sp; p.jx = vz / l * s * 6.5; p.jz = -vx / l * s * 6.5; p.j = .75; p.a = Math.atan2(p.jx, p.jz); if (d < 3.4 + sp * .1) onDodge?.(p); }
          if (d < .62 && sp > 4 && onHit) { p.k = 2.6; p.j = 0; p.x += vx * .06; p.z += vz * .06; p.a = Math.atan2(-vx, -vz); onHit(p); }
          else if (p.j > 0) { p.j -= dt; p.x += p.jx * dt; p.z += p.jz * dt; const h = C.hit(p.x, p.z, .3); if (h) { p.x = h.x; p.z = h.z; } }
          else if (p.lead && p.lead.k <= 0) { const l = p.lead, tx = l.x + Math.cos(l.a) * p.ox + Math.sin(l.a) * p.oz, tz = l.z - Math.sin(l.a) * p.ox + Math.cos(l.a) * p.oz, ex = tx - p.x, ez = tz - p.z, e = Math.hypot(ex, ez); if (e > 14) { p.x = tx; p.z = tz; } else if (e > .04) { const v = Math.min(e * 2.2, l.sp + .9) * dt; p.x += ex / e * Math.min(v, e); p.z += ez / e * Math.min(v, e); } p.a += Math.atan2(Math.sin(l.a - p.a), Math.cos(l.a - p.a)) * Math.min(1, dt * 4); }
          else if (p.cr) { const c = p.cr, w = c.h.st === 2 && c.h.left > c.d / p.sp * .8 + .5; if (!c.go && !w) mv = 0; else { c.go = 1; const ex = c.x1 - p.x, ez = c.z1 - p.z, e = Math.hypot(ex, ez), v = p.sp * (c.h.st === 0 ? 1.8 : 1.15) * dt; p.a = Math.atan2(ex, ez); p.x += ex / e * v; p.z += ez / e * v; if (e < .5) { p.cr = null; this.join(p); } } }
          else { this.walk(p, dt); }
          p.t += dt * mv * (p.j > 0 ? 16 : p.sp * (p.who === 'corre' ? 3.6 : 4.6) / p.s);
        }
      }
      if (d > 15 && dx * fx + dz * fz < -4) continue;           // detrás de la cámara
      const g = this.G[p.kd + (d < 28 * this.big ? '_p' : '_q')]; if (g.n >= g.cap) continue; const i = g.n++, dn = p.k > 0 ? Math.min(1, (2.6 - p.k) * 5, p.k * 2.2) : 0, j = p.j > 0 ? Math.sin((.75 - p.j) / .75 * Math.PI) * .8 : 0, y = C.h(p.x, p.z);
      this.M.compose(this.V.set(p.x, y + j - dn * .42 * p.s, p.z), this.Q.setFromEuler(this.E.set(p.j > 0 ? .5 : -dn * .95, p.a, 0)), this.Sc.setScalar(p.s)); g.o.setMatrixAt(i, this.M); const A = g.g.attributes;
      if (g.who[i] !== p.key) { g.who[i] = p.key; g.dirty = true; for (let c = 0; c < 4; c++) A['c' + (c + 1)].setXYZ(i, p.col[c * 3], p.col[c * 3 + 1], p.col[c * 3 + 2]); } A.ph.setXYZ(i, p.t, dn ? 1.1 : p.j > 0 ? 1.2 : p.who === 'corre' ? .85 : .42, p.hu);
      if (p.ac && this.acc && d < 62 && !dn) this.acc.add(p.ac, p, y + j, dt);
    }
    for (const k in this.G) { const g = this.G[k]; g.o.count = g.n; g.o.instanceMatrix.needsUpdate = g.g.attributes.ph.needsUpdate = true; if (g.dirty) { g.dirty = false; for (let c = 1; c < 5; c++) g.g.attributes['c' + c].needsUpdate = true; } } this.acc?.end();
  }
}
