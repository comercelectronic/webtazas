import * as THREE from 'three';
import type { Plant } from '../config/objects';
import { Rng } from '../core/rng';

/** Bunches of photographed leaves on cards. Quadrants of leaves.webp: bough, fir, frond, grass. */
const Q = { bough: [0, 0.5], fir: [0.5, 0.5], frond: [0, 0], grass: [0.5, 0] } as const;
class Cards {
  p: number[] = []; n: number[] = []; uv: number[] = []; c: number[] = []; i: number[] = [];
  /** A strip of `seg` quads from `o` along `d`, bending down by `sag`. Normals point where the crown does. */
  add(kind: keyof typeof Q, o: THREE.Vector3, d: THREE.Vector3, side: THREE.Vector3, len: number, w: number, nrm: THREE.Vector3, shade: number, seg = 1, sag = 0, across = false): void {
    const [u0, v0] = Q[kind], b = this.p.length / 3, e = 0.006;
    for (let k = 0; k <= seg; k++) { const f = k / seg; for (const s of [-1, 1]) { this.p.push(o.x + d.x * len * f + side.x * w * s, o.y + d.y * len * f + side.y * w * s - sag * f * f, o.z + d.z * len * f + side.z * w * s); this.n.push(nrm.x, nrm.y, nrm.z); const a = f, t = s * 0.5 + 0.5; const [x, y] = across ? [a, t] : [t, a]; this.uv.push(u0 + e + x * (0.5 - 2 * e), v0 + e + y * (0.5 - 2 * e)); const q = shade; this.c.push(q, q, q); } }
    for (let k = 0; k < seg; k++) { const q = b + k * 2; this.i.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
  }
  geo(): THREE.BufferGeometry { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); g.computeBoundingSphere(); return g; }
}
const V = (x = 0, y = 0, z = 0): THREE.Vector3 => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

export const foliageGeo = (kind: Plant, detail: number): THREE.BufferGeometry => {
  const c = new Cards(), r = new Rng(17), k = detail > 1 ? 1 : detail > 0 ? 0.7 : 0.4, grow = 1 / Math.sqrt(k);
  if (kind === 'tree') {
    const blobs = [[0, 7, 0, 2.5], [1.5, 6, 0.6, 1.7], [-1.4, 6.2, -0.6, 1.8], [0.3, 6, 1.6, 1.6], [-0.4, 5.8, -1.6, 1.6], [0.2, 8.3, 0.1, 1.6]];
    for (const [bx, by, bz, R] of blobs) for (let i = 0; i < R * R * 9 * k; i++) { const d = V(r.range(-1, 1), r.range(-0.8, 1), r.range(-1, 1)).normalize(), q = R * (0.55 + 0.45 * Math.sqrt(r.next())), o = V(bx, by, bz).addScaledVector(d, q), nn = o.clone().sub(V(0, 6, 0)).normalize().add(V(0, 0.25, 0)).normalize(), f = V(r.range(-1, 1), r.range(-0.6, 0.8), r.range(-1, 1)).normalize(), s = V().crossVectors(f, d).normalize(), z = r.range(0.75, 1.15) * grow; c.add('bough', o.clone().addScaledVector(f, -z * 0.6), f, s, z * 1.5, z * 0.75, nn, (0.42 + 0.58 * Math.min(1, (q / R) * 1.1)) * (0.6 + 0.4 * Math.min(1, (o.y - 3.6) / 3.5))); }
  } else if (kind === 'pine') {
    const T = Math.round(13 * Math.sqrt(k)); for (let t = 0; t < T; t++) { const f = t / (T - 1), y = 1 + f * 5.5, R = 1.75 * (1 - f) + 0.24, n = Math.max(4, Math.round((9 - f * 4) * Math.sqrt(k))); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + t * 1.3 + r.range(-0.2, 0.2), d = V(Math.cos(a), -0.32 + f * 0.75, Math.sin(a)).normalize(), s = V(-Math.sin(a), 0, Math.cos(a)); c.add('fir', V(0, y, 0), d, s, R * r.range(0.9, 1.15), R * 0.52, V(d.x, 0.75, d.z).normalize(), 0.6 + 0.4 * f, 2, R * 0.18); } }
    for (let i = 0; i < 3; i++) { const a = i * 2.09; c.add('fir', V(0, 6.1, 0), UP, V(Math.cos(a), 0, Math.sin(a)), 1.1, 0.3, V(0, 1, 0), 1); }
  } else if (kind === 'palm') {
    const n = detail > 0 ? 17 : 10; for (let i = 0; i < n; i++) { const a = i * 2.399, up = 0.9 - (i / n) * 1.05, d = V(Math.cos(a), up, Math.sin(a)).normalize(); c.add('frond', V(-0.72, 7.2, 0), d, V(-Math.sin(a), 0, Math.cos(a)), 3.3, 0.85, V(d.x * 0.5, 1, d.z * 0.5).normalize(), 0.7 + 0.3 * (1 - i / n), 5, 2 + (i / n) * 1.1, true); }
  } else {
    for (let i = 0; i < 210 * k; i++) { const f = Math.floor(r.range(0, 6)), x = r.range(-1.5, 1.5), y = r.range(0.15, 1.65), z = r.range(-0.6, 0.6), o = f < 2 ? V(x, y, f ? 0.6 : -0.6) : f < 3 ? V(x > 0 ? 1.5 : -1.5, y, z) : f < 5 ? V(x, 1.62, z) : V(x, y, z > 0 ? 0.6 : -0.6), nn = f < 2 || f === 5 ? V(0, 0.35, Math.sign(o.z)) : f < 3 ? V(Math.sign(o.x), 0.35, 0) : UP.clone(), d = V(r.range(-1, 1), r.range(-0.3, 1), r.range(-1, 1)).normalize(), s = V().crossVectors(d, nn).normalize(); c.add('bough', o.addScaledVector(d, -0.26 * grow), d, s, 0.56 * grow, 0.28 * grow, nn.normalize(), 0.5 + 0.5 * (y / 1.6)); }
  }
  return c.geo();
};
/** One tuft of grass: three crossed cards. */
/** One tuft of real blades: tapered, arching, each its own length. No picture of grass involved. */
export const grassGeo = (): THREE.BufferGeometry => {
  const p: number[] = [], n: number[] = [], ix: number[] = [];
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, r = 0.05 + 0.4 * Math.sqrt(i / 11), h = 0.5 + ((i * 0.618) % 1) * 0.5, lean = 0.12 + ((i * 0.37) % 1) * 0.42, x = Math.sin(a) * r, z = Math.cos(a) * r, sx = Math.cos(a + i) * 0.03, sz = -Math.sin(a + i) * 0.03, o = p.length / 3;
    for (const [t, w] of [[0, 1], [0.5, 0.8], [1, 0]]) for (const k of w ? [-1, 1] : [0]) { p.push(x + Math.sin(a) * lean * t * t + sx * w * k, h * t * (1 - lean * t * 0.35), z + Math.cos(a) * lean * t * t + sz * w * k); n.push(Math.sin(a) * 0.5, 0.86, Math.cos(a) * 0.5); }
    ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
};
