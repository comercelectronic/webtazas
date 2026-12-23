import * as THREE from 'three';
import { BAL } from '../config/balance';
import { shared } from './materials';

/**
 * Grass, pebbles, fluff. A fixed set of instances that wraps around the camera on the GPU, so an
 * endless lawn costs one draw call and zero JavaScript.
 */
export interface Tuft { geo: 'grass' | 'pebble' | 'flower' | 'fluff' | 'snow'; n: number; span: number; size: [number, number]; base: number; tips: number[]; patch?: number }

const blades = (count: number, w: number, lean: number): THREE.BufferGeometry => {
  const p: number[] = [], idx: number[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * 6.283 + (i % 2) * 0.5, ca = Math.cos(a), sa = Math.sin(a), r = 0.16, h = 0.72 + ((i * 7) % 5) * 0.09, b = p.length / 3;
    for (const [q, y, l] of [[-w, 0, 0], [w, 0, 0], [-w * 0.7, 0.55, 0.3], [w * 0.7, 0.55, 0.3], [0, 1, 1]] as const) p.push(ca * (r + lean * l) - sa * q, y * h, sa * (r + lean * l) + ca * q);
    idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2, b + 2, b + 3, b + 4);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
const flower = (): THREE.BufferGeometry => {
  const p: number[] = [], idx: number[] = []; p.push(-0.03, 0, 0, 0.03, 0, 0, 0, 0.8, 0); idx.push(0, 1, 2);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283, b = p.length / 3; p.push(0, 0.82, 0, Math.cos(a - 0.45) * 0.34, 1, Math.sin(a - 0.45) * 0.34, Math.cos(a + 0.45) * 0.34, 1, Math.sin(a + 0.45) * 0.34); idx.push(b, b + 2, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};

export class Scatter {
  readonly mesh: THREE.Mesh;
  constructor(t: Tuft, density: number, fixed?: { x: number; z: number; c: number }[]) {
    const src = t.geo === 'grass' ? blades(5, 0.075, 0.34) : t.geo === 'fluff' ? blades(5, 0.13, 0.12) : t.geo === 'flower' ? flower() : new THREE.IcosahedronGeometry(0.5, t.geo === 'snow' ? 2 : 1).scale(1, t.geo === 'snow' ? 0.42 : 0.66, 0.85);
    const g = new THREE.InstancedBufferGeometry(); g.index = src.index; g.setAttribute('position', src.attributes.position); g.setAttribute('normal', src.attributes.normal);
    const n = fixed ? fixed.length : Math.round(t.n * density), a = new Float32Array(n * 4), col = new Float32Array(n * 3), c = new THREE.Color(); let sd = 9871; const rnd = (): number => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) { const f = fixed?.[i]; a.set([f ? f.x : (rnd() - 0.5) * t.span, f ? f.z : (rnd() - 0.5) * t.span, rnd() * 6.283, t.size[0] + (t.size[1] - t.size[0]) * rnd()], i * 4); c.set(f ? f.c : t.tips[Math.floor(rnd() * t.tips.length)]).multiplyScalar(0.93 + rnd() * 0.14); col.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute('iP', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(col, 3)); g.instanceCount = n;
    const bends = t.geo === 'grass' || t.geo === 'fluff' || t.geo === 'flower', mat = new THREE.MeshLambertMaterial({ side: bends ? THREE.DoubleSide : THREE.FrontSide }), base = new THREE.Color(t.base);
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, shared, { uSpan: { value: fixed ? 1e6 : t.span }, uBase: { value: base }, uPatch: { value: t.patch ?? 0 } });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 iP; attribute vec3 iC; uniform vec3 uCam; uniform vec4 uHero; uniform float uTime, uSpan, uPatch; uniform sampler2D uMask, uNoise; varying vec3 vC; varying float vH; vec3 gPos;
void place() {
  vec2 w = iP.xy + floor((uCam.xz - iP.xy) / uSpan + 0.5) * uSpan; float d = length(w - uCam.xz) / uSpan, k = iP.w * (1.0 - smoothstep(0.38, 0.49, d));
  k *= 1.0 - step(0.5, texture2D(uMask, w / ${(BAL.arena * 2 + 16).toFixed(1)} + 0.5).r); vec2 e = abs(w); k *= step(max(e.x, e.y), ${(BAL.arena + 5).toFixed(1)});
  if (uPatch > 0.0) k *= smoothstep(uPatch - 0.09, uPatch + 0.09, texture2D(uNoise, w * 0.012).g);
  float c = cos(iP.z), s = sin(iP.z); vec3 q = position * k; q.xz = mat2(c, s, -s, c) * q.xz;
  ${bends ? `float wind = (texture2D(uNoise, w * 0.008 + uTime * vec2(0.035, 0.02)).g - 0.42) * 1.5 + sin(uTime * 3.0 + iP.z * 5.0) * 0.06; float up = position.y * position.y * k; q.x += wind * up * 0.7; q.z += wind * up * 0.35;
  vec2 h = w - uHero.xz; float hd = length(h), push = (1.0 - smoothstep(uHero.w * 0.7, uHero.w * 1.9, hd)) * step(uHero.y, 1.2); q.xz += h / max(hd, 0.1) * push * up * 0.8; q.y *= 1.0 - push * 0.75;` : ''}
  gPos = q + vec3(w.x, 0.0, w.y); vH = position.y; vC = iC * (0.9 + 0.26 * texture2D(uNoise, w * 0.013).g);
}`).replace('#include <beginnormal_vertex>', `place(); ${bends ? 'vec3 objectNormal = normalize(vec3(0.0, 1.0, 0.0) + normal * 0.25);' : 'vec3 objectNormal = normal;'}`).replace('#include <begin_vertex>', 'vec3 transformed = gPos;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC; varying float vH; uniform vec3 uBase;')
        .replace('#include <color_fragment>', bends ? 'diffuseColor.rgb = mix(' + (t.geo === 'fluff' ? 'vC * 0.8, vC * 1.06' : 'uBase, vC') + ', smoothstep(0.0, 0.95, vH));' : 'diffuseColor.rgb = vC;')
        .replace('#include <normal_fragment_begin>', bends ? '#include <normal_fragment_begin>\n normal = normalize(vNormal);' : '#include <normal_fragment_begin>');
    };
    mat.customProgramCacheKey = () => 'tuft' + t.geo;
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true;
  }
}

export type Air = { color: number; n: number; size: number; fall: number; drift: number; glow: number };
/** Pollen, snow, embers, dust. A wrapped box of points around the lens. */
export const motes = (a: Air, density: number): THREE.Points => {
  const n = Math.round(a.n * density), p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) p[i] = Math.random() * 60;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: a.glow > 1 ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { ...shared, uCol: { value: new THREE.Color(a.color).multiplyScalar(a.glow) }, uS: { value: a.size }, uV: { value: new THREE.Vector2(a.fall, a.drift) }, uH: { value: 900 } },
    vertexShader: 'uniform vec3 uCam; uniform float uTime, uS, uH; uniform vec2 uV; varying float a; void main(){ vec3 q = position; q.y -= uTime * uV.x; q.x += sin(uTime * 0.6 + position.z) * uV.y + uTime * uV.y * 0.4; q.z += cos(uTime * 0.5 + position.x) * uV.y; vec3 b = uCam - vec3(30.0, 26.0, 30.0); q = b + mod(q - b, 60.0); vec4 p = viewMatrix * vec4(q, 1.0); a = smoothstep(30.0, 18.0, length(p.xyz)) * smoothstep(1.5, 5.0, -p.z) * smoothstep(-0.3, 0.6, q.y); gl_PointSize = uS * uH / max(1.0, -p.z) * (0.6 + 0.4 * fract(position.x * 7.0)); gl_Position = projectionMatrix * p; }',
    fragmentShader: 'uniform vec3 uCol; varying float a; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uCol, a * smoothstep(0.5, 0.15, d) * 0.85);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }',
  })); m.frustumCulled = false; m.renderOrder = 5; return m;
};
