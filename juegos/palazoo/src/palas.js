/* Palas: tres formas reales de pádel (redonda, lágrima y diamante) y seis dibujos. */
import * as THREE from 'three';
export const PALAS = [
  { id: 'carbono', f: 'r', c: ['#15161f', '#c6ff1a'], up: 'control' }, { id: 'rayo', f: 'l', c: ['#10142e', '#22d3ff'], up: 'reach' }, { id: 'volcan', f: 'd', c: ['#160d14', '#ff4a1f'], up: 'power' },
  { id: 'calavera', f: 'r', c: ['#f2f3f8', '#14121a'], up: 'control', wins: 3 }, { id: 'galaxia', f: 'l', c: ['#1c0f4a', '#ff4fd8'], up: 'reach', wins: 6 }, { id: 'oro', f: 'd', c: ['#ffc22e', '#17141f'], up: 'power', wins: 10 }, { id: 'laurel', f: 'l', c: ['#0b2a22', '#ffd45e'], up: 'control', copas: 3 },
];
export const palaOf = (id) => PALAS.find((p) => p.id === id) || PALAS[0];
/** La que lleva cada animal cuando no lo manejas tú. */
export const OWN = { gorila: 'volcan', rana: 'carbono', zorro: 'volcan', elefante: 'oro', pulpo: 'galaxia', lobo: 'rayo', camaleon: 'galaxia', toro: 'calavera' };
const F = { r: [.182, .365, .125, .1, .56], l: [.176, .41, .1, .095, .58], d: [.176, .47, .075, .135, .585] };
const outline = (o, f) => { const [w, m, k, b, t] = F[f]; o.moveTo(-.024, .13); o.bezierCurveTo(-.06, .2, -w, m - .13, -w, m); o.bezierCurveTo(-w, m + k, -b, t, 0, t); o.bezierCurveTo(b, t, w, m + k, w, m); o.bezierCurveTo(w, m - .13, .06, .2, .024, .13); o.closePath(); };
const holes = (f) => { const y = F[f][1] + (f === 'd' ? -.03 : .005), l = []; for (const [r, n] of [[0, 1], [.052, 6], [.102, 11]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r * 9; l.push([Math.cos(a) * r, y + Math.sin(a) * r]); } return l; };
const X0 = .2, Y0 = .11, H = .5, tex = {}, geo = {}, icon = {};
/** Pinta la cara en un lienzo cuyo origen y escala son los de la pala (y hacia arriba). */
function paint(x, p) {
  const [a, b] = p.c, y = F[p.f][1], disc = (r, c, X = 0, Y = y) => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }, poly = (l, c) => { x.fillStyle = c; x.beginPath(); l.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](u, v)); x.closePath(); x.fill(); };
  x.fillStyle = a; x.fillRect(-X0, Y0 - .02, X0 * 2, H + .04);
  const line = (l, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = 'miter'; x.beginPath(); l.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](u, v)); x.stroke(); };
  if (p.id === 'carbono') { for (let i = -20; i < 30; i++) line([[-.2, i * .026], [.2, i * .026 + .2]], i % 2 ? '#1e202c' : '#262936', .011); poly([[-.2, y - .1], [.2, y + .06], [.2, y + .13], [-.2, y - .03]], b); poly([[-.2, y + .0], [.2, y + .16], [.2, y + .18], [-.2, y + .02]], '#ffffff'); }
  if (p.id === 'rayo') { for (const k of [-.11, .11]) line([[k + .03, y + .24], [k - .035, y + .03], [k + .03, y + .045], [k - .03, y - .24]], '#22d3ff55', .02); poly([[.06, y + .17], [-.1, y - .025], [-.015, y - .012], [-.06, y - .18], [.105, y + .04], [.015, y + .028]], b); poly([[.03, y + .1], [-.055, y - .003], [.005, y + .006], [-.03, y - .1], [.06, y + .027], [.0, y + .018]], '#e9fcff'); }
  if (p.id === 'volcan') { poly([[-.2, .1], [.2, .1], [.2, y - .02], [.15, y + .09], [.1, y - .03], [.045, y + .13], [-.01, y - .01], [-.075, y + .1], [-.12, y - .03], [-.2, y + .07]], '#d81f2a'); poly([[-.2, .1], [.2, .1], [.2, y - .09], [.13, y], [.08, y - .09], [.03, y + .04], [-.03, y - .08], [-.09, y + .01], [-.13, y - .1], [-.2, y - .04]], b); poly([[-.2, .1], [.2, .1], [.2, y - .16], [.11, y - .08], [.05, y - .16], [0, y - .05], [-.06, y - .16], [-.12, y - .09], [-.2, y - .16]], '#ffd21f'); }
  if (p.id === 'calavera') { disc(.108, b, 0, y + .025); x.fillStyle = b; x.fillRect(-.06, y - .125, .12, .08); for (const s of [1, -1]) poly([[s * .016, y + .03], [s * .078, y + .052], [s * .074, y - .012], [s * .03, y - .022]], a); poly([[0, y - .02], [.016, y - .05], [-.016, y - .05]], a); for (const s of [-.03, 0, .03]) line([[s, y - .128], [s, y - .078]], a, .008); }
  if (p.id === 'galaxia') { const g = x.createRadialGradient(-.05, y + .05, 0, 0, y, .24); g.addColorStop(0, '#ff4fd8'); g.addColorStop(.45, '#5a22d8'); g.addColorStop(1, '#120a33'); x.fillStyle = g; x.fillRect(-X0, 0, X0 * 2, 1); for (let i = 0; i < 60; i++) { const t = i * 2.399, r = .022 * Math.sqrt(i); disc(i % 6 ? .0028 : .007, '#ffffff', Math.cos(t) * r, y + Math.sin(t) * r); } line([[-.2, y - .13], [.2, y + .05]], '#2ff0ff', .012); line([[-.2, y - .16], [.2, y + .02]], '#ff4fd8', .008); }
  if (p.id === 'oro') { poly([[-.2, .2], [.2, .42], [.2, .52], [-.2, .3]], '#ffe89a'); poly([[-.1, y - .075], [.1, y - .075], [.13, y + .075], [.055, y + .01], [0, y + .115], [-.055, y + .01], [-.13, y + .075]], b); }
  if (p.id === 'laurel') { const g = x.createLinearGradient(0, y - .2, 0, y + .2); g.addColorStop(0, '#06332a'); g.addColorStop(1, '#0fae7c'); x.fillStyle = g; x.fillRect(-X0, 0, X0 * 2, 1); for (const s of [-1, 1]) { line([[s * .02, y - .13], [s * .095, y - .07], [s * .118, y + .02], [s * .085, y + .11]], b, .01); for (let i = 0; i < 6; i++) { const t = i / 5, X = s * (.045 + Math.sin(t * 2.4 + .35) * .075), Y = y - .115 + t * .215; poly([[X, Y], [X + s * .042, Y + .03], [X + s * .012, Y + .05]], b); poly([[X, Y], [X - s * .032, Y + .036], [X - s * .002, Y + .046]], '#fff1bf'); } } const st = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? .022 : .052; st.push([Math.cos(a) * R, y - .01 + Math.sin(a) * R]); } poly(st, '#ffffff'); }
  x.lineWidth = .036; x.strokeStyle = p.id === 'oro' ? '#17141f' : b; x.beginPath(); outline(x, p.f); x.stroke();
}
function faceTex(p) { if (tex[p.id]) return tex[p.id]; const c = document.createElement('canvas'), k = 640; c.width = X0 * 2 * k; c.height = H * k; const x = c.getContext('2d'); x.setTransform(k, 0, 0, -k, X0 * k, (Y0 + H) * k); paint(x, p); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (tex[p.id] = t); }
function shapeGeo(f) {
  if (geo[f]) return geo[f]; const s = new THREE.Shape(); outline(s, f); const tri = new THREE.Path(); tri.moveTo(0, .165); tri.lineTo(-.036, .225); tri.lineTo(.036, .225); tri.closePath(); s.holes.push(tri); for (const [a, b] of holes(f)) { const h = new THREE.Path(); h.absarc(a, b, .0115, 0, 6.283, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: .036, bevelEnabled: true, bevelSize: .009, bevelThickness: .009, bevelSegments: 2, curveSegments: 9 }); g.translate(0, 0, -.018); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + X0) / (X0 * 2), (p.getY(i) - Y0) / H); return (geo[f] = g);
}
let grip = null, cap = null;
export function makePala(id) {
  const p = palaOf(id), g = new THREE.Group(); if (!grip) { grip = new THREE.CapsuleGeometry(.023, .15, 4, 10); grip.translate(0, .045, 0); cap = new THREE.CylinderGeometry(.031, .031, .02, 12); cap.translate(0, -.045, 0); }
  const f = new THREE.Mesh(shapeGeo(p.f), new THREE.MeshStandardMaterial({ map: faceTex(p), roughness: .3, metalness: 0 })), h = new THREE.Mesh(grip, new THREE.MeshStandardMaterial({ color: '#23253a', roughness: .85 })), e = new THREE.Mesh(cap, h.material); f.castShadow = true; g.add(f, h, e); g.scale.setScalar(1.22); g.userData.shared = true; return g;
}
export function palaIcon(id) {
  if (icon[id]) return icon[id]; const p = palaOf(id), c = document.createElement('canvas'), k = 150; c.width = 80; c.height = 112; const x = c.getContext('2d'); x.setTransform(k, 0, 0, -k, 40, 92); x.lineCap = 'round'; x.strokeStyle = '#1a1b4b'; x.lineWidth = .075; x.beginPath(); x.moveTo(0, -.05); x.lineTo(0, .16); x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = .042; x.stroke(); x.lineWidth = .034; x.strokeStyle = '#1a1b4b'; x.beginPath(); outline(x, p.f); x.stroke(); x.save(); x.clip(); paint(x, p); x.restore(); x.fillStyle = 'rgba(26,27,75,.55)'; for (const [a, b] of holes(p.f)) { x.beginPath(); x.arc(a, b, .008, 0, 7); x.fill(); } return (icon[id] = c.toDataURL());
}
