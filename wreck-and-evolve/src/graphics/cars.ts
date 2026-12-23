import * as THREE from 'three';
import type { CarKind } from '../config/objects';
import { canvasTex, pbr } from './materials';

/**
 * Cars are lofted from a side profile, with smooth body panels. Glass, shut lines, lamps and grille are
 * drawn once per kind on a decal sheet and projected from the side, the top and the ends.
 */
interface Shape { L: number; W: number; y0: number; H: number; hood: number; boot: number; glass: [rearBase: number, rearTop: number, frontTop: number, frontBase: number]; tumble: number; nose: number; doors: number[]; pillars: number[]; wheel: number; axles: [rear: number, front: number]; r: number; wedge?: number }
/** z is forward. Everything in world units for a car about 2.2 wide. */
export const SHAPES: Record<CarKind, Shape> = {
  taxi: { L: 4.9, W: 2.05, y0: 0.32, H: 1.62, hood: 1.02, boot: 1.08, glass: [-1.75, -1.05, 0.35, 1.15], tumble: 0.2, nose: 0.16, doors: [-1.1, -0.1, 0.95], pillars: [-0.1], wheel: 0.36, axles: [-1.45, 1.5], r: 0.38 },
  sport: { L: 4.7, W: 2.1, y0: 0.26, H: 1.3, hood: 0.82, boot: 0.94, glass: [-1.85, -0.55, 0.05, 1.05], tumble: 0.26, nose: 0.3, doors: [-0.55, 0.85], pillars: [-0.6], wheel: 0.4, axles: [-1.42, 1.5], r: 0.4, wedge: 0.2 },
  van: { L: 5.9, W: 2.3, y0: 0.36, H: 2.85, hood: 1.5, boot: 2.8, glass: [-2.94, -2.93, 1.35, 2.25], tumble: 0.08, nose: 0.12, doors: [-0.5, 0.75, 1.9], pillars: [0.7], wheel: 0.4, axles: [-1.75, 1.95], r: 0.44 },
  bus: { L: 9.8, W: 2.7, y0: 0.4, H: 3.4, hood: 1.6, boot: 3.35, glass: [-4.88, -4.85, 4.6, 4.86], tumble: 0.05, nose: 0.05, doors: [2.9, 4.1], pillars: [-3.3, -1.9, -0.5, 0.9, 2.3, 2.9, 3.5, 4.1], wheel: 0.5, axles: [-2.9, 2.2], r: 0.52 },
  racer: { L: 4.3, W: 2, y0: 0.22, H: 1.24, hood: 0.74, boot: 0.86, glass: [-1.55, -0.45, 0.05, 0.85], tumble: 0.3, nose: 0.34, doors: [-0.5, 0.72], pillars: [-0.5], wheel: 0.4, axles: [-1.28, 1.3], r: 0.42, wedge: 0.16 },
};
const ss = (a: number, b: number, x: number): number => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, lin = (a: number, b: number, x: number): number => Math.min(1, Math.max(0, (x - a) / (b - a)));
/** Belt line, roof line, half width and roof half width along the car. */
const at = (q: Shape, z: number): { belt: number; roof: number; w: number; wr: number; y0: number } => {
  const h = q.L / 2, e = Math.abs(z) / h, [rb, rt, ft, fb] = q.glass, front = z > 0;
  const belt = (z > (rt + ft) / 2 ? q.hood + (q.boot - q.hood) * 0.35 * (1 - lin(ft, fb, z)) : q.boot) * 1 - (front ? (q.wedge ?? 0.04) * lin(fb, h, z) : 0.03 * lin(rb, -h, z)) - 0.1 * ss(0.93, 1, e) * (q.nose > 0.1 ? 1 : 0.4);
  const cab = z < rt ? lin(rb, rt, z) : z > ft ? 1 - lin(ft, fb, z) : 1, crown = 1 - 0.03 * ((z - (rt + ft) / 2) / h) ** 2;
  return { belt, roof: belt + Math.max(0, q.H * crown - belt) * Math.pow(cab, 0.86), w: (q.W / 2) * (1 - q.nose * (front ? 1 : 0.6) * ss(0.72, 1, e) * 0.7), wr: (q.W / 2) * (1 - q.nose * ss(0.72, 1, e) * 0.7) - q.tumble * cab, y0: q.y0 + 0.1 * ss(0.82, 1, e) };
};

