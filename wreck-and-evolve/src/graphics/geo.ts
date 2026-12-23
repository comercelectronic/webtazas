import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Mat, Part } from '../config/objects';
import { finish, toon, type Finish } from './materials';

let detail = 2; // 0 low, 1 medium, 2 high
export const setDetail = (v: number): void => { detail = v; };

/** Turned on a lathe with a rounded lip, like any respectable wooden toy. */
const lathe = (rt: number, rb: number, h: number): THREE.BufferGeometry => {
  const R = Math.max(rt, rb), seg = detail === 0 ? 10 : R < 0.16 ? 8 : R < 0.5 ? 14 : R < 1.3 ? 20 : 28;
  if (detail === 0 || R < 0.1) return new THREE.CylinderGeometry(rt, rb, h, seg);
  const lip = (r: number): number => (r < 0.12 ? r * 0.5 : Math.min(r * 0.24, h * 0.24, 0.3)), a = lip(rb), z = lip(rt), H = h / 2, P: [number, number][] = [[0, -H]];
  P.push([Math.max(0.001, rb - a * 1.35), -H], [rb - a, -H], ...(detail > 1 ? [[rb - a * 0.3, -H + a * 0.3] as [number, number]] : []), [rb, -H + a], [rb + (rt - rb) * 0.02, -H + a * 1.35]);
  P.push([rt + (rb - rt) * 0.02, H - z * 1.35], [rt, H - z], ...(detail > 1 ? [[rt - z * 0.3, H - z * 0.3] as [number, number]] : []), [Math.max(0.0005, rt - z), H], [Math.max(0.0002, rt - z * 1.35), H], [0, H]);
  return new THREE.LatheGeometry(P.map(([x, y]) => new THREE.Vector2(x, y)), seg);
};

const primitive = (p: Part, leafy: boolean): THREE.BufferGeometry => {
  const [a, b, c] = p.s;
  let g: THREE.BufferGeometry;
  if (p.k === 'b') {
    const m = Math.min(a, b, c);
    g = detail && m > 0.13 ? new RoundedBoxGeometry(a, b, c, m > 1.5 && detail > 1 ? 2 : 1, Math.min(m * 0.24, 0.5)) : new THREE.BoxGeometry(a, b, c);
  } else if (p.k === 'c') g = (p.n ?? 10) < 8 ? new THREE.CylinderGeometry(a, b, c, p.n).toNonIndexed() : lathe(a, b, c);
  else if (p.k === 's') { const R = Math.max(a, b, c); g = new THREE.IcosahedronGeometry(1, detail === 0 ? 1 : R > 1.7 && detail > 1 ? 4 : R > (detail > 1 ? 1 : 2.2) ? 3 : R > 0.2 ? 2 : 1); g.scale(a, b, c); } else g = new THREE.TorusGeometry(a, b, detail ? 10 : 6, detail ? (c > 5 ? 28 : 16) : 12, c);
  if (p.k === 'c' && (p.n ?? 10) < 8) g.computeVertexNormals();
  if (p.r && (p.r[0] || p.r[1] || p.r[2])) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(p.r[0], p.r[1], p.r[2])));
  g.translate(p.p[0], p.p[1], p.p[2]);
  const n = g.index ? g.toNonIndexed() : g;
  n.deleteAttribute('uv');
  if (leafy && p.k === 's' && Math.max(a, b, c) > 0.45) leaves(n, p);
  return n;
};

/** Foliage: a lumpy ball whose facets catch the light like bunches of leaves. */
const leaves = (g: THREE.BufferGeometry, p: Part): void => {
  const q = g.attributes.position, nn = g.attributes.normal, k = 2.3, amp = Math.min(...p.s) * 0.13, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), F = new THREE.Vector3();
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), d = (Math.sin(x * k * 1.7 + y * k) * Math.sin(z * k * 1.9 - y * 1.3) + Math.sin(x * k * 3.1 + z * 4.1) * 0.5) * amp; q.setXYZ(i, x + nn.getX(i) * d, y + nn.getY(i) * d, z + nn.getZ(i) * d); }
  for (let i = 0; i < q.count; i += 3) { A.fromBufferAttribute(q, i); B.fromBufferAttribute(q, i + 1); C.fromBufferAttribute(q, i + 2); F.copy(C).sub(B).cross(A.sub(B)).normalize(); for (let j = i; j < i + 3; j++) { A.fromBufferAttribute(nn, j).lerp(F, 0.55).normalize(); nn.setXYZ(j, A.x, A.y, A.z); } }
};

