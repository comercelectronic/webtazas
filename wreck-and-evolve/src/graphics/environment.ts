import * as THREE from 'three';
import { BAL } from '../config/balance';
import { b, c, objDef, s, t, type Part } from '../config/objects';
import { WORLDS } from '../config/worlds';
import { Rng } from '../core/rng';
import { ROAD_HALF, ROADS } from '../sim/worldgen';
import type { Zone } from '../sim/types';
import { geoFrom, meshFrom, setDetail } from './geo';
import { BubbleMat, canvasTex, floorMat, isShared, pbr, shared, skyToon, toon } from './materials';
import { motes, Scatter, type Air, type Tuft } from './scatter';
import { TINTS, tintBase, tintOf } from './tints';

const A = BAL.arena, TILE = 24;
type World = (typeof WORLDS)[number];

/** What each place is dressed with: hills, neighbours, fence, floor fluff, things in the air. */
interface Dress { hills: number; props: [id: string, n: number, scale: number][]; city?: boolean; fence: Part[]; fenceTint?: number[]; tufts: Tuft[]; air: Air; clouds: number; night?: boolean; rough: number; exp: number; lift: number }
const W = 0xffffff, K = 0x2a2140, Y = 0xffd21f, R = 0xf23b4b, DB = 0x7a4526, BR = 0xa8683a, GY = 0xb4bfd2;
const picket: Part[] = [b(W, 5.6, 0.3, 0.22, 0, 0.8), b(W, 5.6, 0.3, 0.22, 0, 1.7), ...[-2.3, -1.15, 0, 1.15, 2.3].flatMap((x) => [b(W, 0.72, 2.2, 0.28, x, 1.2), c(W, 0, 0.5, 0.5, x, 2.5, 0, 0, 0.785, 0, 4)])];
const jersey: Part[] = [b(W, 5.5, 0.7, 1.7, 0, 0.35), b(W, 5.5, 1.5, 0.9, 0, 1.2)];
const lawn = (base: number, tips: number[], n = 15000): Tuft[] => [{ geo: 'grass', n, span: 84, size: [0.45, 0.9], base, tips }, { geo: 'flower', n: 900, span: 84, size: [0.5, 0.85], base: 0x4a9a3a, tips: [0xffffff, 0xffd21f, 0xff8ac8, 0xb48aff], patch: 0.55 }];
const DRESS: Record<string, Dress> = {
  bedroom: { hills: 0, props: [], fence: [], tufts: [], air: { color: 0xfff0c8, n: 220, size: 0.05, fall: 0.15, drift: 0.5, glow: 1.4 }, clouds: 0, rough: 0.42, exp: 1.02, lift: 0x1c0a10 },
  backyard: { hills: 24, props: [['tree', 90, 2.4], ['pumpkin', 14, 2.4], ['shed', 5, 1.5], ['house', 6, 1.4], ['flamingo', 10, 3], ['watertower', 2, 1.3]], fence: picket, tufts: lawn(0x4ea444, [0x86cc58, 0x98d662, 0x74be50]), air: { color: 0xfffbd8, n: 260, size: 0.07, fall: -0.1, drift: 0.9, glow: 1.3 }, clouds: 0.62, rough: 0.9, exp: 0.84, lift: 0x06101a },
  suburbs: { hills: 13, props: [['house', 44, 1.35], ['tree', 60, 1.9], ['hedge', 26, 2.2], ['watertower', 3, 1.6], ['streetlamp', 14, 1.4]], city: true, fence: picket, tufts: lawn(0x58a24c, [0x8ecc68, 0xa0d474, 0x7cc060]), air: { color: 0xffffff, n: 160, size: 0.06, fall: 0.1, drift: 1, glow: 1.2 }, clouds: 0.55, rough: 0.9, exp: 0.86, lift: 0x100a18 },
  downtown: { hills: 0, props: [['office', 70, 1.35], ['skyscraper', 22, 1.3], ['billboard', 9, 1.8], ['donutshop', 6, 1.5]], city: true, fence: jersey, fenceTint: [0xf4f0ff, 0xff8a1f], tufts: [{ geo: 'pebble', n: 420, span: 90, size: [0.1, 0.3], base: 0, tips: [0xffffff, 0xf6e6b0, 0xc8b8f0] }], air: { color: 0xffe0c0, n: 200, size: 0.06, fall: 0.2, drift: 1.2, glow: 1.2 }, clouds: 0.5, rough: 0.5, exp: 1, lift: 0x140a24 },
  industrial: { hills: 7, props: [['chimney', 16, 1.5], ['factory', 12, 1.5], ['silo', 16, 1.6], ['crane', 9, 1.8], ['container', 40, 1.5], ['pipes', 14, 2.4]], fence: jersey, fenceTint: [0xffd21f, 0x3a3050], tufts: [{ geo: 'pebble', n: 1300, span: 80, size: [0.12, 0.42], base: 0, tips: [0x8a7c86, 0xb0a09a, 0x6a5e70] }, { geo: 'grass', n: 1500, span: 80, size: [0.4, 0.8], base: 0x6a6a3a, tips: [0xa8a050, 0x8a9448], patch: 0.6 }], air: { color: 0xffc890, n: 340, size: 0.07, fall: -0.5, drift: 1.5, glow: 1.6 }, clouds: 0.8, rough: 0.55, exp: 1.04, lift: 0x1c0e14 },
  desert: { hills: 34, props: [['bigcactus', 60, 1.9], ['cactus', 30, 2.6], ['motelsign', 5, 1.7], ['dino', 5, 1.8], ['skull', 10, 4], ['ufo', 4, 2]], fence: [c(DB, 0.34, 0.4, 2.6, -2.5, 1.3), b(BR, 5.8, 0.42, 0.34, 0, 1.9, 0, 0, 0, 0.05), b(BR, 5.8, 0.42, 0.34, 0, 1, 0, 0, 0, -0.06)], tufts: [{ geo: 'pebble', n: 1500, span: 84, size: [0.12, 0.6], base: 0, tips: [0xd89a58, 0xf0c484, 0xb87a48] }, { geo: 'grass', n: 3200, span: 84, size: [0.5, 1], base: 0xb08a3c, tips: [0xe6cc68, 0xd0b050, 0xb8b858], patch: 0.55 }], air: { color: 0xfff0c0, n: 340, size: 0.06, fall: 0.1, drift: 3, glow: 1.2 }, clouds: 0.3, rough: 0.92, exp: 0.98, lift: 0x180c10 },
  neon: { hills: 0, props: [['neontower', 80, 1.5], ['catsign', 12, 2], ['arcade', 12, 4], ['discoball', 4, 1.7]], city: true, fence: [b(K, 5.5, 1.5, 0.8, 0, 0.75), b(W, 5.5, 0.24, 0.95, 0, 1.2), b(W, 5.5, 0.12, 0.95, 0, 0.6)], fenceTint: [0xff3df0, 0x18f0ff], tufts: [], air: { color: 0xff7af0, n: 420, size: 0.08, fall: -0.7, drift: 0.8, glow: 3 }, clouds: 0.35, night: true, rough: 0.2, exp: 1.2, lift: 0x1a0830 },
  frozen: { hills: 38, props: [['pine', 110, 2.1], ['icecastle', 5, 1.7], ['igloo', 9, 1.8], ['giantcone', 3, 1.5], ['snowman', 10, 3]], fence: [c(R, 0.36, 0.36, 2.8, -2.5, 1.4), c(W, 0.39, 0.39, 0.4, -2.5, 0.8), c(W, 0.39, 0.39, 0.4, -2.5, 1.7), s(W, 0.5, 0.42, 0.5, -2.5, 2.9), t(0x2f8dff, 2.6, 0.16, 3.14, 0, 2.6, 0, 3.14)], tufts: [{ geo: 'snow', n: 1500, span: 84, size: [0.4, 1.7], base: 0, tips: [0xffffff, 0xe6f6ff, 0xd4ecff] }], air: { color: 0xffffff, n: 1100, size: 0.1, fall: 2.6, drift: 1.4, glow: 1 }, clouds: 0.7, rough: 0.55, exp: 0.7, lift: 0x02061a },
  volcano: { hills: 36, props: [['palm', 70, 1.8], ['moai', 18, 1.7], ['temple', 6, 1.7], ['minivolcano', 7, 2.2], ['trex', 6, 1.9], ['hut', 8, 1.6]], fence: [s(0x5a4654, 1.7, 1.5, 1.2, -1.8, 0.6), s(0x6a5462, 1.5, 1.9, 1.3, 0.4, 0.7), s(0x4e3c4c, 1.4, 1.2, 1.1, 2.2, 0.5), s(0xff6a1f, 0.5, 0.3, 0.4, 1.4, 0.9, 0.8)], tufts: [{ geo: 'pebble', n: 1500, span: 84, size: [0.15, 0.7], base: 0, tips: [0x4a3844, 0x7a606a, 0x5a4450] }, { geo: 'grass', n: 4200, span: 84, size: [0.6, 1.3], base: 0x2c5a38, tips: [0x4ea85a, 0x7ac860, 0x3a8a58], patch: 0.5 }], air: { color: 0xff7a2a, n: 520, size: 0.08, fall: -1.7, drift: 1.4, glow: 4 }, clouds: 0.75, rough: 0.85, exp: 1.06, lift: 0x200a14 },
  orbital: { hills: 22, props: [['dish', 14, 2], ['dome', 14, 2], ['rocket', 10, 1.9], ['satellite', 16, 2], ['cheese', 14, 2.4], ['ministry', 4, 1.3], ['alienplant', 20, 3.4]], fence: [b(GY, 0.6, 2.6, 0.6, -2.5, 1.3), s(0xffe98a, 0.42, 0.42, 0.42, -2.5, 2.8), b(Y, 5.4, 0.5, 0.3, 0.2, 1.7), b(K, 5.4, 0.3, 0.26, 0.2, 1)], tufts: [{ geo: 'pebble', n: 2200, span: 84, size: [0.15, 0.9], base: 0, tips: [0x9a9abc, 0xc4c4dc, 0x8080a4] }], air: { color: 0xc8c0ff, n: 260, size: 0.06, fall: -0.15, drift: 0.4, glow: 2 }, clouds: 0, night: true, rough: 0.85, exp: 1.08, lift: 0x0c0a28 },
};
export const gradeOf = (w: World): { exp: number; lift: number } => DRESS[w.id];