const S = 1024, TX = 2048;
/** Sheet: side (top left), top (top right), front and rear (bottom). Transparent means paint. */
const sheet = (kind: CarKind, q: Shape): THREE.CanvasTexture => canvasTex(TX, S, (g) => {
  const h = q.L / 2, GL = '#07090b', SEAM = 'rgba(8,8,10,.72)', TRIM = '#121315';
  const X = (z: number): number => (z / q.L + 0.5) * S, Y = (y: number): number => 512 - (y / 3.6) * 512;
  g.clearRect(0, 0, TX, S);
  // ── side
  g.save(); g.beginPath(); g.rect(0, 0, S, 512); g.clip();
  g.fillStyle = TRIM; g.beginPath(); g.moveTo(0, 512); for (let i = 0; i <= 60; i++) { const z = -h + (i / 60) * q.L; g.lineTo(X(z), Y(at(q, z).y0 + 0.13)); } g.lineTo(S, 512); g.fill();
  const [rb, rt, ft, fb] = q.glass, edges = [rb + 0.16, ...q.pillars, fb - 0.14], bus = kind === 'bus', solid = kind === 'van' ? 0.72 : -99;
  for (let i = 0; i < edges.length - 1; i++) {
    const a = Math.max(edges[i] + 0.05, solid), e = edges[i + 1] - 0.05; if (e - a < 0.15) continue; const lo = (z: number): number => (bus ? 1.55 : at(q, z).belt + 0.05), hi = (z: number): number => (bus ? 2.85 : at(q, z).roof - (kind === 'van' ? 0.55 : 0.09)), n = 26;
    const path = (m: number): void => { g.beginPath(); let on = false; for (let k = 0; k <= n; k++) { const z = a - m + ((e - a + m * 2) * k) / n, y = Math.max(lo(z), hi(z)) + m; g[on ? 'lineTo' : 'moveTo'](X(z), Y(y)); on = true; } for (let k = n; k >= 0; k--) { const z = a - m + ((e - a + m * 2) * k) / n; g.lineTo(X(z), Y(lo(z) - m)); } g.closePath(); };
    path(0.03); g.fillStyle = TRIM; g.fill(); path(0); g.fillStyle = GL; g.fill();
  }
  g.strokeStyle = SEAM; g.lineWidth = 3.5; for (const z of q.doors) { g.beginPath(); g.moveTo(X(z), Y(at(q, z).belt + (bus || kind === 'van' ? 1.2 : 0.04))); g.lineTo(X(z), Y(q.y0 + 0.22)); g.stroke(); }
  if (q.doors.length > 1) { g.beginPath(); g.moveTo(X(q.doors[0]), Y(q.y0 + 0.22)); g.lineTo(X(q.doors.at(-1)!), Y(q.y0 + 0.22)); g.stroke(); }
  g.fillStyle = '#26282b'; for (let i = 0; i < q.doors.length - 1; i++) { const z = q.doors[i] + 0.2; g.beginPath(); g.roundRect(X(z), Y(at(q, z).belt - 0.12), S * (0.2 / q.L), 9, 4); g.fill(); }
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(-h * 0.92), Y(q.hood * 0.72)); g.lineTo(X(h * 0.86), Y(q.hood * 0.66)); g.stroke();
  for (const z of q.axles) { g.fillStyle = '#050506'; g.beginPath(); g.arc(0, 0, 0, 0, 0); g.ellipse(X(z), Y(q.r), (S * (q.r + 0.085)) / q.L, (512 * (q.r + 0.085)) / 3.6, 0, 0, 7); g.fill(); }
  if (kind === 'taxi') for (let i = 0; i < 34; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#0c0c0e' : '#e8e6e0'; const z = -1.9 + i * 0.105; g.fillRect(X(z), Y(0.8 + j * 0.055), X(z + 0.105) - X(z), 8); }
  if (kind === 'van') { g.fillStyle = '#b8321e'; g.fillRect(X(-2.8), Y(1.25), X(0.4) - X(-2.8), 14); g.fillStyle = '#d8d2c4'; g.font = '700 74px Georgia,serif'; g.textAlign = 'center'; g.fillStyle = '#7a1c12'; g.fillText('FREE CANDY', X(-1.2), Y(1.72)); g.font = '400 24px Georgia,serif'; g.fillText('(definitely a normal van)', X(-1.2), Y(1.46)); }
  if (bus) { g.fillStyle = '#e8e4d8'; g.fillRect(0, Y(1.35), S, 12); }
  g.fillStyle = '#c8501c'; g.fillRect(X(h * 0.9), Y(q.hood * 0.72), 18, 9); g.fillStyle = '#6a0c0a'; g.fillRect(X(-h * 0.985), Y(q.boot * (kind === 'van' || bus ? 0.4 : 0.82)), 26, 24);
  g.restore();
  // ── top: x across (vertical), z along (horizontal)
  g.save(); g.translate(S, 0); g.beginPath(); g.rect(0, 0, S, 512); g.clip(); const V = (x: number): number => 256 + (x / 3) * 512;
  const pane = (z0: number, z1: number, m: number): void => { const c = g; c.fillStyle = TRIM; const w0 = at(q, z0).wr - 0.03, w1 = at(q, z1).wr - 0.03; const poly = (k: number): void => { c.beginPath(); c.moveTo(X(z0) - k, V(-w0 + m) - k); c.lineTo(X(z1) + k, V(-w1 + m) - k); c.lineTo(X(z1) + k, V(w1 - m) + k); c.lineTo(X(z0) - k, V(w0 - m) + k); c.closePath(); c.fill(); }; poly(5); c.fillStyle = GL; poly(0); };
  if (fb - ft > 0.2) pane(ft + 0.05, fb - 0.04, 0.09); if (rt - rb > 0.2) pane(rb + 0.05, rt - 0.05, 0.12);
  g.strokeStyle = SEAM; g.lineWidth = 3; g.beginPath(); g.moveTo(X(fb + 0.05), V(-q.W * 0.4)); g.lineTo(X(h * 0.93), V(-q.W * 0.33)); g.moveTo(X(fb + 0.05), V(q.W * 0.4)); g.lineTo(X(h * 0.93), V(q.W * 0.33)); g.stroke(); if (rb > -h + 0.3) { g.strokeRect(X(-h * 0.94), V(-q.W * 0.38), X(rb - 0.05) - X(-h * 0.94), V(q.W * 0.38) - V(-q.W * 0.38)); }
  if (kind === 'sport' || kind === 'racer') { g.fillStyle = 'rgba(232,230,222,.96)'; for (const k of [-1, 1]) { g.fillRect(X(fb + 0.02), V(k * 0.17) - 17, X(h) - X(fb), 34); g.fillRect(X(rt), V(k * 0.17) - 17, X(ft) - X(rt), 34); g.fillRect(0, V(k * 0.17) - 17, X(rb), 34); } }
  g.restore();
  // ── ends
  const E = (o: number, f: (x: (v: number) => number, y: (v: number) => number) => void): void => { g.save(); g.translate(o, 512); g.beginPath(); g.rect(0, 0, S, 512); g.clip(); f((v) => 512 + (v / 6) * S * 0.9 * 1.111, (y) => 512 - (y / 3.6) * 512); g.restore(); };
  const tall = kind === 'van' || bus, hw = q.W / 2;
  E(0, (x, y) => {
    const top = tall ? 1.18 : q.hood - 0.12 - (q.wedge ?? 0); g.fillStyle = TRIM; g.beginPath(); g.roundRect(x(-hw * 0.55), y(top - 0.05), x(hw * 0.55) - x(-hw * 0.55), 28 + (tall ? 20 : 0), 8); g.fill(); g.fillStyle = '#2c2e31'; for (let i = 0; i < 5; i++) g.fillRect(x(-hw * 0.52), y(top - 0.05) + 4 + i * 6, x(hw * 0.52) - x(-hw * 0.52), 1.5);
    g.fillStyle = TRIM; g.fillRect(x(-hw), y(q.y0 + 0.2), x(hw) - x(-hw), 60); for (const k of [-1, 1]) { const cx = x(k * hw * 0.74); g.fillStyle = '#16181a'; g.beginPath(); g.roundRect(cx - 27, y(top) - 5, 54, 30, 9); g.fill(); const r = g.createRadialGradient(cx, y(top) + 10, 2, cx, y(top) + 10, 24); r.addColorStop(0, '#fffdf4'); r.addColorStop(0.5, '#c8ccd0'); r.addColorStop(1, '#5a6066'); g.fillStyle = r; g.beginPath(); g.roundRect(cx - 23, y(top) - 1, 46, 22, 7); g.fill(); }
    g.fillStyle = '#e4e4dc'; g.fillRect(x(-0.26), y(q.y0 + 0.3), x(0.26) - x(-0.26), 17); g.fillStyle = '#17181a'; g.font = '700 14px sans-serif'; g.textAlign = 'center'; g.fillText('OOPS 1', x(0), y(q.y0 + 0.3) + 14);
    if (tall) { g.fillStyle = TRIM; g.fillRect(x(-hw * 0.93), y(q.H - 0.2), x(hw * 0.93) - x(-hw * 0.93), y(1.42) - y(q.H - 0.2)); g.fillStyle = GL; g.fillRect(x(-hw * 0.89), y(q.H - 0.26), x(hw * 0.89) - x(-hw * 0.89), y(1.48) - y(q.H - 0.26)); if (bus) { g.fillStyle = '#ffb648'; g.font = '700 26px monospace'; g.fillText('404 NOWHERE', x(0), y(q.H - 0.45)); } }
  });
  E(S, (x, y) => {
    const top = tall ? 1.3 : q.boot - 0.14; g.fillStyle = TRIM; g.fillRect(x(-hw), y(q.y0 + 0.2), x(hw) - x(-hw), 60); for (const k of [-1, 1]) { const cx = x(k * hw * 0.76); g.fillStyle = '#3a0807'; g.beginPath(); g.roundRect(cx - 27, y(top) - 2, 54, 27, 7); g.fill(); g.fillStyle = '#b01812'; g.beginPath(); g.roundRect(cx - 23, y(top) + 2, 46, 12, 5); g.fill(); g.fillStyle = '#d8d4cc'; g.fillRect(cx - 23, y(top) + 16, 46, 5); }
    g.strokeStyle = SEAM; g.lineWidth = 3; g.strokeRect(x(-hw * 0.82), y(tall ? q.H - 0.15 : q.boot - 0.03), x(hw * 0.82) - x(-hw * 0.82), y(q.y0 + 0.34) - y(tall ? q.H - 0.15 : q.boot - 0.03)); g.fillStyle = '#e4dca0'; g.fillRect(x(-0.26), y(q.y0 + 0.56), x(0.26) - x(-0.26), 17); g.fillStyle = '#17181a'; g.font = '700 14px sans-serif'; g.textAlign = 'center'; g.fillText('OOPS 1', x(0), y(q.y0 + 0.56) + 14);
    if (tall) { g.fillStyle = GL; for (const k of [-1, 1]) g.fillRect(x(k * hw * 0.42) - 60, y(q.H - 0.4), 120, y(1.7) - y(q.H - 0.4)); }
  });
});

