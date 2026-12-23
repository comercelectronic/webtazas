import * as THREE from 'three';
import suns from '../assets/suns.json';
import { BAL } from '../config/balance';
import { b, c, objDef, on, s, t, type Part } from '../config/objects';
import { WORLDS } from '../config/worlds';
import { Rng } from '../core/rng';
import { ROAD_HALF, ROADS } from '../sim/worldgen';
import type { Zone } from '../sim/types';
import { geoFrom, meshFrom, setDetail } from './geo';
import { canvasTex, groundMat, loadSurfaces, loadTexture, pbr, real, shared, SKY_GLSL, texture } from './materials';
import { layersOf, ownMat, scansFor, unitOf } from './models';
import { PLACES, type Place } from './places';
import { assetUrl, loadScan } from './scans';
import { motes, Scatter } from './scatter';
import { tintOf } from './tints';

const A = BAL.arena, W = 0xffffff;
type World = (typeof WORLDS)[number];
interface SunInfo { u: number; el: number; mean: number; hz: string }
const SUN = suns as unknown as Record<string, SunInfo>;

/** Where the light really comes from in the photograph. */
export const sunDir = (id: string, el?: number): THREE.Vector3 => { const q = SUN[id], a = (q.u - 0.5) * 2 * Math.PI, e = ((el ?? Math.max(28, q.el)) * Math.PI) / 180; return new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)); };
export const horizonColor = (id: string): string => SUN[id].hz;

const hdrs = new Map<string, Float32Array>();
const loadHdr = async (id: string): Promise<void> => { if (hdrs.has(id)) return; const d = new Uint8Array(await (await fetch(assetUrl(`s/${id}.bin`))).arrayBuffer()), o = new Float32Array((d.length / 4) * 4); for (let i = 0; i < d.length; i += 4) { const k = Math.pow(2, d[i + 3] - 128) / 255; o[i] = d[i] * k; o[i + 1] = d[i + 1] * k; o[i + 2] = d[i + 2] * k; o[i + 3] = 1; } hdrs.set(id, o); };
/** Everything shiny reflects the photographed sky, in its real range. Normalised so every place has the same mean. */
export const envFrom = (r: THREE.WebGLRenderer, id: string): THREE.WebGLRenderTarget => { const src = hdrs.get(id)!, k = 0.5 / SUN[id].mean, data = new Uint16Array(src.length), T = new THREE.DataTexture(data, 256, 128, THREE.RGBAFormat, THREE.HalfFloatType); for (let y = 0; y < 128; y++) for (let x = 0; x < 256; x++) for (let q = 0; q < 4; q++) data[((127 - y) * 256 + x) * 4 + q] = THREE.DataUtils.toHalfFloat(Math.min(60000, src[(y * 256 + x) * 4 + q] * (q < 3 ? k : 1))); T.mapping = THREE.EquirectangularReflectionMapping; T.minFilter = T.magFilter = THREE.LinearFilter; T.wrapS = THREE.RepeatWrapping; T.needsUpdate = true; const pm = new THREE.PMREMGenerator(r), rt = pm.fromEquirectangular(T); pm.dispose(); T.dispose(); return rt; };

/** Everything a world needs, by path. */
export const worldTextures = (id: string): string[] => { const p = PLACES[id]; return [`s/${id}.webp`, 'leaves.webp', ...[p.floor[0], ...(p.road ? [p.road[0]] : []), ...(id === 'bedroom' ? ['dirty_carpet'] : [])].flatMap((f) => [`f/${f}_c.webp`, `f/${f}_n.webp`])]; };
export const EVERYWHERE = ['goat', 'medkit', 'gnome', 'pipes', 'ufo'];
export const worldScans = (world: number): string[] => { const w = WORLDS[world]; return [...new Set([...scansFor([...Object.keys(w.mix), ...PLACES[w.id].props.map((p) => p[0])]), ...EVERYWHERE])]; };
export const loadWorld = async (world: number, more: string[], aniso: number, step: (f: number) => void): Promise<void> => {
  const id = WORLDS[world].id, jobs: (() => Promise<unknown>)[] = [() => loadSurfaces(aniso), () => loadHdr(id), ...worldTextures(id).map((p) => () => loadTexture(p, !p.endsWith('_n.webp'), aniso)), ...[...new Set([...worldScans(world), ...more])].map((q) => () => loadScan(q))]; let n = 0;
  await Promise.all(jobs.map((j) => j().then(() => step(++n / jobs.length))));
};
export const loadStage = async (more: string[], aniso: number, step: (f: number) => void): Promise<void> => { const jobs: Promise<unknown>[] = [loadSurfaces(aniso), loadHdr('garage'), loadTexture('s/garage.webp', true), loadTexture('leaves.webp', true), loadTexture('f/concrete_floor_worn_001_c.webp', true, aniso), loadTexture('f/concrete_floor_worn_001_n.webp', false, aniso), ...more.map((q) => loadScan(q))]; let n = 0; await Promise.all(jobs.map((j) => j.then(() => step(++n / jobs.length)))); };