const swell = (x: number, z: number): number => 0.5 + 0.28 * Math.sin(x * 0.021 + 1.3) * Math.cos(z * 0.018) + 0.16 * Math.sin(x * 0.047 + z * 0.039) + 0.1 * Math.cos(z * 0.083 - x * 0.061);
const heightAt = (x: number, z: number, hills: number): number => { const d = Math.max(Math.abs(x), Math.abs(z)) - A - 7; if (d <= 0 || !hills) return 0; const k = Math.min(1, d / 120), e = k * k * (3 - 2 * k); return hills * (e * (0.35 + swell(x, z) * 1.5) + Math.min(1, d / 24) * swell(x * 2, z * 2) * 0.12); };

/** Painted at 1024 with real strokes; the shader breaks up the repetition afterwards. */
const groundTexture = (w: World): THREE.CanvasTexture => canvasTex(1024, 1024, (g, S) => {
  const { base, alt, line, pattern } = w.ground, r = new Rng(7), shade = (v: number, a: number): void => { g.fillStyle = g.strokeStyle = v > 0 ? `rgba(255,255,255,${a})` : `rgba(30,14,48,${a})`; };
  g.fillStyle = base; g.fillRect(0, 0, S, S);
  const wrap = (x: number, y: number, q: number, f: (x: number, y: number) => void): void => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) if (x + ox > -q && x + ox < S + q && y + oy > -q && y + oy < S + q) f(x + ox, y + oy); };
  const blot = (n: number, a: number, z: number, col: string, op: number): void => { g.fillStyle = col; for (let i = 0; i < n; i++) { const q = r.range(a, z), k = r.range(0.5, 1), rot = r.range(0, 3); g.globalAlpha = op; wrap(r.range(0, S), r.range(0, S), q, (x, y) => { g.beginPath(); g.ellipse(x, y, q, q * k, rot, 0, 7); g.fill(); }); } g.globalAlpha = 1; };
  if (pattern === 'planks') {
    const n = 7, pw = S / n;
    for (let i = 0; i < n; i++) {
      let y = r.range(0, 300); const cuts = [y, y + r.range(340, 480), y + r.range(620, 780)];
      cuts.forEach((c0, k) => { const c1 = k < 2 ? cuts[k + 1] : cuts[0] + S; for (const o of [0, -S]) { g.save(); g.beginPath(); g.rect(i * pw, c0 + o, pw, c1 - c0); g.clip(); g.fillStyle = r.next() < 0.5 ? base : alt; g.fillRect(i * pw, c0 + o, pw, c1 - c0); const v = Math.sin(i * 12.9 + k * 78.2); shade(v, Math.abs(v) * 0.13); g.fillRect(i * pw, c0 + o, pw, c1 - c0);
        for (let q = 0; q < 26; q++) { const px = i * pw + ((q * 37.7 + k * 13 + i * 29) % pw), am = 3 + (q % 5) * 2; shade(q % 3 ? -1 : 1, q % 3 ? 0.09 : 0.1); g.lineWidth = 1 + (q % 4); g.beginPath(); for (let yy = c0; yy <= c1 + 16; yy += 16) g.lineTo(px + Math.sin(yy * 0.011 + q + k * 2) * am, yy + o); g.stroke(); }
        const kx = i * pw + pw * (0.3 + 0.4 * Math.abs(v)), ky = c0 + (c1 - c0) * (0.3 + 0.4 * Math.abs(Math.sin(k * 5 + i))); for (let q = 5; q > 0; q--) { shade(-1, 0.1); g.lineWidth = 3; g.beginPath(); g.ellipse(kx, ky + o, q * 5, q * 11, 0, 0, 7); g.stroke(); }
        g.restore(); shade(-1, 0.62); g.fillRect(i * pw, c0 + o - 3, pw, 6); shade(1, 0.2); g.fillRect(i * pw, c0 + o + 3, pw, 3); shade(-1, 0.45); for (const nx of [18, pw - 18]) for (const ny of [18, -18]) { g.beginPath(); g.arc(i * pw + nx, c0 + o + ny, 5, 0, 7); g.fill(); } } });
    }
    for (let i = 0; i < n; i++) { shade(-1, 0.62); g.fillRect(i * pw - 3, 0, 6, S); shade(1, 0.2); g.fillRect(i * pw + 3, 0, 3, S); }
  } else if (pattern === 'grass') {
    g.fillStyle = alt; for (let i = 0; i < 4; i += 2) g.fillRect(0, i * 256, S, 256);
    for (let i = 0; i < 9000; i++) { const x = r.range(0, S), y = r.range(0, S), h = r.range(7, 20), l = r.range(-6, 6); shade(i % 2 ? 1 : -1, i % 2 ? 0.1 : 0.1); g.lineWidth = r.range(1.5, 3.5); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * 0.2, y - h * 0.6, x + l, y - h); g.stroke(); }
  } else if (pattern === 'plates') {
    const n = 4, q = S / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = Math.sin(i * 7.7 + j * 3.1); if ((i + j) % 2) { g.fillStyle = alt; g.fillRect(i * q, j * q, q, q); } shade(v, Math.abs(v) * 0.1); g.fillRect(i * q, j * q, q, q); }
    blot(300, 2, 7, '#1e0e30', 0.08); blot(300, 1, 5, '#fff', 0.12); blot(16, 30, 110, line, 0.16);
    for (let k = 0; k < 7; k++) { let x = r.range(0, S), y = r.range(0, S); shade(-1, 0.3); g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 9; i++) { x += r.range(-34, 34); y += r.range(4, 34); g.lineTo(x, y); } g.stroke(); }
    for (let i = 0; i < n; i++) for (const o of [0, 1]) { const f = (a: number, c0: string, w0: number): void => { g.fillStyle = c0; if (o) g.fillRect(0, i * q + a, S, w0); else g.fillRect(i * q + a, 0, w0, S); }; f(-4, line, 8); f(-4, 'rgba(30,14,48,.35)', 5); f(4, 'rgba(255,255,255,.28)', 3); }
  } else if (pattern === 'neon') {
    blot(400, 1, 4, '#8a5cff', 0.16); const q = S / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) { g.fillStyle = alt; g.fillRect(i * q, j * q, q, q); }
    for (let i = 0; i < 4; i++) { const col = i % 2 ? '#ff3df0' : line; for (const [w0, a] of [[26, 0.1], [12, 0.25], [4, 1]]) { g.globalAlpha = a; g.fillStyle = col; g.fillRect(i * q + q / 2 - w0 / 2, 0, w0, S); g.fillRect(0, i * q + q / 2 - w0 / 2, S, w0); } } g.globalAlpha = 1;
  } else if (pattern === 'sand') {
    blot(14, 90, 210, alt, 0.5); for (let j = 0; j < 34; j++) { const y0 = (j * S) / 34; for (const [o, v] of [[0, -1], [6, 1]]) { shade(v, 0.17); g.lineWidth = 5 + (j % 3) * 2; g.beginPath(); for (let x = -8; x <= S + 8; x += 12) g.lineTo(x, y0 + o + Math.sin((x / S) * 12.566 + j * 0.35) * 14 + Math.sin((x / S) * 37.7 + j) * 5); g.stroke(); } } blot(900, 1, 3, '#7a4a20', 0.22); blot(500, 1, 3, '#fff', 0.3);
  } else if (pattern === 'snow') { blot(26, 60, 190, alt, 0.45); blot(24, 40, 150, '#ffffff', 0.4); blot(700, 1, 3, '#ffffff', 0.85); } else if (pattern === 'moon') {
    blot(30, 50, 180, alt, 0.5); for (let i = 0; i < 46; i++) { const q = i < 7 ? r.range(50, 100) : r.range(6, 28); wrap(r.range(0, S), r.range(0, S), q * 1.3, (x, y) => { shade(1, 0.3); g.beginPath(); g.arc(x + q * 0.07, y + q * 0.09, q * 1.12, 0, 7); g.fill(); const gr = g.createRadialGradient(x + q * 0.3, y + q * 0.3, q * 0.1, x, y, q); gr.addColorStop(0, base); gr.addColorStop(1, line); g.fillStyle = gr; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }); } blot(900, 1, 3, '#3a3060', 0.2);
  } else { blot(30, 50, 170, alt, 0.6); blot(30, 20, 80, line, 0.35); blot(1200, 1, 5, '#1e0e18', 0.25); blot(600, 1, 4, '#ffb090', 0.14); for (let k = 0; k < 16; k++) { let x = r.range(0, S), y = r.range(0, S); shade(-1, 0.34); g.lineWidth = r.range(2, 6); g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 7; i++) { x += r.range(-60, 60); y += r.range(-60, 60); g.lineTo(x, y); } g.stroke(); } }
});