const geos = new Map<CarKind, THREE.BufferGeometry>();
/** Body only, on the ground, facing +z. */
export const carGeo = (kind: CarKind): THREE.BufferGeometry => {
  const hit = geos.get(kind); if (hit) return hit;
  const q = SHAPES[kind], h = q.L / 2, zs: number[] = [], N = kind === 'bus' ? 44 : 52; for (let i = 0; i <= N; i++) { const t = (i / N) * 2 - 1; zs.push(h * (Math.sign(t) * (1 - Math.pow(1 - Math.abs(t), 1.25)))); }
  for (const z of q.glass) for (const e of [-0.03, 0.03]) zs.push(Math.max(-h, Math.min(h, z + e))); zs.sort((a, b) => a - b);
  const ring = (z: number): [number, number][] => { const p = at(q, z), g = p.roof - p.belt, sh = Math.min(0.08, g * 0.5), H = p.belt - p.y0; return [[0, p.y0], [p.w * 0.86, p.y0], [p.w * 0.97, p.y0 + H * 0.12], [p.w, p.y0 + H * 0.38], [p.w * 1.0, p.y0 + H * 0.66], [p.w * 0.975, p.belt - H * 0.09], [p.w * 0.93, p.belt - 0.005], [Math.max(p.wr + 0.0, 0) * 0.985 + (p.w * 0.9 - p.wr) * (1 - lin(0, 0.12, g)) * 0.4, p.belt + g * 0.5], [p.wr * 0.95, p.roof - sh], [p.wr * 0.8, p.roof + 0.005], [p.wr * 0.42, p.roof + 0.03], [0, p.roof + 0.038]]; };
  const pos: number[] = [], idx: number[] = [], M = 12, full = M * 2 - 2; for (const z of zs) { const r = ring(z); for (let i = 0; i < M; i++) pos.push(r[i][0], r[i][1], z); for (let i = M - 2; i > 0; i--) pos.push(-r[i][0], r[i][1], z); }
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < full; i++) { const a = j * full + i, b = j * full + ((i + 1) % full), c = a + full, d = b + full; idx.push(a, b, c, b, d, c); }
  for (const [j, flip] of [[0, true], [zs.length - 1, false]] as const) { const o = j * full, c = pos.length / 3; const m = at(q, zs[j]); pos.push(0, (m.y0 + m.roof) / 2, zs[j] + (flip ? -0.05 : 0.07)); for (let i = 0; i < full; i++) { const a = o + i, b = o + ((i + 1) % full); idx.push(...(flip ? [c, b, a] : [c, a, b])); } }
  const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); s.setIndex(idx); s.computeVertexNormals();
  const g = s.toNonIndexed(), P = g.attributes.position, uv = new Float32Array(P.count * 2), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), F = new THREE.Vector3(), ao = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i += 3) {
    A.fromBufferAttribute(P, i); B.fromBufferAttribute(P, i + 1); C.fromBufferAttribute(P, i + 2); F.copy(B).sub(A).cross(C.clone().sub(A)).normalize(); const sideOn = Math.abs(F.x) > 0.52, topOn = !sideOn && F.y > 0.24 && !(kind === 'van' && A.z > 1.9 && F.y < 0.3), front = F.z > 0;
    for (let k = i; k < i + 3; k++) { const x = P.getX(k), y = P.getY(k), z = P.getZ(k); let u: number, v: number; if (sideOn) { u = (z / q.L + 0.5) * 0.5; v = 1 - (512 - (y / 3.6) * 512) / S; } else if (topOn) { u = 0.5 + (z / q.L + 0.5) * 0.5; v = 1 - (256 + (x / 3) * 512) / S; } else { const lx = front ? x : -x; u = (front ? 0 : 0.5) + (512 + (lx / 6) * S) / TX; v = 1 - (512 + 512 - (y / 3.6) * 512) / S; } uv[k * 2] = u; uv[k * 2 + 1] = v; const d = F.y < -0.5 ? 0.25 : 0.62 + 0.38 * Math.min(1, (y - q.y0) / 0.7); ao[k * 3] = ao[k * 3 + 1] = ao[k * 3 + 2] = d; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(ao, 3)); g.computeBoundingSphere(); geos.set(kind, g); return g;
};

