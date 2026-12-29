// Locales del mapa: taller, ropa, hospital y comisaría. Un tótem en la acera y un círculo en la calzada; se entra parando dentro.
// Son genéricos y sin logotipos, con el rótulo en catalán como el resto de la ciudad.
import * as THREE from 'three';
import { t, eur } from './textos.js';
import { ll } from './datos.js';
import { Marker } from './mundo.js';
const TIP = { taller: ['TALLER', '#ff7a1f', '#fff6e4'], roba: ['ROBA', '#ff2f92', '#fff6e4'], hospital: ['HOSPITAL', '#fffdf6', '#d3141c'], comi: ['COMISSARIA', '#1a3f9c', '#fffdf6'] };
// tipo, lon, lat, nombre
const L0 = [['taller', 2.1722, 41.3866, 'Centre'], ['taller', 2.1610, 41.3868, 'Eixample'], ['taller', 2.1890, 41.3785, 'Barceloneta'], ['taller', 2.1995, 41.4010, 'Poblenou'], ['taller', 2.1560, 41.4025, 'Gràcia'], ['taller', 2.1385, 41.3760, 'Sants'], ['taller', 2.1755, 41.4180, 'Guinardó'], ['taller', 2.2160, 41.4095, 'Fòrum'], ['taller', 2.1290, 41.3920, 'Les Corts'],
  ['roba', 2.1688, 41.3893, 'Passeig de Gràcia'], ['roba', 2.1741, 41.3830, 'Gòtic'], ['roba', 2.1825, 41.3860, 'Born'], ['roba', 2.1575, 41.3990, 'Gràcia'], ['roba', 2.1345, 41.3895, 'Diagonal'], ['roba', 2.1880, 41.4050, 'Glòries'],
  ['hospital', 2.1524, 41.3893, 'Clínic'], ['hospital', 2.1743, 41.4119, 'Sant Pau'], ['hospital', 2.1944, 41.3838, 'del Mar'], ['hospital', 2.1427, 41.4279, 'Vall d’Hebron'],
  ['comi', 2.1711, 41.3745, 'Nou de la Rambla'], ['comi', 2.1316, 41.3849, 'Les Corts'], ['comi', 2.1890, 41.4370, 'Sant Andreu'], ['comi', 2.1583, 41.3829, 'Gran Via']];