export const skyDome = (radius: number): THREE.Mesh => { const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: shared, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: `varying vec3 p; ${SKY_GLSL} void main(){ gl_FragColor = vec4(skyAt(normalize(p), 0.0), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` })); m.renderOrder = -10; m.frustumCulled = false; return m; };
export const useSky = (id: string, gain: number, exp: number): void => { const tx = texture(`s/${id}.webp`)!; tx.wrapS = THREE.RepeatWrapping; tx.wrapT = THREE.ClampToEdgeWrapping; tx.generateMipmaps = false; tx.minFilter = THREE.LinearFilter; shared.uSky.value = tx; shared.uSkyGain.value = gain; shared.uSkyExp.value = exp; };

const swell = (x: number, z: number): number => 0.5 + 0.28 * Math.sin(x * 0.021 + 1.3) * Math.cos(z * 0.018) + 0.16 * Math.sin(x * 0.047 + z * 0.039) + 0.1 * Math.cos(z * 0.083 - x * 0.061);
const heightAt = (x: number, z: number, hills: number): number => { const d = Math.max(Math.abs(x), Math.abs(z)) - A - 7; if (d <= 0 || !hills) return 0; const k = Math.min(1, d / 120), e = k * k * (3 - 2 * k); return hills * (e * (0.35 + swell(x, z) * 1.5) + Math.min(1, d / 24) * swell(x * 2, z * 2) * 0.12); };

export class Environment {
  readonly group = new THREE.Group(); readonly env: THREE.Texture | null = null; private envRt: THREE.WebGLRenderTarget | null = null; private maskTex: THREE.DataTexture;
  private spinners: THREE.Object3D[] = []; private belts: { tex: THREE.Texture; v: number }[] = []; private tornados: { g: THREE.Group; z: Extract<Zone, { t: 'tornado' }> }[] = [];
  readonly sky: THREE.Mesh; readonly place: Place;

  constructor(renderer: THREE.WebGLRenderer, world: number, zones: Zone[], seed: number, density: number, goat: { x: number; z: number }) {
    const w = WORLDS[world], g = this.group, rng = new Rng(seed + 99), D = (this.place = PLACES[w.id]);
    useSky(w.id, D.sky, D.exp); this.sky = skyDome(420); g.add(this.sky); shared.uSun.value.copy(sunDir(w.id, D.sun[2]));
    if (pbr) { this.envRt = envFrom(renderer, w.id); (this as { env: THREE.Texture | null }).env = this.envRt.texture; }

    // where nothing grows: roads, machinery, the goat's office
    const Q = 256, span = A * 2 + 16, md = new Uint8Array(Q * Q), at = (i: number): number => ((i + 0.5) / Q - 0.5) * span;
    for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) {
      const x = at(i), z = at(j); let v = Math.hypot(x - goat.x, z - goat.z) < 4.8;
      if (w.layout === 'grid') for (const r of ROADS) if (Math.abs(x - r) < ROAD_HALF + 3.4 || Math.abs(z - r) < ROAD_HALF + 3.4) v = true;
      if (!v) for (const q of zones) { if (q.t === 'tornado') continue; if ('r' in q) v = Math.hypot(x - q.x, z - q.z) < q.r * 1.25; else { const dx = x - q.x, dz = z - q.z, c0 = Math.cos(q.dir), s0 = Math.sin(q.dir); v = Math.abs(dx * c0 - dz * s0) < q.hw + 0.5 && Math.abs(dx * s0 + dz * c0) < q.hl + 0.5; } if (v) break; }
      md[j * Q + i] = v ? 255 : 0;
    }
    this.maskTex = new THREE.DataTexture(md, Q, Q, THREE.RedFormat); this.maskTex.needsUpdate = true; shared.uMask.value = this.maskTex;