const mats = new Map<string, THREE.Material>(), sheets = new Map<CarKind, THREE.CanvasTexture>();
/** Lacquer over the instance colour; decals decide their own finish from how dark they are. */
export const carMat = (kind: CarKind): THREE.Material => {
  const key = kind + pbr, hit = mats.get(key); if (hit) return hit; let map = sheets.get(kind); if (!map) { map = sheet(kind, SHAPES[kind]); map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping; sheets.set(kind, map); }
  const m = pbr ? new THREE.MeshPhysicalMaterial({ map, vertexColors: true, roughness: 0.38, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.04 }) : new THREE.MeshLambertMaterial({ map, vertexColors: true });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPaint; varying float vAo;').replace('#include <color_vertex>', `vColor = vec4(1.0); vAo = color.r; vPaint = vec3(1.0);
#ifdef USE_INSTANCING_COLOR
  vPaint = instanceColor.rgb;
#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPaint; varying float vAo;').replace('#include <map_fragment>', 'vec4 dc = texture2D(map, vMapUv); float dk = 1.0 - smoothstep(0.008, 0.03, dot(dc.rgb, vec3(0.333))); diffuseColor = vec4(mix(diffuseColor.rgb * vPaint, dc.rgb, dc.a) * vAo, 1.0);')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, dk > 0.5 ? 0.06 : 0.3, dc.a);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metalness * (1.0 - dc.a);');
  };
  m.customProgramCacheKey = () => 'car' + pbr; mats.set(key, m); return m;
};
export const isCarMat = (m: THREE.Material): boolean => [...mats.values()].includes(m);