const SKY_V = 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';
const SKY_F = `uniform vec3 a, b, f, uSun, uSunCol; uniform float uTime, cl, night; uniform sampler2D uNoise; varying vec3 p; void main(){ vec3 d = normalize(p); float h = max(d.y, 0.0);
  vec3 c = mix(b, a, smoothstep(0.02, 0.62, h)); c = mix(f, c, smoothstep(-0.02, 0.17, d.y)); float s = max(dot(d, uSun), 0.0); c += uSunCol * (pow(s, 7.0) * 0.16 + pow(s, 90.0) * 0.5);
  if (cl > 0.0 && d.y > 0.0) { vec2 q = d.xz / (d.y + 0.22) * 0.13 + uTime * 0.0011; float n = texture2D(uNoise, q).r * 0.62 + texture2D(uNoise, q * 2.7 + 0.3).g * 0.38; float e = 1.0 - cl * 0.62; float k = smoothstep(e, e + 0.13, n), k2 = smoothstep(e, e + 0.3, texture2D(uNoise, q + uSun.xz * 0.018).r * 0.62 + texture2D(uNoise, (q + uSun.xz * 0.018) * 2.7 + 0.3).g * 0.38);
    vec3 cc = mix(mix(vec3(1.12), b * 1.1, 0.16), mix(a, b, 0.55) * 0.8, k2 * 0.7); if (night > 0.5) cc = mix(a, b, 0.6); c = mix(c, cc, k * smoothstep(0.03, 0.2, d.y) * (night > 0.5 ? 0.45 : 0.92)); }
  if (night > 0.5) { float n = texture2D(uNoise, d.xz * 0.35 + d.y * 0.2).r; c += mix(b, vec3(0.5, 0.2, 0.9), n) * pow(n, 3.0) * 0.5 * h; }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Environment {
  readonly group = new THREE.Group(); readonly env: THREE.Texture | null = null; private envRt: THREE.WebGLRenderTarget | null = null; private maskTex: THREE.DataTexture;
  private spinners: THREE.Object3D[] = [];
  private belts: { tex: THREE.Texture; v: number }[] = [];
  private tornados: { g: THREE.Group; z: Extract<Zone, { t: 'tornado' }> }[] = [];
  readonly sky: THREE.Mesh; private skyLow: THREE.Object3D[] = [];

  constructor(renderer: THREE.WebGLRenderer, world: number, zones: Zone[], seed: number, density: number, goat: { x: number; z: number }) {
    const w = WORLDS[world], g = this.group, rng = new Rng(seed + 99), D = DRESS[w.id];
    const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ...shared, a: { value: new THREE.Color(w.sky[0]) }, b: { value: new THREE.Color(w.sky[1]) }, f: { value: new THREE.Color(w.fog) }, cl: { value: D.clouds }, night: { value: D.night ? 1 : 0 } }, vertexShader: SKY_V, fragmentShader: SKY_F });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), skyMat); this.sky.renderOrder = -10; g.add(this.sky);
    shared.uRim.value.set(w.sky[1]).lerp(new THREE.Color(0xffffff), 0.35);

    // everything shiny reflects this little photo studio: the sky, the floor and two softboxes
    if (pbr) {
      const sc = new THREE.Scene(), box = (x: number, y: number, z: number, sx: number, sy: number, k: number): void => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sy), new THREE.MeshBasicMaterial({ color: new THREE.Color(w.sun).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); };
      const sk = new THREE.Mesh(new THREE.SphereGeometry(80, 24, 16), skyMat), fl = new THREE.Mesh(new THREE.CircleGeometry(70, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(w.ground.base).multiplyScalar(0.7) })); fl.position.y = -6; sc.add(sk, fl);
      box(26, 40, -18, 26, 16, 7); box(-34, 26, 20, 22, 10, 3.2); box(0, 18, 46, 40, 5, 2);
      const pm = new THREE.PMREMGenerator(renderer); this.envRt = pm.fromScene(sc, 0.02, 0.1, 200); (this as { env: THREE.Texture | null }).env = this.envRt.texture; pm.dispose(); sc.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); if (m.material !== skyMat) (m.material as THREE.Material).dispose(); } });
    }

    // where nothing grows: roads, machinery, the goat's office
    const Q = 256, span = A * 2 + 16, md = new Uint8Array(Q * Q), at = (i: number): number => ((i + 0.5) / Q - 0.5) * span;
    for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) {
      const x = at(i), z = at(j); let v = Math.hypot(x - goat.x, z - goat.z) < 4.8;
      if (w.layout === 'grid') for (const r of ROADS) if (Math.abs(x - r) < ROAD_HALF + 1.1 || Math.abs(z - r) < ROAD_HALF + 1.1) v = true;
      if (!v) for (const q of zones) { if (q.t === 'tornado') continue; if ('r' in q) v = Math.hypot(x - q.x, z - q.z) < q.r * 1.25; else { const dx = x - q.x, dz = z - q.z, c0 = Math.cos(q.dir), s0 = Math.sin(q.dir); v = Math.abs(dx * c0 - dz * s0) < q.hw + 0.5 && Math.abs(dx * s0 + dz * c0) < q.hl + 0.5; } if (v) break; }
      md[j * Q + i] = v ? 255 : 0;
    }
    this.maskTex = new THREE.DataTexture(md, Q, Q, THREE.RedFormat); this.maskTex.needsUpdate = true; shared.uMask.value = this.maskTex;

    const tex = groundTexture(w), G = 760, geo = new THREE.PlaneGeometry(G, G, D.hills ? 110 : 1, D.hills ? 110 : 1).rotateX(-Math.PI / 2), pos = geo.attributes.position; tex.repeat.set(G / TILE, G / TILE);
    if (D.hills) { for (let i = 0; i < pos.count; i++) pos.setY(i, heightAt(pos.getX(i), pos.getZ(i), D.hills)); geo.computeVertexNormals(); }
    const neon = w.id === 'neon';
    const ground = new THREE.Mesh(geo, floorMat({ map: tex, bumpMap: tex, bumpScale: neon ? 0 : 1.6, roughness: D.rough, metalness: neon ? 0.25 : 0, ...(neon ? { emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.85 } : {}) }));
    ground.receiveShadow = true; g.add(ground);

    const flat = (q: THREE.BufferGeometry, color: number, x: number, z: number, y: number, rough = 0.85, glowing = false): THREE.Mesh => {
      const m = new THREE.Mesh(q, floorMat({ color, roughness: rough, polygonOffset: true, polygonOffsetFactor: -y * 100, polygonOffsetUnits: -1, ...(glowing ? { emissive: color, emissiveIntensity: 1.6 } : {}) }));
      m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; g.add(m); return m;
    };
    if (w.layout === 'grid') this.roads(neon, flat);
    if (w.id === 'bedroom') { this.rugs(flat, density); this.bedroomWalls(); } else this.surroundings(w, D, rng, density);

    for (const q of D.tufts) if (density > 0.05) g.add(new Scatter(q, density).mesh);
    if (density > 0.05) g.add(motes(D.air, Math.max(0.4, density)));
    this.buildZones(zones);
  }

  private roads(neon: boolean, flat: (q: THREE.BufferGeometry, color: number, x: number, z: number, y: number, rough?: number, glowing?: boolean) => THREE.Mesh): void {
    const g = this.group, road = neon ? 0x120a30 : 0x4a4e68, H = ROAD_HALF, L = A * 2 + 12, m = new THREE.Matrix4();
    for (const r of ROADS) { flat(new THREE.PlaneGeometry(H * 2, L), road, r, 0, 0.04, neon ? 0.16 : 0.8); flat(new THREE.PlaneGeometry(L, H * 2), road, 0, r, 0.045, neon ? 0.16 : 0.8); }
    // raised kerbs between crossings, lane dashes, zebra crossings
    const cuts = [-L / 2, ...[...ROADS].sort((p, q) => p - q).flatMap((r) => [r - H, r + H]), L / 2], kerb: [number, number, number, number][] = [], paint: [number, number, number, number, number][] = [];
    for (let i = 0; i < cuts.length; i += 2) { const a = cuts[i], e = cuts[i + 1], mid = (a + e) / 2, len = e - a; if (len < 1) continue; for (const r of ROADS) for (const sd of [-1, 1]) { kerb.push([r + sd * (H + 0.3), mid, len + 0.6, 0], [mid, r + sd * (H + 0.3), len + 0.6, 1]); } }
    const kb = new THREE.InstancedMesh(geoFrom([b(W, 0.6, 0.24, 1, 0, 0.1)], false, undefined, { mat: neon ? 'plastic' : 'stone', tint: 'all' }), toon, kerb.length), col = new THREE.Color(); kb.receiveShadow = true;
    kerb.forEach(([x, z, len, rot], i) => { m.makeRotationY(rot ? Math.PI / 2 : 0).scale(new THREE.Vector3(1, 1, len)).setPosition(x, 0, z); kb.setMatrixAt(i, m); kb.setColorAt(i, col.set(neon ? (i % 4 < 2 ? 0xff3df0 : 0x18f0ff) : 0xe4e6f2)); });
    if (neon) { kb.material = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.2) }); } g.add(kb);
    for (const r of ROADS) for (let k = -A + 2; k < A; k += 6) { if (ROADS.some((q) => Math.abs(q - k) < H + 4.5)) continue; paint.push([r, k, 0.36, 2.6, 0], [k, r, 2.6, 0.36, 0]); }
    if (!neon) for (const r of ROADS) for (const q of ROADS) for (const sd of [-1, 1]) for (let i = -2; i <= 2; i++) paint.push([r + i * (H / 2.6), q + sd * (H + 2.2), H * 0.2, 2.4, 1], [q + sd * (H + 2.2), r + i * (H / 2.6), 2.4, H * 0.2, 1]);
    const pm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), neon ? new THREE.MeshBasicMaterial({ color: new THREE.Color(0x18f0ff).multiplyScalar(2) }) : floorMat({ color: 0xffffff, roughness: 0.7 }), paint.length); pm.receiveShadow = true;
    paint.forEach(([x, z, sx, sz, k], i) => { m.makeScale(sx, 1, sz).setPosition(x, 0.075, z); pm.setMatrixAt(i, m); if (!neon) pm.setColorAt(i, col.set(k ? 0xf4f2ff : 0xffd85a)); }); g.add(pm);
  }

  /** Two rugs with an actual pile. The first thing anyone ever sees, so it had better be soft. */
  private rugs(flat: (q: THREE.BufferGeometry, color: number, x: number, z: number, y: number, rough?: number) => THREE.Mesh, density: number): void {
    const g = this.group, spots: { x: number; z: number; c: number }[] = [], r = new Rng(4), ring = (d: number): number => (d < 8 ? 0xffd21f : d < 19 ? (Math.floor(d / 1.9) % 2 ? 0xc48cff : 0xb67cfa) : d < 21.5 ? 0xffd21f : 0x8a44ee);
    flat(new THREE.CircleGeometry(24, 64), 0x7a3cd8, 0, 26, 0.02, 1); flat(new THREE.CircleGeometry(21.5, 64), 0xe8b818, 0, 26, 0.025, 1); flat(new THREE.CircleGeometry(19, 64), 0xa064ea, 0, 26, 0.028, 1); flat(new THREE.CircleGeometry(8, 48), 0xd8a810, 0, 26, 0.03, 1); flat(new THREE.PlaneGeometry(50, 34), 0x12988c, -52, -50, 0.02, 1);
    const n = Math.round(15000 * Math.max(0.35, density)); if (density > 0.05) for (let i = 0; i < n; i++) { if (i % 5 < 3) { const d = Math.sqrt(r.next()) * 24, a = r.range(0, 6.283); spots.push({ x: Math.cos(a) * d, z: 26 + Math.sin(a) * d, c: ring(d) }); } else { const x = r.range(-25, 25), z = r.range(-17, 17), e = Math.min(25 - Math.abs(x), 17 - Math.abs(z)); spots.push({ x: x - 52, z: z - 50, c: e < 2 ? 0xffffff : (Math.floor((x + 40) / 5) + Math.floor((z + 40) / 5)) % 2 ? 0x24d6c4 : 0x7df0e0 }); } }
    if (spots.length) g.add(new Scatter({ geo: 'fluff', n: 0, span: 0, size: [0.32, 0.46], base: 0x7a48c8, tips: [] }, 1, spots).mesh);
  }

  /** Splits a ring of copies by compass quarter, so the half behind the lens is never sent to the GPU. */
  private quarter(im: THREE.InstancedMesh): void {
    const m = new THREE.Matrix4(), col = new THREE.Color(), lists: number[][] = [[], [], [], []];
    for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, m); const x = m.elements[12], z = m.elements[14]; lists[Math.abs(x) > Math.abs(z) ? (x > 0 ? 0 : 1) : z > 0 ? 2 : 3].push(i); }
    for (const l of lists) { if (!l.length) continue; const q = new THREE.InstancedMesh(im.geometry, im.material, l.length); l.forEach((i, k) => { im.getMatrixAt(i, m); q.setMatrixAt(k, m); if (im.instanceColor) { im.getColorAt(i, col); q.setColorAt(k, col); } }); q.castShadow = im.castShadow; q.receiveShadow = true; q.computeBoundingSphere(); this.group.add(q); }
    im.dispose();
  }

  private surroundings(w: World, D: Dress, rng: Rng, density: number): void {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), V = new THREE.Vector3(), S = new THREE.Vector3(), col = new THREE.Color(), taken: [number, number, number][] = [];
    // the neighbours, further and larger, on the hills. In towns they respect the street plan
    const cells: [number, number][] = []; if (D.city) for (let x = -10; x <= 10; x++) for (let z = -10; z <= 10; z++) { const X = x * 21, Z = z * 21, d = Math.max(Math.abs(X), Math.abs(Z)); if (d > A + 10 && d < A + 95) cells.push([X, Z]); }
    cells.sort((a, e) => Math.hypot(...a) - Math.hypot(...e) + (rng.next() - 0.5) * 30);
    let ci = 0;
    setDetail(density > 0.05 ? 1 : 0); // seen from afar
    for (const [id, count, scale] of D.props) {
      const d = objDef(id), n = Math.round(count * (density < 0.3 ? 0.5 : 1)), im = new THREE.InstancedMesh(geoFrom(d.parts, true, undefined, { mat: d.mat, tint: tintBase(id) }), toon, n), rad = Math.max(d.hx, d.hz) * scale; let k = 0;
      for (let i = 0; i < n; i++) {
        let x = 0, z = 0, ok = false; const big = D.city && rad > 4;
        for (let tr = 0; tr < 14 && !ok; tr++) {
          if (big && ci < cells.length) { [x, z] = cells[ci++]; x += rng.range(-2, 2); z += rng.range(-2, 2); } else { const sd = Math.floor(rng.range(0, 4)), o = A + 9 + rad + Math.pow(rng.next(), 1.6) * 95, l = rng.range(-1, 1) * (o + 10); x = sd < 2 ? l : (sd === 2 ? o : -o); z = sd < 2 ? (sd ? o : -o) : l; }
          ok = !taken.some(([a, e, r]) => Math.hypot(a - x, e - z) < (r + rad) * 0.82);
        }
        if (!ok) continue; taken.push([x, z, rad]); const far = (Math.max(Math.abs(x), Math.abs(z)) - A) / 95, sc = scale * rng.range(0.85, 1.2) * (1 + far * 0.55), sy = sc * (big ? rng.range(0.9, 1.25 + far * 0.5) : 1);
        im.setMatrixAt(k, m.compose(V.set(x, heightAt(x, z, D.hills) - 0.35, z), q.setFromAxisAngle(up, big ? Math.round(rng.range(0, 3)) * 1.5708 : rng.range(0, 6.28)), S.set(sc, sy, sc))); if (TINTS[id]) im.setColorAt(k, col.set(tintOf(id, i))); k++;
      }
      im.count = k; im.receiveShadow = true; this.quarter(im);
    }
    // the fence: something you can see before you bonk into it
    const n = 34, seg = (A * 2) / n, fence = new THREE.InstancedMesh(geoFrom(D.fence, true, undefined, { mat: w.id === 'backyard' || w.id === 'suburbs' ? 'wood' : 'plastic', tint: D.fenceTint ? W : undefined }), toon, n * 4);
    for (let i = 0; i < n * 4; i++) { const sd = Math.floor(i / n), a = (sd * Math.PI) / 2, k = -A + seg * ((i % n) + 0.5); fence.setMatrixAt(i, m.compose(V.set(Math.cos(a) * k + Math.sin(a) * (A + 0.9), 0, -Math.sin(a) * k + Math.cos(a) * (A + 0.9)), q.setFromAxisAngle(up, a + (D.fenceTint ? 0 : rng.range(-0.03, 0.03))), S.set(seg / 5.65, 1, 1))); if (D.fenceTint) { col.set(D.fenceTint[i % 2]); if (w.id === 'neon') col.multiplyScalar(3); fence.setColorAt(i, col); } }
    fence.castShadow = fence.receiveShadow = true; this.quarter(fence);

    setDetail(density > 0.9 ? 2 : density > 0.05 ? 1 : 0);
    if (D.night) {
      const pos: number[] = [], cs: number[] = []; for (let i = 0; i < 900; i++) { const a = rng.range(0, 6.28), y = rng.range(0.05, 1), r = Math.sqrt(1 - y * y), k = Math.pow(rng.next(), 3) * 2.4 + 0.3; pos.push(Math.cos(a) * r * 390, y * 390, Math.sin(a) * r * 390); cs.push(k, k * rng.range(0.8, 1), k * rng.range(0.9, 1.3)); }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
      this.sky.add(new THREE.Points(pg, new THREE.PointsMaterial({ vertexColors: true, size: 2.6, sizeAttenuation: false, fog: false })));
    }
    const far = (parts: Part[], x: number, y: number, z: number, halo?: [number, number]): THREE.Mesh => { const o = new THREE.Mesh(geoFrom(parts, true, undefined, { ground: false }), skyToon); o.position.set(x, y, z); this.sky.add(o); if (halo) { const h = new THREE.Mesh(new THREE.SphereGeometry(halo[1], 32, 20), new BubbleMat(halo[0], 1.6, 0)); (h.material as THREE.ShaderMaterial).side = THREE.BackSide; o.add(h); } return o; };
    if (w.id === 'orbital') { const e = far([s(0x2f8dff, 60, 60, 60), s(0x4cc94a, 30, 24, 30, 20, 20, 38), s(0x4cc94a, 22, 26, 20, -26, -8, 42), s(0x4cc94a, 26, 18, 20, -20, 36, 30), s(W, 26, 10, 26, 0, 52, 0), t(0xffe98a, 86, 3, 6.283, 0, 0, 0, 1.2), t(0xff7ac0, 96, 2, 6.283, 0, 0, 0, 1.2)], 90, 130, 290, [0x3f8cff, 66]); this.skyLow.push(e); far([s(0xff8a5a, 16, 16, 16), t(0xffd0a0, 26, 2, 6.283, 0, 0, 0, 1.3)], -220, 150, 200); far([s(0xc48aff, 9, 9, 9)], -120, 210, -260); } else if (w.id === 'neon') far([s(0xff3df0, 52, 52, 4), ...[0, 1, 2, 3, 4].map((i) => b(0x3a0f6a, 110, 2 + i * 1.3, 6, 0, -2 - i * 10, 2))], 40, 92, 330);
    else {
      far([s(0xfff3a0, 24, 24, 24), ...Array.from({ length: 12 }, (_, i) => c(0xfff3a0, 0, 3.4, 9, Math.cos(i * 0.5236) * 32, Math.sin(i * 0.5236) * 32, 0, 0, 0, i * 0.5236 - 1.5708)), s(K, 3, 5, 2, -8, 4, -23), s(K, 3, 5, 2, 8, 4, -23), t(K, 10, 1.3, 3.14, 0, -4, -23, 0, 0, 3.14)], 120, 165, 280); // the sun saw everything
      const cloud = new THREE.InstancedMesh(geoFrom([s(W, 12, 7, 8, 0, 0), s(W, 9, 8, 7, 9, 1), s(W, 9, 6, 7, -10, -1), s(W, 7, 7, 6, 2, 5), s(W, 6, 4, 6, -17, -3), s(W, 6, 4, 6, 17, -3)], true, undefined, { ground: false, mat: 'soft' }), skyToon, 13);
      for (let i = 0; i < 13; i++) { const a = (i / 13) * 6.28 + rng.range(-0.2, 0.2), k = rng.range(0.8, 2); cloud.setMatrixAt(i, m.compose(V.set(Math.sin(a) * 310, rng.range(70, 165), Math.cos(a) * 310), q.setFromAxisAngle(up, a), S.set(k, k, k))); }
      this.sky.add(cloud);
    }
  }

  private bedroomWalls(): void {
    const g = this.group, R = A + 2, H = 78;
    const paper = canvasTex(512, 512, (q) => { const W = 256, HH = 256; q.scale(2, 2);
      q.fillStyle = '#5fc4e6'; q.fillRect(0, 0, W, HH); q.fillStyle = '#78d2ee'; q.fillRect(0, 0, W / 2, HH);
      for (const [x, y] of [[64, 64], [192, 192]]) { q.fillStyle = '#ffd21f'; q.beginPath(); q.ellipse(x, y + 8, 28, 19, 0, 0, 7); q.fill(); q.beginPath(); q.arc(x + 17, y - 17, 15, 0, 7); q.fill(); q.fillStyle = '#ff7a1a'; q.fillRect(x + 28, y - 19, 14, 7); q.fillStyle = '#2a2140'; q.beginPath(); q.arc(x + 21, y - 21, 3, 0, 7); q.fill(); }
    });
    paper.repeat.set(9, 3.4);
    const wall = floorMat({ map: paper, roughness: 0.85, macro: 0.35 });
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2, m = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, H), wall);
      m.position.set(-Math.sin(a) * R, H / 2, -Math.cos(a) * R); m.rotation.y = a; g.add(m);
      const sk = meshFrom([b(0xfff4e0, R * 2, 6, 1.4, 0, 3, 0), b(0xffe0b8, R * 2, 1, 1.8, 0, 6, 0)]); sk.position.copy(m.position).setY(0); sk.rotation.y = a; g.add(sk);
    }
    // furniture so big it counts as weather
    const bed = meshFrom([b(0x7a4526, 60, 10, 4, 0, 14, -18), b(0x7a4526, 60, 30, 4, 0, 24, 18), b(0xfff0d0, 58, 9, 38, 0, 19), b(0x2f8dff, 60, 6, 26, 0, 24, -6), b(0xffd21f, 60.4, 3, 4, 0, 25, 4), b(0xffffff, 22, 7, 10, -14, 27, 12), b(0xffffff, 22, 7, 10, 14, 27, 12), ...[-27, 27].flatMap((x) => [b(0x7a4526, 5, 15, 5, x, 7.5, 17), b(0x7a4526, 5, 15, 5, x, 7.5, -17)])]);
    bed.position.set(-52, 0, -A - 26); bed.rotation.y = Math.PI; g.add(bed);
    const win = meshFrom([b(0xffffff, 44, 38, 1.4, 0, 0), b(0x7fd8ff, 40, 34, 1.8, 0, 0), b(0xffffff, 2, 34, 2.2), b(0xffffff, 40, 2, 2.2), s(0xfff3a0, 5, 5, 1, 10, 8, 0.6), b(0xf23b4b, 8, 44, 2.6, -25, -2), b(0xf23b4b, 8, 44, 2.6, 25, -2)]);
    win.position.set(0, 44, A + 1); win.rotation.y = Math.PI; g.add(win);
    const door = meshFrom([b(0xffffff, 40, 70, 1.6, 0, 35), b(0x1fc7b6, 34, 66, 2.2, 0, 33), b(0x17a598, 24, 24, 2.6, 0, 48), b(0x17a598, 24, 24, 2.6, 0, 18), s(0xffd21f, 2, 2, 2, 13, 32, 2.4)]);
    door.position.set(-A - 1, 0, 24); door.rotation.y = Math.PI / 2; g.add(door);
    const shelf = meshFrom([b(0x7a4526, 60, 2, 12, 0, 40), b(0x7a4526, 60, 2, 12, 0, 60), ...Array.from({ length: 14 }, (_, i) => b([0xf23b4b, 0x2f8dff, 0xffd21f, 0x8a3ffc, 0x4cc94a][i % 5], 3, 10 + (i % 4) * 2, 8, -26 + i * 3.8, 46 + (i % 4), 0)), s(0xffd21f, 5, 4, 6, -14, 65), s(0xffd21f, 3.4, 3.4, 3.4, -14, 70, 3), b(0xff8a1f, 3, 1, 3, -14, 69.6, 6.5), c(0xff7ac0, 4, 3, 9, 12, 65.5)]);
    shelf.position.set(A + 1 - 5, 0, 20); shelf.rotation.y = -Math.PI / 2; g.add(shelf);
  }

  private chevrons(c1: string, c2: string): THREE.CanvasTexture {
    return canvasTex(128, 128, (g) => { g.fillStyle = c1; g.fillRect(0, 0, 128, 128); g.fillStyle = c2; for (const o of [-64, 0, 64, 128]) { g.beginPath(); g.moveTo(0, o + 40); g.lineTo(64, o); g.lineTo(128, o + 40); g.lineTo(128, o + 68); g.lineTo(64, o + 28); g.lineTo(0, o + 68); g.fill(); } });
  }

  private buildZones(zones: Zone[]): void {
    const g = this.group;
    for (const z of zones) {
      if (z.t === 'ramp') {
        const sh = new THREE.Shape(); sh.moveTo(-z.hl, 0); sh.lineTo(z.hl, 0); sh.lineTo(z.hl, z.h); sh.lineTo(-z.hl, 0.02);
        const geo = new THREE.ExtrudeGeometry(sh, { depth: z.hw * 2, bevelEnabled: false }); geo.translate(0, 0, -z.hw); geo.rotateY(-Math.PI / 2);
        const m = new THREE.Mesh(geo, floorMat({ color: 0xff8a1f, roughness: 0.35, macro: 0.5 })); m.castShadow = m.receiveShadow = true;
        const top = new THREE.Mesh(new THREE.PlaneGeometry(z.hw * 1.8, Math.hypot(z.hl * 2, z.h) * 0.94), floorMat({ map: this.chevrons('#ffd21f', '#8a3ffc'), roughness: 0.35, macro: 0.4 }));
        ((top.material as THREE.MeshLambertMaterial).map as THREE.Texture).repeat.set(1, 2);
        const sl = Math.atan2(z.h, z.hl * 2); top.rotation.set(-Math.PI / 2 - sl, 0, 0); top.position.y = z.h / 2 + 0.06; top.rotation.z = Math.PI;
        const o = new THREE.Group(), L = Math.hypot(z.hl * 2, z.h), rails = meshFrom([-1, 1].flatMap((k) => [b(0x8a3ffc, 0.34, 0.5, L, k * z.hw, z.h / 2 + 0.05, 0, -sl), s(0xffe98a, 0.36, 0.36, 0.36, k * z.hw, z.h + 0.35, z.hl)])); top.receiveShadow = true; o.add(m, top, rails); o.position.set(z.x, 0, z.z); o.rotation.y = z.dir; g.add(o);
        top.rotation.set(-Math.PI / 2 - sl, 0, Math.PI, 'XYZ'); top.scale.y = 1;
      } else if (z.t === 'spring') { const m = meshFrom([c(0xffffff, z.r, z.r * 1.05, 0.3, 0, 0.15, 0, 0, 0, 0, 20), c(0xf23b4b, z.r * 0.8, z.r * 0.8, 0.36, 0, 0.2, 0, 0, 0, 0, 20), c(0xffffff, z.r * 0.5, z.r * 0.5, 0.42, 0, 0.22, 0, 0, 0, 0, 20), c(0xf23b4b, z.r * 0.24, z.r * 0.24, 0.48, 0, 0.25, 0, 0, 0, 0, 14)]); m.position.set(z.x, 0, z.z); g.add(m); } else if (z.t === 'geyser') { const m = meshFrom([...Array.from({ length: 9 }, (_, i) => s([0x8a94a8, 0xa4aec0, 0x747e94][i % 3], 0.62, 0.42, 0.55, Math.cos(i * 0.698) * z.r, 0.22, Math.sin(i * 0.698) * z.r)), c(0x5fd4ff, z.r * 0.95, z.r * 0.95, 0.3, 0, 0.14), c(W, z.r * 0.3, z.r * 0.4, 0.4, 0, 0.18)], undefined, { mat: 'stone' }); m.position.set(z.x, 0, z.z); g.add(m); } else if (z.t === 'mud' || z.t === 'lava') {
        const sh = new THREE.Shape(), n = 40, r = new Rng(z.x * 31 + z.z * 7), f1 = r.range(0, 6), f2 = r.range(0, 6); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, q = z.r * (1 + Math.sin(a * 3 + f1) * 0.07 + Math.sin(a * 5 + f2) * 0.05); sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
        const geo = new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), hot = z.t === 'lava';
        const rim = new THREE.Mesh(geo, floorMat({ color: hot ? 0x3a222e : 0x7a5230, roughness: 1 })); rim.scale.set(1.14, 1, 1.14); rim.position.set(z.x, 0.03, z.z); rim.receiveShadow = true; g.add(rim);
        const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { ...shared, uA: { value: new THREE.Color(hot ? 0x5a0c08 : 0x3e2412) }, uB: { value: new THREE.Color(hot ? 0xff5a10 : 0x6e4424) }, uK: { value: hot ? 1 : 0 }, uR: { value: z.r } },
          vertexShader: 'varying vec3 w; varying vec3 v; varying vec2 q; void main(){ q = position.xz; vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; v = cameraPosition - p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
          fragmentShader: `uniform sampler2D uNoise; uniform float uTime, uK, uR; uniform vec3 uA, uB, uSun, uSunCol; varying vec3 w; varying vec3 v; varying vec2 q; void main(){ vec2 f = w.xz * 0.05; float s = uTime * (0.012 + uK * 0.02); vec2 wp = vec2(texture2D(uNoise, f + s).g, texture2D(uNoise, f * 1.3 - s).g); float n = texture2D(uNoise, f * 1.4 + wp * 0.3 + s).g, e = 0.01, nx = texture2D(uNoise, f * 1.4 + wp * 0.3 + s + vec2(e, 0.0)).g - n, nz = texture2D(uNoise, f * 1.4 + wp * 0.3 + s + vec2(0.0, e)).g - n; float edge = smoothstep(uR, uR * 0.7, length(q));
            vec3 c = mix(uA, uB, smoothstep(0.3, 0.62, n)); if (uK > 0.5) { c *= 1.6; c += vec3(2.8, 1.5, 0.3) * smoothstep(0.57, 0.8, n); c = mix(vec3(3.0, 1.2, 0.2), c, edge * 0.6 + 0.4); } vec3 N = normalize(vec3(-nx * 7.0, 1.0, -nz * 7.0)), H = normalize(normalize(v) + uSun); c += uSunCol * pow(max(dot(N, H), 0.0), 50.0) * (uK > 0.5 ? 0.2 : 0.9); gl_FragColor = vec4(c, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }` })); m.position.set(z.x, 0.07, z.z); g.add(m);
        const rocks = meshFrom(Array.from({ length: 13 }, (_, i) => { const a = i * 0.483 + r.range(-0.15, 0.15), k = r.range(0.35, 0.8); return s(hot ? [0x4a3844, 0x5a4450, 0x3a2a36][i % 3] : [0x8a9a6a, 0xa09078, 0x7a8a9a][i % 3], k, k * 0.62, k * 0.8, Math.cos(a) * z.r * 1.12, 0.12, Math.sin(a) * z.r * 1.12); }), undefined, { mat: 'stone' }); rocks.position.set(z.x, 0, z.z); g.add(rocks);
      } else if (z.t === 'warp') {
        const m = new THREE.Group(); m.position.set(z.x, 0, z.z);
        const ring = new THREE.Mesh(geoFrom([t(0xd061ff, z.r, 0.3, 6.283, 0, 0.3, 0, 1.57)]), toon), hole = new THREE.Mesh(new THREE.CircleGeometry(z.r, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1d1233 })); hole.position.y = 0.09;
        const sw = new THREE.Mesh(geoFrom([0, 2.09, 4.19].flatMap((a) => [0, 1, 2, 3].map((i) => s(i % 2 ? 0xff7ac0 : 0x8a3ffc, 0.32 - i * 0.04, 0.12, 0.32, Math.cos(a + i * 0.5) * z.r * (0.8 - i * 0.19), 0.2, Math.sin(a + i * 0.5) * z.r * (0.8 - i * 0.19)))), false), toon);
        m.add(ring, hole, sw); g.add(m); this.spinners.push(sw);
      } else if (z.t === 'conveyor' || z.t === 'boost') {
        const tex = z.t === 'boost' ? this.chevrons('#18f0ff', '#ff3df0') : this.chevrons('#3a3350', '#ffd21f'); tex.repeat.set(1, (z.hl * 2) / (z.hw * 2));
        const m = new THREE.Mesh(new THREE.PlaneGeometry(z.hw * 2, z.hl * 2), z.t === 'boost' ? new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.7, 1.7, 1.7) }) : floorMat({ map: tex, roughness: 0.6, macro: 0.4 })); m.receiveShadow = true; m.rotation.set(-Math.PI / 2, 0, z.dir + Math.PI); m.position.set(z.x, 0.1, z.z); g.add(m);
        this.belts.push({ tex, v: z.t === 'boost' ? 2.2 : 1.6 });
      } else if (z.t === 'tornado') {
        const o = new THREE.Group(); for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(geoFrom([t(i % 2 ? 0xe8c890 : 0xfff0d0, 0.8 + i * 0.62, 0.42 + i * 0.07, 5.4, 0, 0.5 + i * 1.7, 0, 1.57)], false, undefined, { mat: 'soft' }), toon); m.rotation.y = i; o.add(m); }
        g.add(o); this.tornados.push({ g: o, z });
      }
    }
  }

  update(dt: number, time: number, cam: THREE.Vector3): void {
    this.sky.position.copy(cam).setY(0);
    for (const q of this.spinners) q.rotation.y -= dt * 2.4;
    for (const q of this.belts) q.tex.offset.y -= dt * q.v;
    for (const q of this.skyLow) q.rotation.y += dt * 0.02;
    for (const { g, z } of this.tornados) { g.position.set(z.x, 0, z.z); g.children.forEach((m, i) => { m.rotation.y += dt * (9 - i * 0.6); m.position.x = Math.sin(time * 2 + i * 0.5) * i * 0.13; }); }
  }
  dispose(): void {
    this.group.traverse((o) => { const m = o as THREE.Mesh; if (!m.geometry) return; m.geometry.dispose(); const mat = m.material as THREE.MeshLambertMaterial; if (!isShared(mat)) { mat.map?.dispose(); mat.dispose(); } if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose(); });
    this.envRt?.dispose(); this.maskTex.dispose(); this.group.removeFromParent();
  }
}