    const G = 820, geo = new THREE.PlaneGeometry(G, G, D.hills ? 110 : 40, D.hills ? 110 : 40).rotateX(-Math.PI / 2), pos = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setXY(i, 0, 0);
    if (D.hills) { for (let i = 0; i < pos.count; i++) pos.setY(i, heightAt(pos.getX(i), pos.getZ(i), D.hills)); geo.computeVertexNormals(); }
    const ground = new THREE.Mesh(geo, groundMat(D.floor[0], D.floor[1], { horizon: true, rough: D.floor[2], tint: D.floor[3] })); ground.receiveShadow = true; g.add(ground);

    if (w.layout === 'grid') this.roads(D);
    if (w.id === 'bedroom') this.rug();
    this.surroundings(w, D, rng, density);
    for (const q of D.tufts) if (density > 0.05) g.add(new Scatter(q, density).mesh);
    if (density > 0.05 && D.air) g.add(motes(D.air, Math.max(0.4, density)));
    this.buildZones(zones);
  }

  private roads(D: Place): void {
    const g = this.group, H = ROAD_HALF, L = A * 2 + 12, m = new THREE.Matrix4(), [id, tile, tint] = D.road!, strip = (w: number, h: number, x: number, z: number, y: number, mat: THREE.Material): void => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), mat); q.position.set(x, y, z); q.receiveShadow = true; g.add(q); };
    const walk = D.city && D.floor[0].includes('grass') ? groundMat('asphalt_02', 5, { offset: 1, tint: 0xf0ece4 }) : null, tar = groundMat(id, tile, { offset: 2, tint, rough: D.night ? 0.32 : 1 });
    for (const r of ROADS) { if (walk) { strip(H * 2 + 6, L, r, 0, 0.03, walk); strip(L, H * 2 + 6, 0, r, 0.032, walk); } strip(H * 2, L, r, 0, 0.045, tar); strip(L, H * 2, 0, r, 0.047, tar); }
    // raised kerbs between crossings, worn paint
    const cuts = [-L / 2, ...[...ROADS].sort((p, q) => p - q).flatMap((r) => [r - H, r + H]), L / 2], kerb: [number, number, number, number][] = [], paint: [number, number, number, number, number][] = [];
    for (let i = 0; i < cuts.length; i += 2) { const a = cuts[i], e = cuts[i + 1]; for (let k = a; k < e - 0.5; k += 3) { const len = Math.min(3, e - k), mid = k + len / 2; for (const r of ROADS) for (const sd of [-1, 1]) kerb.push([r + sd * (H + 0.2), mid, len, 0], [mid, r + sd * (H + 0.2), len, 1]); } }
    const kb = new THREE.InstancedMesh(geoFrom(on('concrete', b(W, 0.4, 0.2, 0.985, 0, 0.09)), false), real, kerb.length); kb.receiveShadow = true; kerb.forEach(([x, z, len, rot], i) => { m.makeRotationY(rot ? Math.PI / 2 : 0).scale(new THREE.Vector3(1, 1, len)).setPosition(x, 0, z); kb.setMatrixAt(i, m); }); g.add(kb);
    for (const r of ROADS) for (let k = -A + 2; k < A; k += 7) { if (ROADS.some((q) => Math.abs(q - k) < H + 4.5)) continue; paint.push([r, k, 0.2, 3, 0], [k, r, 3, 0.2, 0]); }
    for (const r of ROADS) for (const q of ROADS) for (const sd of [-1, 1]) for (let i = -3; i <= 3; i++) paint.push([r + i * (H / 3.7), q + sd * (H + 1.6), 0.85, 2.6, 1], [q + sd * (H + 1.6), r + i * (H / 3.7), 2.6, 0.85, 1]);
    const pm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), wornPaint(), paint.length); pm.receiveShadow = true; pm.renderOrder = 1; paint.forEach(([x, z, sx, sz], i) => { m.makeScale(sx, 1, sz).setPosition(x, 0.06, z); pm.setMatrixAt(i, m); }); g.add(pm);
  }

  /** A real carpet under the first thing anybody ever does. */
  private rug(): void { const m = new THREE.Mesh(new THREE.BoxGeometry(46, 0.12, 62), groundMat('dirty_carpet', 11, { offset: 1, tint: 0xd8c8c0 })); m.position.set(0, 0.03, 20); m.receiveShadow = true; this.group.add(m); const tex = canvasTex(1024, 1024, (g) => { g.clearRect(0, 0, 1024, 1024); for (const [q, w0, a] of [[26, 34, 0.75], [78, 8, 0.7], [100, 8, 0.7]] as const) { g.strokeStyle = `rgba(92,20,18,${a})`; g.lineWidth = w0; g.strokeRect(q, q, 1024 - q * 2, 1024 - q * 2); } g.strokeStyle = 'rgba(30,38,66,.6)'; g.lineWidth = 9; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(512, 300 - i * 34); g.lineTo(724 + i * 34, 512); g.lineTo(512, 724 + i * 34); g.lineTo(300 - i * 34, 512); g.closePath(); g.stroke(); } }); const p = new THREE.Mesh(new THREE.PlaneGeometry(46, 62).rotateX(-Math.PI / 2), pbr ? new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }) : new THREE.MeshLambertMaterial({ map: tex, transparent: true })); p.position.set(0, 0.095, 20); p.receiveShadow = true; this.group.add(p); }

  /** Splits a ring of copies by compass quarter, so the half behind the lens is never sent to the GPU. */
  private quarter(im: THREE.InstancedMesh): void {
    const m = new THREE.Matrix4(), col = new THREE.Color(), lists: number[][] = [[], [], [], []];
    for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, m); const x = m.elements[12], z = m.elements[14]; lists[Math.abs(x) > Math.abs(z) ? (x > 0 ? 0 : 1) : z > 0 ? 2 : 3].push(i); }
    for (const l of lists) { if (!l.length) continue; const q = new THREE.InstancedMesh(im.geometry, im.material, l.length); l.forEach((i, k) => { im.getMatrixAt(i, m); q.setMatrixAt(k, m); if (im.instanceColor) { im.getColorAt(i, col); q.setColorAt(k, col); } }); q.castShadow = im.castShadow; q.receiveShadow = true; q.computeBoundingSphere(); q.userData = im.userData; this.group.add(q); }
    im.dispose();
  }

  private surroundings(w: World, D: Place, rng: Rng, density: number): void {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), V = new THREE.Vector3(), S = new THREE.Vector3(), col = new THREE.Color(), taken: [number, number, number][] = [];
    const cells: [number, number][] = []; if (D.city) for (let x = -9; x <= 9; x++) for (let z = -9; z <= 9; z++) { const X = x * 21, Z = z * 21, d = Math.max(Math.abs(X), Math.abs(Z)); if (d > A + 10 && d < A + 90) cells.push([X, Z]); }
    cells.sort((a, e) => Math.hypot(...a) - Math.hypot(...e) + (rng.next() - 0.5) * 30); let ci = 0;
    setDetail(density > 0.05 ? 1 : 0); // seen from afar
    for (const [id, count, scale] of D.props) {
      const d = objDef(id), n = Math.round(count * (density < 0.3 ? 0.5 : 1)), unit = unitOf(d), rad = Math.max(d.hx, d.hz) * scale, spots: { m: THREE.Matrix4; c: number }[] = [];
      for (let i = 0; i < n; i++) {
        let x = 0, z = 0, ok = false; const big = D.city && rad > 4;
        for (let tr = 0; tr < 14 && !ok; tr++) {
          if (big && ci < cells.length) { [x, z] = cells[ci++]; x += rng.range(-2, 2); z += rng.range(-2, 2); } else { const sd = Math.floor(rng.range(0, 4)), o = A + 7 + rad + Math.pow(rng.next(), 1.7) * 80, l = rng.range(-1, 1) * (o + 10); x = sd < 2 ? l : (sd === 2 ? o : -o); z = sd < 2 ? (sd ? o : -o) : l; }
          ok = !taken.some(([a, e, r]) => Math.hypot(a - x, e - z) < (r + rad) * 0.82);
        }
        if (!ok) continue; taken.push([x, z, rad]); const sc = scale * rng.range(0.85, 1.2), sy = sc * (big ? rng.range(0.9, 1.35) : 1);
        spots.push({ m: m.compose(V.set(x, heightAt(x, z, D.hills) - 0.25, z), q.setFromAxisAngle(up, big ? Math.round(rng.range(0, 3)) * 1.5708 : rng.range(0, 6.28)), S.set(sc * unit, sy * unit, sc * unit)).clone(), c: tintOf(id, i) });
      }
      if (!spots.length) continue;
      for (const l of layersOf(d)) { const im = new THREE.InstancedMesh(l.geo, l.mat, spots.length); spots.forEach((p, i) => { im.setMatrixAt(i, p.m); if (l.tinted) im.setColorAt(i, col.set(p.c)); }); im.castShadow = false; im.userData.shared = !l.own; this.quarter(im); }
    }
    // the fence: something you can see before you bonk into it
    const n = 34, seg = (A * 2) / n, fence = new THREE.InstancedMesh(geoFrom(D.fence), real, n * 4);
    for (let i = 0; i < n * 4; i++) { const sd = Math.floor(i / n), a = (sd * Math.PI) / 2, k = -A + seg * ((i % n) + 0.5); fence.setMatrixAt(i, m.compose(V.set(Math.cos(a) * k + Math.sin(a) * (A + 0.9), 0, -Math.sin(a) * k + Math.cos(a) * (A + 0.9)), q.setFromAxisAngle(up, a + rng.range(-0.02, 0.02)), S.set(seg / 5.65, w.id === 'bedroom' ? 1 : rng.range(0.95, 1.05), 1))); }
    fence.castShadow = true; this.quarter(fence);
    setDetail(density > 0.9 ? 2 : density > 0.05 ? 1 : 0);
  }

  private stripes(c1: string, c2: string): THREE.CanvasTexture {
    return canvasTex(256, 256, (g) => { g.fillStyle = c1; g.fillRect(0, 0, 256, 256); g.fillStyle = c2; for (const o of [-128, 0, 128, 256]) { g.beginPath(); g.moveTo(26, o + 70); g.lineTo(128, o); g.lineTo(230, o + 70); g.lineTo(230, o + 112); g.lineTo(128, o + 42); g.lineTo(26, o + 112); g.fill(); } const r = new Rng(3); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${i % 2 ? '20,20,22' : '150,146,138'},${r.range(0.05, 0.3)})`; g.fillRect(r.range(0, 256), r.range(0, 256), r.range(1, 14), r.range(1, 4)); } });
  }
  private belt(tex: THREE.Texture, lit: boolean): THREE.Material { return pbr ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, ...(lit ? { emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.6 } : {}) }) : new THREE.MeshLambertMaterial({ map: tex }); }

  private buildZones(zones: Zone[]): void {
    const g = this.group;
    for (const z of zones) {
      if (z.t === 'ramp') {
        const L = Math.hypot(z.hl * 2, z.h), sl = Math.atan2(z.h, z.hl * 2), n = 9, step = L / n, parts: Part[] = [];
        for (let i = 0; i < n; i++) { const f = -L / 2 + (i + 0.5) * step; parts.push(...on('plank', b(W, z.hw * 2, 0.16, step - 0.05, 0, z.h / 2 + Math.sin(sl) * f, Math.cos(sl) * f, -sl))); }
        for (const k of [-1, 1]) { parts.push(...on('darkwood', b(W, 0.2, 0.3, L, k * (z.hw - 0.2), z.h / 2 - 0.22, 0, -sl))); for (const f of [-0.1, 0.42, 0.95]) { const h = (z.h * (f + 1)) / 2 - 0.2; parts.push(...on('darkwood', b(W, 0.22, h, 0.22, k * (z.hw - 0.2), h / 2, z.hl * f))); } }
        parts.push(...on('darkwood', b(W, z.hw * 2 - 0.4, 0.2, 0.16, 0, z.h * 0.45, z.hl * 0.95), b(W, 0.16, 0.16, Math.hypot(z.hw * 2, z.h) * 0.9, 0, z.h * 0.48, z.hl * 0.96, 0, 1.5708, 0.72)), ...on('paint', b(0xc8a020, z.hw * 2, 0.03, 0.3, 0, z.h + 0.05, z.hl - 0.2, -sl)));
        const o = meshFrom(parts); o.position.set(z.x, 0, z.z); o.rotation.y = z.dir; g.add(o);
      } else if (z.t === 'spring') { // trampoline
        const m = meshFrom([...on('chrome', t(0xb0b4b8, z.r, 0.09, 6.283, 0, 0.42, 0, 1.5708), ...Array.from({ length: 18 }, (_, i) => c(0xa0a4a8, 0.025, 0.025, z.r * 0.2, Math.cos(i * 0.349) * z.r * 0.88, 0.42, Math.sin(i * 0.349) * z.r * 0.88, 0, -i * 0.349, 1.5708, 5)), ...[0.4, 1.97, 3.54, 5.11].map((a) => c(0x9094a0, 0.06, 0.06, 0.44, Math.cos(a) * z.r, 0.2, Math.sin(a) * z.r))), ...on('rubber', c(0x101113, z.r * 0.8, z.r * 0.8, 0.05, 0, 0.42, 0, 0, 0, 0, 32)), ...on('paint', t(0x1e4f8c, z.r * 0.93, 0.07, 6.283, 0, 0.47, 0, 1.5708))]); m.position.set(z.x, 0, z.z); g.add(m);
      } else if (z.t === 'geyser') { const r = new Rng(z.x * 9 + z.z); const m = meshFrom([...on('rock', ...Array.from({ length: 13 }, (_, i) => s(0xc8c0b4, r.range(0.4, 0.85), r.range(0.25, 0.5), r.range(0.4, 0.75), Math.cos(i * 0.483) * z.r * 1.05, 0.12, Math.sin(i * 0.483) * z.r * 1.05, 0, r.range(0, 3)))), ...on('ice', c(0x5a8a8c, z.r * 0.98, z.r * 0.98, 0.16, 0, 0.1, 0, 0, 0, 0, 32))]); m.position.set(z.x, 0, z.z); g.add(m); } else if (z.t === 'mud' || z.t === 'lava') this.pool(z as { t: 'mud' | 'lava'; x: number; z: number; r: number }); else if (z.t === 'warp') {
        const m = new THREE.Group(); m.position.set(z.x, 0, z.z); const ring = meshFrom([...on('plate', c(0x5a5c60, z.r * 1.14, z.r * 1.2, 0.16, 0, 0.08, 0, 0, 0, 0, 40)), ...on('chrome', ...Array.from({ length: 12 }, (_, i) => c(0x9a9ca0, 0.09, 0.09, 0.08, Math.cos(i * 0.5236) * z.r * 1.06, 0.2, Math.sin(i * 0.5236) * z.r * 1.06, 0, 0, 0, 6)))]);
        const hole = new THREE.Mesh(new THREE.CircleGeometry(z.r * 0.96, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: shared, vertexShader: 'varying vec2 q; void main(){ q = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: `uniform sampler2D uNoise; uniform float uTime; varying vec2 q; void main(){ float r = length(q) / ${(z.r * 0.96).toFixed(3)}, a = atan(q.y, q.x); float n = texture2D(uNoise, vec2(a * 0.159 * 2.0 + r * 0.7 - uTime * 0.12, r * 0.35 + uTime * 0.16)).r; vec3 c = mix(vec3(0.0), vec3(0.35, 0.12, 1.2), smoothstep(0.42, 0.8, n) * smoothstep(0.05, 0.8, r)); c += vec3(1.1, 0.7, 2.6) * smoothstep(0.86, 1.0, r) * (0.5 + n); gl_FragColor = vec4(c, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` })); hole.position.y = 0.18;
        m.add(ring, hole); g.add(m);
      } else if (z.t === 'conveyor' || z.t === 'boost') {
        const lit = z.t === 'boost', tex = lit ? this.stripes('#050608', '#28b8e8') : this.stripes('#1a1b1d', '#c89a18'); tex.repeat.set(1, (z.hl * 2) / (z.hw * 2)); const o = new THREE.Group(); o.position.set(z.x, 0, z.z); o.rotation.y = z.dir;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(z.hw * 2, z.hl * 2), this.belt(tex, lit)); m.receiveShadow = true; m.rotation.set(-Math.PI / 2, 0, Math.PI); m.position.y = 0.16; o.add(m, meshFrom([...on('greenmetal', ...[-1, 1].flatMap((k) => [b(lit ? 0x3a3c40 : W, 0.3, 0.3, z.hl * 2 + 0.4, k * (z.hw + 0.12), 0.14)])), ...on('chrome', ...[-1, 1].map((k) => c(0x8a8c90, 0.13, 0.13, z.hw * 2, 0, 0.08, k * z.hl, 0, 0, 1.5708, 14))), ...on('rust', ...[-0.66, 0, 0.66].flatMap((f) => [-1, 1].map((k) => b(W, 0.4, 0.34, 0.3, k * (z.hw + 0.14), 0.15, z.hl * f))))])); g.add(o);
        this.belts.push({ tex, v: lit ? 2.2 : 1.6 });
      } else if (z.t === 'tornado') {
        const o = new THREE.Group(); for (let i = 0; i < 4; i++) { const P: THREE.Vector2[] = []; for (let k = 0; k <= 14; k++) { const f = k / 14; P.push(new THREE.Vector2((0.7 + i * 0.35) + Math.pow(f, 1.7) * (4 + i * 1.3), f * 17)); }
          const m = new THREE.Mesh(new THREE.LatheGeometry(P, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...shared, uK: { value: i } }, vertexShader: 'varying vec2 vU; varying vec3 n; varying vec3 v; void main(){ vU = uv; vec4 p = modelViewMatrix * vec4(position,1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }', fragmentShader: 'uniform sampler2D uNoise; uniform float uTime, uK; uniform vec3 uSunCol, uAmb; varying vec2 vU; varying vec3 n; varying vec3 v; void main(){ float a = texture2D(uNoise, vec2(vU.x * 2.0 + uTime * (0.9 - uK * 0.12) + vU.y * 1.4, vU.y * 0.9 - uTime * 0.25 + uK * 0.3)).r; float e = pow(abs(dot(normalize(n), normalize(v))), 0.8); gl_FragColor = vec4(vec3(0.62, 0.48, 0.34) * (uAmb + uSunCol * 0.6) * (0.7 + a * 0.5), smoothstep(0.38, 0.72, a) * e * (1.0 - vU.y * 0.75) * 0.6);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }' })); m.renderOrder = 4; m.frustumCulled = false; o.add(m); }
        g.add(o); this.tornados.push({ g: o, z });
      }
    }
  }
  private pool(z: { t: 'mud' | 'lava'; x: number; z: number; r: number }): void {
    const g = this.group, sh = new THREE.Shape(), n = 56, r = new Rng(z.x * 31 + z.z * 7), f1 = r.range(0, 6), f2 = r.range(0, 6); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, q = z.r * (1 + Math.sin(a * 3 + f1) * 0.08 + Math.sin(a * 5 + f2) * 0.06 + Math.sin(a * 11 + f1) * 0.02); sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
    const geo = new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), hot = z.t === 'lava', m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { ...shared, uK: { value: hot ? 1 : 0 }, uR: { value: z.r } },
      vertexShader: 'varying vec3 w; varying vec3 v; varying vec2 q; void main(){ q = position.xz; vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; v = cameraPosition - p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `uniform sampler2D uNoise; uniform float uTime, uK, uR; uniform vec3 uSun, uSunCol, uAmb; varying vec3 w; varying vec3 v; varying vec2 q; ${SKY_GLSL}
        float f(vec2 p){ return texture2D(uNoise, p).r * 0.5 + texture2D(uNoise, p * 2.3 + 0.4).g * 0.3 + texture2D(uNoise, p * 5.1).a * 0.2; }
        void main(){ float s = uTime * (0.003 + uK * 0.004); vec2 p = w.xz * 0.045 + vec2(texture2D(uNoise, w.xz * 0.02 + s).g, texture2D(uNoise, w.xz * 0.024 - s).g) * 0.16; float n = f(p + s), e = 0.006; vec3 N = normalize(vec3((f(p + s + vec2(e, 0.0)) - n) * -9.0, 1.0, (f(p + s + vec2(0.0, e)) - n) * -9.0)), V = normalize(v); float rim = smoothstep(uR * 0.99, uR * 0.72, length(q));
        vec3 c; if (uK > 0.5) { float crack = 1.0 - smoothstep(0.0, 0.085, abs(n - 0.5)); c = vec3(0.022, 0.018, 0.017) * (uAmb + uSunCol * max(0.0, dot(N, uSun))) * 2.0 + mix(vec3(1.4, 0.09, 0.0), vec3(5.5, 1.7, 0.18), crack) * pow(crack, 1.6) * (0.75 + 0.25 * sin(uTime * 0.8 + n * 20.0)) + vec3(1.5, 0.2, 0.0) * smoothstep(0.62, 0.75, n); }
        else { vec3 mud = mix(vec3(0.05, 0.032, 0.02), vec3(0.13, 0.085, 0.052), n); float wet = smoothstep(0.62, 0.4, n) * rim; float fr = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(mix(N, vec3(0.0, 1.0, 0.0), 0.8), V)), 5.0); c = mud * (uAmb + uSunCol * max(0.0, dot(N, uSun))) + skyAt(reflect(-V, mix(N, vec3(0.0, 1.0, 0.0), 0.9)) * vec3(1.0, 1.0, 1.0), 0.0) * fr * wet * 0.8; c += uSunCol * pow(max(0.0, dot(N, normalize(V + uSun))), 90.0) * wet; }
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); m.position.set(z.x, 0.05, z.z); g.add(m);
    const rocks = meshFrom(on('rock', ...Array.from({ length: hot ? 26 : 12 }, (_, i) => { const N = hot ? 26 : 12, a = (i / N) * 6.283 + r.range(-0.1, 0.1), k = r.range(0.3, hot ? 0.95 : 0.6), d = z.r * r.range(1.02, 1.14); return s(hot ? 0x54504c : 0xa89c8c, k, k * r.range(0.4, 0.7), k * r.range(0.7, 1), Math.cos(a) * d, 0.06, Math.sin(a) * d, r.range(-0.3, 0.3), r.range(0, 3)); }))); rocks.position.set(z.x, 0, z.z); g.add(rocks);
  }

  update(dt: number, _time: number, cam: THREE.Vector3): void {
    this.sky.position.copy(cam); for (const q of this.spinners) q.rotation.y -= dt * 2.4; for (const q of this.belts) q.tex.offset.y -= dt * q.v;
    for (const { g, z } of this.tornados) g.position.set(z.x, 0, z.z);
  }
  dispose(): void {
    this.group.traverse((o) => { const m = o as THREE.Mesh; if (!m.geometry) return; if (!m.userData.shared) m.geometry.dispose(); const mat = m.material as THREE.MeshLambertMaterial; if (ownMat(mat) && !m.userData.shared) { if (mat.map && (mat.map as THREE.CanvasTexture).isCanvasTexture) mat.map.dispose(); mat.dispose(); } if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose(); });
    this.envRt?.dispose(); this.maskTex.dispose(); this.group.removeFromParent();
  }
}
/** Road paint that has seen some traffic. */
const wornPaint = (): THREE.Material => { const tex = canvasTex(128, 256, (g) => { g.fillStyle = 'rgba(214,210,198,.86)'; g.fillRect(3, 3, 122, 250); const r = new Rng(8); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 520; i++) { g.fillStyle = `rgba(0,0,0,${r.range(0.1, 0.7)})`; g.beginPath(); g.ellipse(r.range(0, 128), r.range(0, 256), r.range(0.5, 5), r.range(0.5, 9), r.range(0, 3), 0, 7); g.fill(); } }); const o = { map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }; return pbr ? new THREE.MeshStandardMaterial({ ...o, roughness: 0.75 }) : new THREE.MeshLambertMaterial(o); };
