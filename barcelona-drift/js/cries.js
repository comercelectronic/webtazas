// Cascos-bestia, crías que viajan en la mochila, el huevo y los panots dorados.
import * as THREE from 'three';
import { unpack, toon, outlineMat, rampT } from './gente.js';
const MT = ['c1', 'c2', 'c3', 'dark', 'white', 'glow'], K = 0x17101f, W = 0xffffff;
let D = null; export const setCries = b => { D = unpack(b); }, hasCries = () => !!D;
const PAL = {
  h_gat: [0xff7a1f, 0xfff1d6, 0x3a1d10], h_cotorra: [0x2fae1c, 0xffd21a, 0xff3d8b], h_senglar: [0x7a4a30, 0xd9a066, 0x2a1a14], h_tauro: [0x2478bf, 0xf2f6f4, 0x173a5e], h_ratpenat: [0x4a2c86, 0x17122a, 0xe0389f, K, W, 0xff4fd8], h_drac: [0x12926f, 0xf7c948, 0xff9a1f, K, W, 0xffe14a],
  h_barretina: [0xd6202a, 0xd6202a, 0xd6202a, 0x1c1622], h_corona: [0xffc21a, 0xe8402a, 0x1d3fd1, K, W, 0x14c39a], h_panot: [0xb9b4aa, 0x8f8a80, 0x8f8a80],
  c_gat: [0xff8a2a, 0xfff1d6, 0x5a2a18], c_cotorra: [0x46c22a, 0xffe14a, 0xff4a8d], c_senglar: [0xa8703f, 0xf0dcb0, 0xe58a78], c_tauro: [0x3f9ad6, 0xf4f8f6, 0x173a5e], c_ratpenat: [0x6a43b8, 0xcdb8ff, 0xff6ab8], c_drac: [0x1fb98c, 0xffe08a, 0xff7a2a],
  ou: [0xfff3d8, 0xff7a4a, 0], ou2: [0xfff3d8, 0xff7a4a, 0],
}, OU = [[0xffe9c9, 0xff7a1f], [0xe4f7c8, 0x39b51d], [0xf0dcc0, 0x8a5230], [0xd8efff, 0x2478bf], [0xe6dcff, 0x6a3bc0], [0xd4f5e6, 0xf3a712]];
const cc = new Map(), OL = {};
function model(n, pal) {
  const k = n + pal.join(), hit = cc.get(k); if (hit) return hit; const s = D[n], g = s.clone(), m = s.userData.at('m'), a = new Float32Array(m.length * 3), C = MT.map((q, i) => new THREE.Color(pal[i] ?? [0, 0, 0, K, W, W][i])); if (pal[5]) C[5].multiplyScalar(2.2); for (let i = 0; i < m.length; i++) { const c = C[m[i]]; a.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); cc.set(k, g); return g;
}
const MAT = () => OL.m ||= toon(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: rampT }), .6), LIN = () => OL.o ||= outlineMat(1);
function obj(n, pal = PAL[n]) { const g = model(n, pal), G = new THREE.Group(), a = new THREE.Mesh(g, MAT()), b = new THREE.Mesh(g, LIN()); a.castShadow = true; G.add(a, b); return G; }
export const HATS = ['gat', 'cotorra', 'senglar', 'tauro', 'ratpenat', 'drac', 'barretina', 'corona', 'panot'], PETS = ['gat', 'cotorra', 'senglar', 'tauro', 'ratpenat', 'drac'];
/** Casco puesto en la cabeza del piloto (los modelos están en coordenadas del cuerpo de pie). */
export function hat(id, rider) { if (!D) return null; const G = obj('h_' + id); G.position.y = -1.43; rider.head.add(G); rider.hat.value = id === 'corona' ? 0 : 1; return G; }
const RAR = { gat: [0x2a2433, 0xffe14a, 0xffc21a], cotorra: [0xf6f4ff, 0xffb8dc, 0x3fb6ff], senglar: [0xf0e6ff, 0xffffff, 0xff9ac4], tauro: [0xffc21a, 0xfff6d0, 0xb06a00], ratpenat: [0xf4f6ff, 0x9fd8ff, 0x3fb6ff], drac: [0xe0301a, 0xffd23a, 0xffd23a] };
export const pet = (id, rar) => obj('c_' + id, rar ? RAR[id] : undefined), egg = (i, crack) => obj(crack ? 'ou2' : 'ou', [...OU[i % 6], 0]);
/** Lo que asoma por la mochila: la cría sentada encima o el huevo dentro de su nido. */
export class Mascota {
  constructor() { this.g = null; this.y = 0; this.vy = 0; }
  set(bag, k) { this.g?.parent?.remove(this.g); this.g = null; this.k = k; if (!k || !bag || !D) return; const G = this.g = new THREE.Group(), o = this.o = k.pet ? pet(k.pet, k.rar) : egg(k.egg, k.crack); o.scale.setScalar(k.pet ? .92 : .8); G.add(o); G.position.set(0, .185, -.01); bag.g.add(G); if (!k.pet) { const n = new THREE.Mesh(new THREE.TorusGeometry(.082, .026, 7, 18).rotateX(Math.PI / 2), OL.n ||= new THREE.MeshStandardMaterial({ color: 0xd8b45a, roughness: 1 })); n.position.y = .012; G.add(n); } }
  /** Muelle: rebota con los baches y se inclina en las curvas. */
  step(dt, tm, ay, lean) { const o = this.o; if (!this.g) return; this.vy += ((-this.y) * 260 - this.vy * 14 - ay * 9) * dt; this.y = Math.max(-.05, Math.min(.12, this.y + this.vy * dt)); const s = this.k.pet ? .92 : .8; o.scale.set(s * (1 - this.y * 1.4), s * (1 + this.y * 2.4), s * (1 - this.y * 1.4)); o.position.y = Math.max(0, this.y) * .6; if (this.k.pet) o.rotation.set(0, Math.PI + Math.sin(tm * .7) * .55 + Math.sin(tm * 2.3) * .12, -lean * .5); else { const q = tm % 4.2; o.rotation.set(0, 0, q < .7 ? Math.sin(q * 34) * .10 * (1 - q / .7) * (this.k.crack ? 2 : 1) : 0); } }
}
// ---------- panots: la baldosa de flor de Barcelona, en oro ----------
const tile = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#ffc21a'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#8a5200'; x.lineWidth = 7; x.strokeRect(5, 5, 118, 118); x.lineWidth = 6; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; x.beginPath(); x.arc(64 + Math.cos(a) * 25, 64 + Math.sin(a) * 25, 19, 0, 7); x.fillStyle = '#ffe48a'; x.fill(); x.stroke(); } x.beginPath(); x.arc(64, 64, 11, 0, 7); x.fillStyle = '#fff6d0'; x.fill(); x.stroke(); x.lineWidth = 4; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; x.beginPath(); x.arc(64 + Math.cos(a) * 62, 64 + Math.sin(a) * 62, 22, 0, 7); x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export class Panots {
  constructor(scene) { const m = new THREE.MeshStandardMaterial({ map: tile(), roughness: .28, metalness: .35, emissive: 0xffa81a, emissiveIntensity: .38 }); this.m = new THREE.InstancedMesh(new THREE.BoxGeometry(.78, .78, .13), m, 8); this.m.frustumCulled = false; this.m.castShadow = true; this.m.count = 0; scene.add(this.m); this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.E = new THREE.Euler(); this.V = new THREE.Vector3(); this.S = new THREE.Vector3(1, 1, 1); }
  draw(L, tm, h) { let n = 0; for (const p of L) { if (n >= 8) break; this.m.setMatrixAt(n++, this.M.compose(this.V.set(p.x, h(p.x, p.z) + 1.05 + Math.sin(tm * 2.2 + p.x) * .10, p.z), this.Q.setFromEuler(this.E.set(0, tm * 2 + p.z, Math.PI / 4)), this.S)); } this.m.count = n; this.m.instanceMatrix.needsUpdate = true; }
}
