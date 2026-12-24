/* Palas: tres formas reales de pádel (redonda, lágrima y diamante) y seis dibujos. */
import * as THREE from 'three';
export const PALAS = [
  { id: 'coco', f: 'r', c: ['#a8622c', '#fff0d2'], up: 'control' }, { id: 'rayo', f: 'l', c: ['#ffd21f', '#1d2a7a'], up: 'reach' }, { id: 'volcan', f: 'd', c: ['#ff4326', '#3a1024'], up: 'power' },
  { id: 'sandia', f: 'r', c: ['#ff5468', '#1f9d4d'], up: 'control', wins: 3 }, { id: 'galaxia', f: 'l', c: ['#4b22b8', '#ff8be0'], up: 'reach', wins: 6 }, { id: 'oro', f: 'd', c: ['#ffc22e', '#ffffff'], up: 'power', wins: 10 },
];
export const palaOf = (id) => PALAS.find((p) => p.id === id) || PALAS[0];
/** La que lleva cada animal cuando no lo manejas tú. */
export const OWN = { gorila: 'volcan', rana: 'rayo', zorro: 'coco', elefante: 'oro', pulpo: 'galaxia', pinguino: 'rayo', camaleon: 'sandia', panda: 'volcan' };
const F = { r: [.182, .365, .125, .1, .56], l: [.176, .41, .1, .095, .58], d: [.176, .47, .075, .135, .585] };
const outline = (o, f) => { const [w, m, k, b, t] = F[f]; o.moveTo(-.024, .13); o.bezierCurveTo(-.06, .2, -w, m - .13, -w, m); o.bezierCurveTo(-w, m + k, -b, t, 0, t); o.bezierCurveTo(b, t, w, m + k, w, m); o.bezierCurveTo(w, m - .13, .06, .2, .024, .13); o.closePath(); };
const holes = (f) => { const y = F[f][1] + (f === 'd' ? -.03 : .005), l = []; for (const [r, n] of [[0, 1], [.052, 6], [.102, 11]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r * 9; l.push([Math.cos(a) * r, y + Math.sin(a) * r]); } return l; };
const X0 = .2, Y0 = .11, H = .5, tex = {}, geo = {}, icon = {};
/** Pinta la cara en un lienzo cuyo origen y escala son los de la pala (y hacia arriba). */
function paint(x, p) {
  const [a, b] = p.c, y = F[p.f][1], disc = (r, c, X = 0, Y = y) => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }, poly = (l, c) => { x.fillStyle = c; x.beginPath(); l.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](u, v)); x.closePath(); x.fill(); };
  x.fillStyle = a; x.fillRect(-X0, Y0 - .02, X0 * 2, H + .04);
  if (p.id === 'coco') { disc(.142, '#7d431b'); disc(.125, b); for (const s of [-1, 0, 1]) disc(.021, '#7d431b', s * .05, y + (s ? .035 : -.03)); }
  if (p.id === 'rayo') { poly([[-.2, .3], [.2, .5], [.2, .62], [-.2, .42]], '#ffef9a'); poly([[.055, y + .15], [-.085, y - .02], [-.012, y - .01], [-.055, y - .16], [.09, y + .035], [.012, y + .025]], b); }
  if (p.id === 'volcan') { poly([[-.2, .1], [.2, .1], [.2, y - .02], [.13, y + .07], [.085, y - .03], [.03, y + .1], [-.03, y - .01], [-.085, y + .075], [-.13, y - .03], [-.2, y + .05]], '#ff9d1f'); poly([[-.2, .1], [.2, .1], [.2, y - .12], [.12, y - .04], [.06, y - .12], [0, y], [-.06, y - .12], [-.12, y - .04], [-.2, y - .12]], '#ffe04a'); }
  if (p.id === 'sandia') { x.fillStyle = b; x.fillRect(-X0, 0, X0 * 2, 1); disc(.155, '#d9f7c8'); disc(.14, a); for (let i = 0; i < 9; i++) { const t = i * 2.4, r = .03 + i * .0105; x.fillStyle = '#2a1018'; x.beginPath(); x.ellipse(Math.cos(t) * r, y + Math.sin(t) * r, .007, .013, t, 0, 7); x.fill(); } }
  if (p.id === 'galaxia') { const g = x.createRadialGradient(0, y, 0, 0, y, .2); g.addColorStop(0, '#ff7bd5'); g.addColorStop(.5, '#7a35e0'); g.addColorStop(1, '#26125f'); x.fillStyle = g; x.fillRect(-X0, 0, X0 * 2, 1); for (let i = 0; i < 46; i++) { const t = i * 2.399, r = .024 * Math.sqrt(i); disc(i % 5 ? .0035 : .009, '#ffffff', Math.cos(t) * r, y + Math.sin(t) * r); } x.strokeStyle = '#ffe28a'; x.lineWidth = .013; x.beginPath(); x.ellipse(0, y, .12, .035, .5, 0, 7); x.stroke(); disc(.045, '#ffd257'); }
  if (p.id === 'oro') { poly([[-.2, .2], [.2, .42], [.2, .5], [-.2, .28]], '#ffe58c'); poly([[-.09, y - .07], [.09, y - .07], [.115, y + .06], [.05, y + .005], [0, y + .095], [-.05, y + .005], [-.115, y + .06]], b); disc(.014, '#ff3b7d', 0, y - .035); }
  x.lineWidth = .036; x.strokeStyle = p.id === 'sandia' ? '#0f6b33' : p.id === 'oro' ? '#e08a00' : p.id === 'coco' ? '#5f2f10' : p.id === 'galaxia' ? '#ff8be0' : b; x.beginPath(); outline(x, p.f); x.stroke();
}
function faceTex(p) { if (tex[p.id]) return tex[p.id]; const c = document.createElement('canvas'), k = 640; c.width = X0 * 2 * k; c.height = H * k; const x = c.getContext('2d'); x.setTransform(k, 0, 0, -k, X0 * k, (Y0 + H) * k); paint(x, p); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (tex[p.id] = t); }
function shapeGeo(f) {
  if (geo[f]) return geo[f]; const s = new THREE.Shape(); outline(s, f); const tri = new THREE.Path(); tri.moveTo(0, .165); tri.lineTo(-.036, .225); tri.lineTo(.036, .225); tri.closePath(); s.holes.push(tri); for (const [a, b] of holes(f)) { const h = new THREE.Path(); h.absarc(a, b, .0115, 0, 6.283, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: .036, bevelEnabled: true, bevelSize: .009, bevelThickness: .009, bevelSegments: 2, curveSegments: 9 }); g.translate(0, 0, -.018); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + X0) / (X0 * 2), (p.getY(i) - Y0) / H); return (geo[f] = g);
}
let grip = null, cap = null;
export function makePala(id) {
  const p = palaOf(id), g = new THREE.Group(); if (!grip) { grip = new THREE.CapsuleGeometry(.023, .15, 4, 10); grip.translate(0, .045, 0); cap = new THREE.CylinderGeometry(.031, .031, .02, 12); cap.translate(0, -.045, 0); }
  const f = new THREE.Mesh(shapeGeo(p.f), new THREE.MeshStandardMaterial({ map: faceTex(p), roughness: .3, metalness: 0 })), h = new THREE.Mesh(grip, new THREE.MeshStandardMaterial({ color: '#f4f6ff', roughness: .8 })), e = new THREE.Mesh(cap, h.material); f.castShadow = true; g.add(f, h, e); g.scale.setScalar(1.34); g.userData.shared = true; return g;
}
export function palaIcon(id) {
  if (icon[id]) return icon[id]; const p = palaOf(id), c = document.createElement('canvas'), k = 150; c.width = 80; c.height = 112; const x = c.getContext('2d'); x.setTransform(k, 0, 0, -k, 40, 92); x.lineCap = 'round'; x.strokeStyle = '#1a1b4b'; x.lineWidth = .075; x.beginPath(); x.moveTo(0, -.05); x.lineTo(0, .16); x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = .042; x.stroke(); x.lineWidth = .034; x.strokeStyle = '#1a1b4b'; x.beginPath(); outline(x, p.f); x.stroke(); x.save(); x.clip(); paint(x, p); x.restore(); x.fillStyle = 'rgba(26,27,75,.55)'; for (const [a, b] of holes(p.f)) { x.beginPath(); x.arc(a, b, .008, 0, 7); x.fill(); } return (icon[id] = c.toDataURL());
}
