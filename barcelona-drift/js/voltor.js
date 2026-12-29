// Las lonas de Voltor Capital: cuelgan de las fachadas del encargo y tu bestia las cubre de pintura, brochazo a brochazo.
import * as THREE from 'three';
import { adUV } from './botigues.js';
const COL = [0xff5fa8, 0x23e0c8, 0xc6ff2e], W = 512, H = 214, dist = (a, b, c, d) => Math.hypot(a - c, b - d);
export class Lones {
  constructor(scene, C, atlas) { this.sc = scene; this.C = C; this.at = atlas; this.L = []; this.old = []; this.g = new THREE.PlaneGeometry(1, 1); }
  /** Tres lonas en las fachadas más cercanas al punto. */
  put([x, z]) {
    this.clear(); const C = this.C, Q = [], out = [];
    for (const c of C.cellsAt(x, z, 1)) for (const b of c.b) {
      if (b.mn > 1 || b.h < 8) continue; const p = b.p;
      for (let i = 0; i < p.length; i += 2) {
        const j = (i + 2) % p.length, ex = p[j] - p[i], ez = p[j + 1] - p[i + 1], l = Math.hypot(ex, ez); if (l < 5.4) continue; let nx = ez / l, nz = -ex / l; const mx = (p[i] + p[j]) / 2, mz = (p[i + 1] + p[j + 1]) / 2;
        if (C.inside(mx + nx * .6, mz + nz * .6)) { nx = -nx; nz = -nz; } if (C.inside(mx + nx * 1.4, mz + nz * 1.4) || C.inside(mx + nx * 5, mz + nz * 5)) continue;
        const q = C.near(mx + nx * 4, mz + nz * 4, 22, 7); if (!q) continue; Q.push([dist(mx, mz, x, z), mx, mz, nx, nz, Math.min(l * .8, 7.2)]);
      }
    }
    Q.sort((a, b) => a[0] - b[0]); for (const [, mx, mz, nx, nz, w] of Q) { if (out.length > 2) break; if (out.some(f => dist(f.x, f.z, mx, mz) < 9)) continue; out.push(this.make(mx + nx * 1.12, mz + nz * 1.12, Math.atan2(nx, nz), w, out.length)); }
    return this.L = out;
  }
  make(x, z, ry, w, i) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), img = this.at.image, [u, v, a, b] = adUV('lona', [1, 5, 1][i]); g.drawImage(img, u * img.width, (1 - v - b) * img.height, a * img.width, b * img.height, 0, 0, W, H);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.Mesh(this.g, new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: .18, roughness: .7, side: THREE.DoubleSide })), h = w * H / W, y = this.C.h(x, z) + 3.7 + h / 2; m.position.set(x, y, z); m.rotation.y = ry; m.scale.set(w, h, 1); m.castShadow = true; this.sc.add(m);
    const col = COL[i], css = '#' + col.toString(16).padStart(6, '0'), f = { x, z, y, hp: 1, m, t, col, k: 0 };
    f.paint = k => {             // manchas con goterones; al acabar, el barrio firma
      const n = Math.floor(k * 34); if (n <= f.k && k < 1) return; for (; f.k < n; f.k++) { const a = Math.random() * W, b = Math.random() * H, r = 26 + Math.random() * 44; g.fillStyle = f.k % 5 === 4 ? '#fff' : css; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); for (let q = 0; q < 6; q++) { const u = Math.random() * 6.3, s = r * (1 + Math.random() * .6); g.beginPath(); g.arc(a + Math.cos(u) * s, b + Math.sin(u) * s, 3 + Math.random() * 8, 0, 7); g.fill(); } g.fillRect(a - 4, b, 8, r + 20 + Math.random() * 60); }
      if (k >= 1 && !f.fin) { f.fin = 1; g.save(); g.fillStyle = css; g.globalAlpha = .82; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.translate(W / 2, H / 2); g.rotate(-.04); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#170f22'; g.fillStyle = '#fff'; const L = [['EL BLOC', 'NO ES VEN'], ['AQUÍ', 'HI VIVIM'], ['VOLTOR,', 'VOLA!']][i]; g.font = '400 74px Bowlby,sans-serif'; g.lineWidth = 18; L.forEach((s, q) => { g.strokeText(s, 0, q * 84 - 40, W - 40); g.fillText(s, 0, q * 84 - 40, W - 40); }); g.restore(); }
      t.needsUpdate = true;
    }; return f;
  }
  /** Las pintadas se quedan colgadas hasta que te alejas; las que no llegaste a pintar, también. */
  leave() { this.old.push(...this.L); this.L = []; }
  clear() { this.leave(); }
  step(P) { for (const f of [...this.old]) if (dist(f.x, f.z, P.x, P.z) > 190) { this.sc.remove(f.m); f.t.dispose(); f.m.material.dispose(); this.old.splice(this.old.indexOf(f), 1); } }
}