const DIB = {
  taller: x => { x.lineWidth = 26; x.lineCap = 'round'; x.beginPath(); x.moveTo(86, 170); x.lineTo(160, 96); x.stroke(); x.beginPath(); x.arc(176, 80, 34, -.2, 4.9); x.stroke(); },
  roba: x => { x.beginPath(); x.moveTo(96, 50); x.quadraticCurveTo(128, 78, 160, 50); x.lineTo(212, 82); x.lineTo(188, 122); x.lineTo(170, 112); x.lineTo(170, 196); x.lineTo(86, 196); x.lineTo(86, 112); x.lineTo(68, 122); x.lineTo(44, 82); x.closePath(); x.fill(); },
  hospital: x => { x.fillRect(104, 48, 48, 148); x.fillRect(54, 98, 148, 48); },
  comi: x => { x.beginPath(); x.moveTo(128, 42); x.lineTo(200, 66); x.quadraticCurveTo(200, 158, 128, 204); x.quadraticCurveTo(56, 158, 56, 66); x.closePath(); x.fill(); },
};
const TEX = {}; function cartell(k) { if (TEX[k]) return TEX[k]; const [n, F, C] = TIP[k], c = document.createElement('canvas'); c.width = 256; c.height = 384; const x = c.getContext('2d'); x.fillStyle = '#170f22'; x.fillRect(0, 0, 256, 384); x.fillStyle = F; x.fillRect(9, 9, 238, 366); x.fillStyle = x.strokeStyle = C; DIB[k](x); x.textAlign = 'center'; let s = 58; do x.font = `400 ${s--}px Bowlby, sans-serif`; while (x.measureText(n).width > 218); x.fillText(n, 128, 270); x.font = '900 30px Rubik, sans-serif'; x.fillText(k === 'comi' ? 'GUÀRDIA URBANA' : k === 'hospital' ? 'URGÈNCIES' : k === 'roba' ? 'I CASCOS' : 'PATINETS', 128, 322, 220); const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; return TEX[k] = T; }
export class Locals {
  constructor(scene, C) {
    this.sc = scene; this.t = 0; this.L = []; this.dins = null; for (const [k, lo, la, n] of L0) { const [x, z] = ll(lo, la), q = C.near(x, z, 160, 5); if (!q || q.e.cls === 0) continue; const o = C.at(q.e, Math.max(9, Math.min(q.e.len - 9, q.s))), nx = -o.dz, nz = o.dx, s = (x - q.x) * nx + (z - q.z) * nz >= 0 ? 1 : -1, w = q.e.w / 2; this.L.push({ k, n, x: o.x + nx * s * (w - 1.3), z: o.z + nz * s * (w - 1.3), tx: o.x + nx * s * (w + (C.inside(o.x + nx * s * (w + 1.6), o.z + nz * s * (w + 1.6)) ? .1 : 1)), tz: o.z + nz * s * (w + (C.inside(o.x + nx * s * (w + 1.6), o.z + nz * s * (w + 1.6)) ? .1 : 1)), a: Math.atan2(o.dx, o.dz), h: C.h.bind(C) }); }
  }
  monta(p) { const g = new THREE.Group(), y = p.h(p.tx, p.tz), pal = new THREE.MeshStandardMaterial({ color: 0x2a2430, roughness: .5 }), m = new THREE.MeshStandardMaterial({ map: cartell(p.k), roughness: .45, emissive: 0xffffff, emissiveMap: cartell(p.k), emissiveIntensity: .22 }), b = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.55, .22), [pal, pal, pal, pal, m, m]); b.position.y = 3.2; const c = new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, 2.1, 8), pal); c.position.y = 1; b.castShadow = c.castShadow = true; g.add(b, c); g.position.set(p.tx, y, p.tz); g.rotation.y = p.a; this.sc.add(g); p.g = g; p.m = new Marker(this.sc, 'm', { taller: 0xb84a08, roba: 0xb01460, hospital: 0xb02a2a, comi: 0x1f4ab8 }[p.k], 2.1).at(p.x, p.h(p.x, p.z), p.z); p.m.sp.visible = false; p.m.b.scale.y = .22; }
  step(dt, P, G, tm) {
    for (const p of this.L) if (p.m?.g.visible) p.m.step(tm); if ((this.t -= dt) > 0) return; this.t = .15; let q = null; for (const p of this.L) { const d = Math.hypot(p.x - P.x, p.z - P.z); if (d < 260 && !p.g) { this.monta(p); break; } if (p.g) p.g.visible = p.m.g.visible = d < 300 && !G.C.low1 && !G.C.mt.on; if (d < 3) q = p; }
    if (!q) { this.dins = null; return; } if (this.dins === q || !P.on || G.off()) return; const v = Math.abs(P.v);
    if (q.k === 'hospital') { this.dins = q; if (P.dmg > .04 || P.nit < .9) { P.dmg = 0; P.nit = 1; G.snd.win(); G.ui.pop(t('locH'), 'menta'); } return; } if (q.k === 'comi') { this.dins = q; return G.hint(t('locC'), 5); }
    if (v > 5) return G.ui.hint(t('loc_' + q.k)); this.dins = q; G.action(q.k === 'taller' ? 'garage' : 'prog');
  }
  /** Delante de una comisaría siempre hay alguien mirando. */
  comi(P) { return this.L.some(p => p.k === 'comi' && Math.hypot(p.x - P.x, p.z - P.z) < 55); }
  prop(P, k) { return this.L.filter(p => p.k === k).map(p => [Math.hypot(p.x - P.x, p.z - P.z), p]).sort((a, b) => a[0] - b[0])[0]; }
  marks(P, r = 1e9) { return this.L.filter(p => Math.hypot(p.x - P.x, p.z - P.z) < r).map(p => ({ x: p.x, z: p.z, c: { taller: '#ff7a1f', roba: '#ff2f92', hospital: '#ffffff', comi: '#1a3f9c' }[p.k], r: 6.5, sh: p.k })); }
}
