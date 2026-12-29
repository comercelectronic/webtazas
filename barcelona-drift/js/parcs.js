// Pistas de trucos: cinco explanadas de la ciudad con rampas de verdad. Todo se puede coger en los dos sentidos, así que nadie se queda atrapado.
// La superficie es una suma de alturas sobre el terreno; el mural del suelo sube por encima de las rampas.
import * as THREE from 'three';
import { t, eur } from './textos.js';
const HL = 26, HW = 14, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
// [id, nombre, x, z, ángulo, escala, paleta]
const L0 = [['forum', 'Fòrum', 5439, -958, 0, 1, 0], ['olimpic', 'Port Olímpic', 3598, 1639, 2.34, 1, 1], ['montjuic', 'Montjuïc', -210, 4117, 0, 1, 2], ['macba', 'MACBA', 1001, 2086, 2.34, .76, 3], ['glories', 'Glòries', 2835, -112, 0, 1, 0]];
// piezas: centro u,v · cruzada · subida · plano · altura · ancho
const PZ = [[-17, 0, 0, 5, 1.6, 1.75, 8], [17, 0, 0, 5, 1.6, 1.95, 8], [0, -9.8, 0, 3.2, .7, 1.05, 3], [0, 9.8, 0, 3.2, .7, 1.05, 3]], PI0 = [4, 3, 1.05];      // y en el centro, una pirámide de cuatro caras
const cara = (d, up, fl, h) => { d = Math.abs(d) - fl / 2; return d <= 0 ? h : d >= up ? 0 : h * Math.pow(1 - d / up, 1.25); };
function alt(u, v) { let y = 0; for (const [a, b, c, up, fl, h, w] of PZ) { const p = c ? v - b : u - a, q = c ? u - a : v - b; if (Math.abs(q) <= w / 2) y = Math.max(y, cara(p, up, fl, h)); } const [up, fl, h] = PI0; return Math.max(y, Math.min(cara(u, up, fl, h), cara(v, up, fl, h))); }
const PAL = [['#efe6d4', '#1d3fd1', '#ff5436', '#ffc81f', '#14c39a'], ['#e3edf2', '#ff5436', '#0f8fd6', '#ffc81f', '#ff7fb0'], ['#f0e8dc', '#14a37c', '#ff7a1f', '#1d3fd1', '#ffc81f'], ['#e9e6e0', '#170f22', '#ff2f92', '#3fb6ff', '#ffd23a']];
function mural(pal, name, k) {      // formas sueltas y trazo negro grueso, de cosecha propia
  const c = document.createElement('canvas'); c.width = 1040; c.height = 560; const x = c.getContext('2d'), [F, ...K] = PAL[pal]; let s = k * 977 + 13; const r = () => (s = s * 16807 % 2147483647) / 2147483647; x.fillStyle = F; x.fillRect(0, 0, 1040, 560); x.lineJoin = x.lineCap = 'round'; x.strokeStyle = '#170f22';
  for (let i = 0; i < 15; i++) { const X = r() * 1040, Y = r() * 560, R = 40 + r() * 85, n = 6; x.fillStyle = K[i % 4]; x.beginPath(); const P = [...Array(n)].map((_, j) => { const a = j / n * 6.283, q = R * (.6 + r() * .6); return [X + Math.cos(a) * q, Y + Math.sin(a) * q]; }); for (let j = 0; j < n; j++) { const a = P[j], b = P[(j + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; j ? x.quadraticCurveTo(...a, ...m) : x.moveTo(...m); } x.quadraticCurveTo(...P[0], (P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2); x.fill(); if (i % 3 === 0) { x.lineWidth = 9; x.stroke(); } }
  x.lineWidth = 10; for (let i = 0; i < 6; i++) { const X = r() * 1000, Y = r() * 520; x.beginPath(); x.moveTo(X, Y); x.bezierCurveTo(X + 120 * r(), Y - 90, X + 160, Y + 120 * r(), X + 220 * r(), Y + 40); x.stroke(); } for (let i = 0; i < 7; i++) { const X = r() * 1040, Y = r() * 560; for (let j = 0; j < 4; j++) { const a = j * .785; x.beginPath(); x.moveTo(X - Math.cos(a) * 22, Y - Math.sin(a) * 22); x.lineTo(X + Math.cos(a) * 22, Y + Math.sin(a) * 22); x.stroke(); } }
  // las rampas, marcadas: borde claro y flechas hacia arriba
  const X = u => (u + HL) * 20, Y = v => (v + HW) * 20; for (const [a, b, , up, fl, , w] of PZ) { x.strokeStyle = '#fff'; x.lineWidth = 7; x.strokeRect(X(a - up - fl / 2), Y(b - w / 2), (2 * up + fl) * 20, w * 20); x.fillStyle = '#170f22'; x.fillRect(X(a - fl / 2), Y(b - w / 2), fl * 20, w * 20); x.fillStyle = '#ffc81f'; for (const sg of [-1, 1]) for (let q = -w / 2 + 1.5; q < w / 2; q += 2.5) { const m = a + sg * (up * .55 + fl / 2), y = b + q; x.beginPath(); x.moveTo(X(m - sg * .8), Y(y)); x.lineTo(X(m + sg * .6), Y(y - .8)); x.lineTo(X(m + sg * .6), Y(y + .8)); x.fill(); x.strokeStyle = '#170f22'; x.lineWidth = 4; x.stroke(); } }
  x.strokeStyle = '#ffc81f'; x.lineWidth = 16; x.strokeRect(8, 8, 1024, 544); const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; return T;
}
function rotul(name) { const c = document.createElement('canvas'); c.width = 512; c.height = 176; const x = c.getContext('2d'); x.fillStyle = '#170f22'; x.fillRect(0, 0, 512, 176); x.fillStyle = '#ffc81f'; x.fillRect(10, 10, 492, 156); x.fillStyle = '#170f22'; x.textAlign = 'center'; x.font = '900 40px Rubik, sans-serif'; x.fillText('PISTA DE TRUCS', 256, 62); x.font = '400 66px Bowlby, sans-serif'; x.fillText(name.toUpperCase(), 256, 136, 470); const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; return T; }
export class Parcs {
  constructor(scene, C, S) {
    this.sc = scene; this.C = C; this.S = S; this.t = 0; this.n = 0; this.cur = null;
    this.L = L0.map(([id, n, x, z, a, k, pal], i) => { for (const u of [-16, 0, 16]) (C.clar ||= []).push([x + Math.sin(a) * u * k, z + Math.cos(a) * u * k, 17 * k]); return { i, id, n, x, z, k, pal, a, s: Math.sin(a), c: Math.cos(a) }; });
  }
  loc(p, x, z) { const a = (x - p.x) / p.k, b = (z - p.z) / p.k; return [a * p.s + b * p.c, a * p.c - b * p.s]; }
  at(x, z, m = 0) { for (const p of this.L) if (Math.abs(x - p.x) < 32 && Math.abs(z - p.z) < 32) { const [u, v] = this.loc(p, x, z); if (Math.abs(u) < HL + m && Math.abs(v) < HW + m) return p; } return null; }
  h(x, z) { for (const p of this.L) if (Math.abs(x - p.x) < 32 && Math.abs(z - p.z) < 32) { const [u, v] = this.loc(p, x, z); if (Math.abs(u) < HL && Math.abs(v) < HW) return alt(u, v) * p.k; } return 0; }
  monta(p) {
    const { C } = this, k = p.k, W = (u, v) => [p.x + (u * p.s + v * p.c) * k, p.z + (u * p.c - v * p.s) * k], g = new THREE.Group(), P = [], UV = [], I = [], st = .5, nu = 2 * HL / st, nv = 2 * HW / st;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = -HL + i * st, v = -HW + j * st, [x, z] = W(u, v); P.push(x - p.x, C.h(x, z) + .05 + alt(u, v) * k, z - p.z); UV.push((u + HL) / (2 * HL), 1 - (v + HW) / (2 * HW)); if (i < nu && j < nv) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); G.setIndex(I); G.computeVertexNormals(); const m = new THREE.Mesh(G, new THREE.MeshStandardMaterial({ map: mural(p.pal, p.n, p.i + 1), color: 0xc4c0bc, roughness: .7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = m.castShadow = true; g.add(m);
    // rótulo con dos postes y focos en las esquinas
    const pal = new THREE.MeshStandardMaterial({ color: 0x2a2430, roughness: .5 }), llum = new THREE.MeshStandardMaterial({ color: 0xfff3cf, emissive: 0xffe2a0, emissiveIntensity: 1.4 }), pos = (o, u, v, y) => { const [x, z] = W(u, v); o.position.set(x - p.x, C.h(x, z) + y, z - p.z); o.rotation.y = p.a; g.add(o); return o; };
    const R = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.2, .16), [pal, pal, pal, pal, new THREE.MeshStandardMaterial({ map: rotul(p.n), roughness: .5 }), new THREE.MeshStandardMaterial({ map: rotul(p.n), roughness: .5 })]); pos(R, -HL - .4, 0, 4.7); for (const s of [-1, 1]) pos(new THREE.Mesh(new THREE.CylinderGeometry(.11, .13, 5.8, 8), pal), -HL - .4, s * 3 / k, 2.9);
    for (const [u, v] of [[-HL, -HW], [-HL, HW], [HL, -HW], [HL, HW]]) { pos(new THREE.Mesh(new THREE.CylinderGeometry(.08, .11, 6.4, 7), pal), u, v, 3.2); pos(new THREE.Mesh(new THREE.BoxGeometry(.9, .22, .5), llum), u * .985, v * .97, 6.4); }
    g.position.set(p.x, 0, p.z); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); this.sc.add(g); p.g = g;
  }
  step(dt, P, G) {
    if ((this.t -= dt) > 0) return; this.t = .2; for (const p of this.L) { const d = Math.hypot(p.x - P.x, p.z - P.z); if (!p.g && d < 420) { this.monta(p); break; } if (p.g) p.g.visible = d < 700 && !this.C.low1 && !this.C.mt.on; }
    const q = this.at(P.x, P.z, 1); if (q !== this.cur) { this.cur = q; this.n = 0; if (q && !(this.S.pa >> q.i & 1)) G.hint(t('paIn', q.n), 5); }
  }
  /** Un truco hecho dentro de la pista. Cinco seguidos sin salir dan el premio de esa pista, una sola vez. */
  truc(G) { const q = this.cur; if (!q || this.S.pa >> q.i & 1) return; this.n++; if (this.n < 5) return; this.S.pa |= 1 << q.i; G.earn(1000); G.prog.q.push([t('paOk', q.n), '+' + eur(1000)]); G.happy(1); G.snd.win(); }
  marks() { return this.L.map(p => ({ x: p.x, z: p.z, c: this.S.pa >> p.i & 1 ? '#c9a5ff' : '#8a3dff', r: 7, sh: 'rampa' })); }
  /** La más cercana que aún no has superado. */
  prop(P) { return this.L.filter(p => !(this.S.pa >> p.i & 1)).map(p => [Math.hypot(p.x - P.x, p.z - P.z), p]).sort((a, b) => a[0] - b[0])[0]?.[1]; }
}
