import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Part } from '../config/objects';
import { finish, layerOf, real } from './materials';

let detail = 2; // 0 low, 1 medium, 2 high
export const setDetail = (v: number): void => { detail = v; };
export const getDetail = (): number => detail;

/** Turned on a lathe, with the small worn edge every real thing has. */
const lathe = (rt: number, rb: number, h: number, want = 0): THREE.BufferGeometry => {
  const R = Math.max(rt, rb), seg = Math.max(detail === 0 ? 10 : R < 0.16 ? 8 : R < 0.5 ? 14 : R < 1.3 ? 20 : 28, detail ? want : 0);
  if (detail === 0 || R < 0.1) return new THREE.CylinderGeometry(rt, rb, h, seg);
  const lip = (r: number): number => Math.min(r * 0.12, h * 0.12, 0.05), a = lip(rb), z = lip(rt), H = h / 2, P: [number, number][] = [[0, -H]];
  P.push([Math.max(0.001, rb - a * 1.35), -H], [rb - a, -H], ...(detail > 1 ? [[rb - a * 0.3, -H + a * 0.3] as [number, number]] : []), [rb, -H + a], [rb + (rt - rb) * 0.02, -H + a * 1.35]);
  P.push([rt + (rb - rt) * 0.02, H - z * 1.35], [rt, H - z], ...(detail > 1 ? [[rt - z * 0.3, H - z * 0.3] as [number, number]] : []), [Math.max(0.0005, rt - z), H], [Math.max(0.0002, rt - z * 1.35), H], [0, H]);
  return new THREE.LatheGeometry(P.map(([x, y]) => new THREE.Vector2(x, y)), seg);
};

const primitive = (p: Part): THREE.BufferGeometry => {
  const [a, b, c] = p.s;
  let g: THREE.BufferGeometry;
  if (p.k === 'b') {
    const m = Math.min(a, b, c);
    g = detail && m > 0.3 && Math.max(a, b, c) < 9 ? new RoundedBoxGeometry(a, b, c, 1, Math.min(m * 0.06, 0.045)) : new THREE.BoxGeometry(a, b, c);
  } else if (p.k === 'p') { const sh = new THREE.Shape([new THREE.Vector2(-c / 2, 0), new THREE.Vector2(c / 2, 0), new THREE.Vector2(0, b)]); g = new THREE.ExtrudeGeometry(sh, { depth: a, bevelEnabled: false }); g.translate(0, 0, -a / 2); g.rotateY(Math.PI / 2); } else if (p.k === 'l') { g = new THREE.LatheGeometry(p.q!.map(([x, y]) => new THREE.Vector2(x, y)), detail ? 40 : 20); g.scale(a, 1, c); g.computeVertexNormals(); } else if (p.k === 'c') g = (p.n ?? 10) < 8 ? new THREE.CylinderGeometry(a, b, c, p.n).toNonIndexed() : lathe(a, b, c, p.n);
  else if (p.k === 's') { const R = Math.max(a, b, c); g = new THREE.IcosahedronGeometry(1, detail === 0 ? 1 : R > 1.7 && detail > 1 ? 4 : R > (detail > 1 ? 1 : 2.2) ? 3 : R > 0.2 ? 2 : 1); g.scale(a, b, c); } else g = new THREE.TorusGeometry(a, b, detail ? 10 : 6, detail ? (c > 5 ? 28 : 16) : 12, c);
  if (p.k === 'c' && (p.n ?? 10) < 8) g.computeVertexNormals();
  if (p.r && (p.r[0] || p.r[1] || p.r[2])) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(p.r[0], p.r[1], p.r[2])));
  g.translate(p.p[0], p.p[1], p.p[2]);
  const n = g.index ? g.toNonIndexed() : g;
  n.deleteAttribute('uv');
  return n;
};