// ───────────────────────────── ambient occlusion, baked against the exact shapes
type Sdf = (x: number, y: number, z: number) => number;
const sdfOf = (p: Part): Sdf => {
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...(p.r ?? [0, 0, 0]))).transpose().elements, [px, py, pz] = p.p, [a, b, c] = p.s;
  const shape: Sdf = p.k === 'b' ? (x, y, z) => { const qx = Math.abs(x) - a / 2, qy = Math.abs(y) - b / 2, qz = Math.abs(z) - c / 2; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0); }
    : p.k === 'c' ? (x, y, z) => { const t = Math.min(1, Math.max(0, y / c + 0.5)), qx = Math.hypot(x, z) - (b + (a - b) * t), qy = Math.abs(y) - c / 2; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0); }
    : p.k === 's' ? (x, y, z) => { const k0 = Math.hypot(x / a, y / b, z / c), k1 = Math.hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 > 1e-6 ? (k0 * (k0 - 1)) / k1 : -Math.min(a, b, c); }
    : (x, y, z) => Math.hypot(Math.hypot(x, y) - a, z) - b;
  return (x, y, z) => { x -= px; y -= py; z -= pz; return shape(m[0] * x + m[4] * y + m[8] * z, m[1] * x + m[5] * y + m[9] * z, m[2] * x + m[6] * y + m[10] * z); };
};
const bake = (g: THREE.BufferGeometry, parts: Part[], ground: boolean): void => {
  g.computeBoundingBox(); const bb = g.boundingBox!, H = Math.max(0.3, bb.max.y - bb.min.y), y0 = bb.min.y, pos = g.attributes.position, nor = g.attributes.normal, col = g.attributes.color;
  const sd = parts.filter((p) => p.k !== 't' || p.s[2] > 6).map(sdfOf), L = Math.min(1.6, Math.max(0.25, H * 0.2)), taps = pos.count * sd.length > 500000 ? [0.5] : [0.2, 0.55, 1.1], seen = new Map<number, number>();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), nx = nor.getX(i), ny = nor.getY(i), nz = nor.getZ(i);
    const key = Math.round(x * 64) * 73856093 ^ Math.round(y * 64) * 19349663 ^ Math.round(z * 64) * 83492791 ^ Math.round(nx * 3) * 131 ^ Math.round(ny * 3) * 1009 ^ Math.round(nz * 3) * 7919;
    let ao = seen.get(key);
    if (ao === undefined) {
      let occ = 0, w = 0.62;
      for (const k of taps) { const h = k * L, qx = x + nx * h, qy = y + ny * h, qz = z + nz * h; let d = ground ? qy - y0 + 0.02 : 1e9; for (const f of sd) { const v = f(qx, qy, qz); if (v < d) d = v; } occ += Math.max(0, Math.min(1, (h - d) / h)) * w; w *= 0.6; }
      ao = Math.max(0.3, 1 - occ * 0.72) * (ground ? 0.86 + 0.16 * Math.min(1, ((y - y0) / H) * 1.6) : 1); seen.set(key, ao);
    }
    const inv = 1 - ao; // occluded light turns purple rather than black
    col.setXYZ(i, col.getX(i) * (ao + inv * 0.12), col.getY(i) * ao, col.getZ(i) * (ao + inv * 0.22));
  }
};

export interface GeoOpt { mat?: Mat; tint?: number | 'all'; ground?: boolean }
export const geoFrom = (parts: Part[], ao = true, recolor?: (c: number) => number, o: GeoOpt = {}): THREE.BufferGeometry => {
  const list = parts.map((p) => {
    const hex = recolor ? recolor(p.c) : p.c, f: Finish = [...finish(hex, o.mat)], g = primitive(p, f[3] === 2), n = g.attributes.position.count, col = new THREE.Color(hex), arr = new Float32Array(n * 3), su = new Float32Array(n * 4);
    if (o.tint === 'all' || p.c === o.tint) { f[3] = 1; if (o.tint !== 'all') col.set(0xffffff); }
    for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; su.set(f, i * 4); }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); g.setAttribute('surf', new THREE.BufferAttribute(su, 4));
    return g;
  });
  const g = mergeGeometries(list)!;
  if (ao) bake(g, parts, o.ground ?? true);
  g.computeBoundingSphere();
  return g;
};

export const meshFrom = (parts: Part[], recolor?: (c: number) => number, o: GeoOpt = {}): THREE.Mesh => {
  const m = new THREE.Mesh(geoFrom(parts, true, recolor, o), toon);
  m.castShadow = m.receiveShadow = true;
  return m;
};

/** Googly eye, looking along +Z. mood: scared (pinprick pupils), bored (heavy lids), happy. */
export const eyeGeo = (mood: 'scared' | 'bored' | 'happy'): THREE.BufferGeometry => {
  const parts: { g: THREE.BufferGeometry; c: number; f: Finish }[] = [], gloss: Finish = [0.07, 0, 0.16, 0], hq = detail > 0;
  parts.push({ g: new THREE.SphereGeometry(1, hq ? 16 : 12, hq ? 11 : 8), c: 0xffffff, f: gloss });
  const pr = mood === 'scared' ? 0.36 : mood === 'bored' ? 0.5 : 0.56;
  const pup = new THREE.SphereGeometry(pr, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2); pup.scale(1, 1, 0.45); pup.translate(0, mood === 'bored' ? -0.12 : 0, 0.88); parts.push({ g: pup, c: 0x140c26, f: [0.05, 0, 0, 0] });
  const hi = new THREE.SphereGeometry(pr * 0.3, 6, 5); hi.translate(pr * 0.36, pr * 0.36, 1.08); parts.push({ g: hi, c: 0xffffff, f: [0.3, 0, 1, 0] });
  if (mood === 'bored') { const lid = new THREE.SphereGeometry(1.1, hq ? 16 : 12, 6, 0, Math.PI * 2, 0, Math.PI / 2); lid.rotateX(0.12); parts.push({ g: lid, c: 0x8f7fc4, f: [0.4, 0, 0, 0] }); }
  if (mood === 'scared' && hq) { const ring = new THREE.TorusGeometry(0.98, 0.09, 5, 16); ring.translate(0, 0, 0.05); parts.push({ g: ring, c: 0x3a2a5a, f: [0.4, 0, 0, 0] }); }
  return mergeGeometries(parts.map(({ g, c, f }) => {
    const q = g.toNonIndexed(); q.deleteAttribute('uv'); const n = q.attributes.position.count, col = new THREE.Color(c), a = new Float32Array(n * 3), s = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; s.set(f, i * 4); }
    q.setAttribute('color', new THREE.BufferAttribute(a, 3)); q.setAttribute('surf', new THREE.BufferAttribute(s, 4)); return q;
  }))!;
};