// ───────────────────────────── ambient occlusion, baked against the exact shapes
type Sdf = (x: number, y: number, z: number) => number;
const sdfOf = (p: Part): Sdf => {
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...(p.r ?? [0, 0, 0]))).transpose().elements, [px, py, pz] = p.p, [a, b, c] = p.s;
  const shape: Sdf = p.k === 'p' ? (x, y, z) => { const qx = Math.abs(x) - a / 2, h = Math.max(0, Math.min(1, y / b)), qz = Math.abs(z) - (c / 2) * (1 - h), qy = Math.abs(y - b / 2) - b / 2; return Math.max(qx, qy, qz * 0.8); }
    : p.k === 'b' ? (x, y, z) => { const qx = Math.abs(x) - a / 2, qy = Math.abs(y) - b / 2, qz = Math.abs(z) - c / 2; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0); }
    : p.k === 'c' ? (x, y, z) => { const t = Math.min(1, Math.max(0, y / c + 0.5)), qx = Math.hypot(x, z) - (b + (a - b) * t), qy = Math.abs(y) - c / 2; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0); }
    : p.k === 's' ? (x, y, z) => { const k0 = Math.hypot(x / a, y / b, z / c), k1 = Math.hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 > 1e-6 ? (k0 * (k0 - 1)) / k1 : -Math.min(a, b, c); }
    : (x, y, z) => Math.hypot(Math.hypot(x, y) - a, z) - b;
  return (x, y, z) => { x -= px; y -= py; z -= pz; return shape(m[0] * x + m[4] * y + m[8] * z, m[1] * x + m[5] * y + m[9] * z, m[2] * x + m[6] * y + m[10] * z); };
};
const bake = (g: THREE.BufferGeometry, parts: Part[], ground: boolean): void => {
  g.computeBoundingBox(); const bb = g.boundingBox!, H = Math.max(0.3, bb.max.y - bb.min.y), y0 = bb.min.y, pos = g.attributes.position, nor = g.attributes.normal, col = g.attributes.color;
  const sd = parts.filter((p) => p.k !== 'l' && (p.k !== 't' || p.s[2] > 6)).map(sdfOf), L = Math.min(1.6, Math.max(0.25, H * 0.2)), taps = pos.count * sd.length > 500000 ? [0.5] : [0.2, 0.55, 1.1], seen = new Map<number, number>();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), nx = nor.getX(i), ny = nor.getY(i), nz = nor.getZ(i);
    const key = Math.round(x * 64) * 73856093 ^ Math.round(y * 64) * 19349663 ^ Math.round(z * 64) * 83492791 ^ Math.round(nx * 3) * 131 ^ Math.round(ny * 3) * 1009 ^ Math.round(nz * 3) * 7919;
    let ao = seen.get(key);
    if (ao === undefined) {
      let occ = 0, w = 0.62;
      for (const k of taps) { const h = k * L, qx = x + nx * h, qy = y + ny * h, qz = z + nz * h; let d = ground ? qy - y0 + 0.02 : 1e9; for (const f of sd) { const v = f(qx, qy, qz); if (v < d) d = v; } occ += Math.max(0, Math.min(1, (h - d) / h)) * w; w *= 0.6; }
      ao = Math.max(0.3, 1 - occ * 0.72) * (ground ? 0.86 + 0.16 * Math.min(1, ((y - y0) / H) * 1.6) : 1); seen.set(key, ao);
    }
    col.setXYZ(i, col.getX(i) * ao, col.getY(i) * ao, col.getZ(i) * ao);
  }
};

export interface GeoOpt { ground?: boolean }
export const geoFrom = (parts: Part[], ao = true, recolor?: (c: number) => number, o: GeoOpt = {}): THREE.BufferGeometry => {
  const list = parts.map((p) => {
    const hex = recolor ? recolor(p.c) : p.c, f = finish(p.m), l = layerOf(p.m, hex), g = primitive(p), n = g.attributes.position.count, col = new THREE.Color(hex), arr = new Float32Array(n * 3), su = new Float32Array(n * 4), la = new Float32Array(n * 2);
    if (p.i) f[3] = 1;
    for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; su.set(f, i * 4); la.set(l, i * 2); }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); g.setAttribute('surf', new THREE.BufferAttribute(su, 4)); g.setAttribute('lay', new THREE.BufferAttribute(la, 2));
    return g;
  });
  const g = mergeGeometries(list)!;
  if (ao) bake(g, parts, o.ground ?? true);
  g.computeBoundingSphere();
  return g;
};

export const meshFrom = (parts: Part[], recolor?: (c: number) => number, o: GeoOpt = {}): THREE.Mesh => {
  const m = new THREE.Mesh(geoFrom(parts, true, recolor, o), real);
  m.castShadow = m.receiveShadow = true;
  return m;
};
