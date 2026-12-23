import * as THREE from 'three';
import type { Mat } from '../config/objects';

/**
 * Everything looks like a vinyl toy in a well lit diorama: one physically based material, with the
 * finish of every part (roughness, metal, glow, wind/tint) stored per vertex in `surf`.
 */
export type Finish = [rough: number, metal: number, glow: number, flag: number]; // metal -1 = wood grain. flag 1 = takes the instance tint, 2 = sways

const N = 256;
/** Tileable noise, four independent octave bundles in RGBA. Clouds, dirt, smoke and wood all drink from it. */
export const noiseTex = ((): THREE.DataTexture => {
  const data = new Uint8Array(N * N * 4); let seed = 1234567;
  const rnd = (): number => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let ch = 0; ch < 4; ch++) {
    const acc = new Float32Array(N * N); let amp = 1;
    for (let f = [4, 8, 16, 32][ch], o = 0; f <= 128 && o < 5; f *= 2, o++, amp *= 0.52) {
      const g = Float32Array.from({ length: f * f }, rnd), st = N / f;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const gx = Math.floor(x / st), gy = Math.floor(y / st); let u = x / st - gx, v = y / st - gy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
        const a = g[gy * f + gx], b = g[gy * f + ((gx + 1) % f)], c = g[((gy + 1) % f) * f + gx], d = g[((gy + 1) % f) * f + ((gx + 1) % f)];
        acc[y * N + x] += (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * amp;
      }
    }
    let lo = 1e9, hi = -1e9; for (const v of acc) { if (v < lo) lo = v; if (v > hi) hi = v; }
    for (let i = 0; i < N * N; i++) data[i * 4 + ch] = ((acc[i] - lo) / (hi - lo)) * 255;
  }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
})();

/** Shared by every patched shader; the view writes it once per frame. */
export const shared = {
  uTime: { value: 0 }, uNoise: { value: noiseTex }, uRim: { value: new THREE.Color(0xffffff) },
  uCam: { value: new THREE.Vector3() }, uHero: { value: new THREE.Vector4(0, -99, 0, 1) }, uMask: { value: null as THREE.Texture | null }, uSun: { value: new THREE.Vector3(26, 52, -18).normalize() }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uAmb: { value: new THREE.Color(0.5, 0.5, 0.6) },
};

const patch = (m: THREE.Material, pbr: boolean): void => {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 surf; varying vec4 vSurf; varying vec3 vObj; uniform float uTime;')
      .replace('#include <color_vertex>', `vColor = vec4(color, 1.0);
#ifdef USE_INSTANCING_COLOR
  if (abs(surf.w - 1.0) < 0.3) vColor.rgb *= instanceColor.rgb;
#endif`)
      .replace('#include <begin_vertex>', `vec3 transformed = position; vSurf = surf; vObj = position;
#ifdef USE_INSTANCING
  vObj += instanceMatrix[3].xyz * 0.37;
  if (surf.w > 1.5) { float sw = max(0.0, position.y - 0.6) * 0.028; transformed.x += sin(uTime * 1.7 + instanceMatrix[3].x * 0.4 + position.y * 0.5) * sw; transformed.z += cos(uTime * 1.3 + instanceMatrix[3].z * 0.4 + position.x * 0.6) * sw; }
#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vSurf; varying vec3 vObj; uniform sampler2D uNoise; uniform vec3 uRim;')
      .replace('#include <color_fragment>', `#include <color_fragment>
  vec2 nq = vObj.xz * 0.11 + vObj.y * vec2(0.083, 0.061);
  float nz = texture2D(uNoise, nq).g;
  float grain = vSurf.y < -0.5 ? texture2D(uNoise, vec2((vObj.x + vObj.z) * 0.55, vObj.y * 0.045 + vObj.z * 0.02)).b : 0.5;
  diffuseColor.rgb *= 0.9 + nz * 0.2; diffuseColor.rgb *= 0.84 + grain * 0.32;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * vSurf.z;');
    if (pbr) s.fragmentShader = s.fragmentShader
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vSurf.x + (nz - 0.5) * 0.22 + (grain - 0.5) * 0.2, 0.04, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = max(0.0, vSurf.y);')
      .replace('#include <opaque_fragment>', 'float rim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.2); outgoingLight += uRim * rim * (0.16 + 0.34 * clamp((normal.y + 0.4), 0.0, 1.0)) * (0.35 + diffuseColor.rgb);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'toy' + pbr;
};
const make = (pbr: boolean, o: { fog?: boolean } = {}): THREE.Material => { const m = pbr ? new THREE.MeshStandardMaterial({ vertexColors: true, ...o }) : new THREE.MeshLambertMaterial({ vertexColors: true, ...o }); patch(m, pbr); return m; };
const sets = { hi: { toon: make(true), sky: make(true, { fog: false }) }, lo: { toon: make(false), sky: make(false, { fog: false }) } };

export let toon: THREE.Material = sets.hi.toon;
/** Same finish, ignores the fog: planets, suns, distant toys. */
export let skyToon: THREE.Material = sets.hi.sky;
export let pbr = true;
export const usePbr = (on: boolean): void => { pbr = on; toon = (on ? sets.hi : sets.lo).toon; skyToon = (on ? sets.hi : sets.lo).sky; };
export const isShared = (m: THREE.Material): boolean => Object.values(sets).some((s) => s.toon === m || s.sky === m) || m === glow || m === glassMat;

export const glow = new THREE.MeshBasicMaterial({ vertexColors: true });
export const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.3, roughness: 0.03, metalness: 0.1, envMapIntensity: 2.4, depthWrite: false });

const NEON = new Set([0x18f0ff, 0xff3df0, 0xd061ff, 0xff5a1f, 0xff6a1f, 0x18e0f0]), LAMP = new Set([0xfff3a0, 0xffe98a]), GLASS = new Set([0x9fe8ff, 0xbdf0ff, 0x8fe8ff, 0x7fd8ff, 0x5fd4ff]), WOOD = new Set([0xa8683a, 0x7a4526, 0xe0a050, 0xb87830]), STEEL = new Set([0xa9b4c6, 0xb4bfd2, 0x5b6680]);
const BY_MAT: Record<Mat, [number, number]> = { wood: [0.5, 0], metal: [0.28, 0.12], glass: [0.06, 0.05], plastic: [0.25, 0], stone: [0.6, 0], squeak: [0.18, 0], soft: [0.95, 0], paper: [0.8, 0], ice: [0.08, 0.05], plant: [0.72, 0] };
const hsl = { h: 0, s: 0, l: 0 }, tmp = new THREE.Color();
export const isLeaf = (c: number): boolean => { tmp.set(c).getHSL(hsl, THREE.SRGBColorSpace); return hsl.h > 0.2 && hsl.h < 0.45 && hsl.s > 0.25; };
export const finish = (c: number, mat: Mat = 'plastic'): Finish => {
  if (LAMP.has(c)) return [0.4, 0, 1.3, 0];
  if (NEON.has(c)) return [0.3, 0, 1.5, 0];
  if (GLASS.has(c)) return [0.05, 0.25, 0.06, 0];
  if (WOOD.has(c) && mat !== 'metal') return [0.5, -1, 0, 0];
  if (STEEL.has(c) && (mat === 'metal' || mat === 'plastic')) return [0.27, 0.85, 0, 0];
  if (c === 0x2a2140 || c === 0x1d1233) return [0.55, 0, 0, 0];
  const [r, m] = BY_MAT[mat];
  return [r, m, 0, mat === 'plant' && isLeaf(c) ? 2 : 0];
};

/** World-space weathering for anything that lies on the floor. */
export const floorMat = (o: THREE.MeshStandardMaterialParameters & { macro?: number }): THREE.Material => {
  const { macro = 1, ...rest } = o; const base = { color: rest.color, map: rest.map, transparent: rest.transparent, opacity: rest.opacity, polygonOffset: rest.polygonOffset, polygonOffsetFactor: rest.polygonOffsetFactor, polygonOffsetUnits: rest.polygonOffsetUnits, emissive: rest.emissive, emissiveMap: rest.emissiveMap, vertexColors: rest.vertexColors };
  for (const k of Object.keys(base) as (keyof typeof base)[]) if (base[k] === undefined) delete base[k];
  const m = pbr ? new THREE.MeshStandardMaterial(rest) : new THREE.MeshLambertMaterial(base as THREE.MeshLambertMaterialParameters);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uMacro: { value: macro } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\n vW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform sampler2D uNoise; uniform float uMacro;')
      .replace('#include <color_fragment>', `#include <color_fragment>
  float big = texture2D(uNoise, vW.xz * 0.0052).r, mid = texture2D(uNoise, vW.xz * 0.031 + 0.3).g, fine = texture2D(uNoise, vW.xz * 0.21).a;
  diffuseColor.rgb *= 1.0 + ((big - 0.5) * 0.55 + (mid - 0.5) * 0.3 + (fine - 0.5) * 0.16) * uMacro;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(roughnessFactor + (mid - 0.5) * 0.5 * uMacro, 0.08, 1.0);');
  };
  m.customProgramCacheKey = () => 'floor' + pbr;
  return m;
};

/** Soap bubble: only the edges exist. */
export class BubbleMat extends THREE.ShaderMaterial {
  readonly color: THREE.Color;
  constructor(color: number, power = 2.4, base = 0.05) {
    const col = new THREE.Color(color);
    super({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uCol: { value: col }, uPow: { value: power }, uBase: { value: base }, uTime: shared.uTime },
      vertexShader: 'varying vec3 n; varying vec3 v; varying vec3 o; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); o = position; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 uCol; uniform float uPow, uBase, uTime; varying vec3 n; varying vec3 v; varying vec3 o; void main(){ float f = pow(1.0 - abs(dot(normalize(n), normalize(v))), uPow); float b = smoothstep(0.85, 1.0, sin(o.y * 7.0 - uTime * 6.0)); gl_FragColor = vec4(uCol * (f * 1.7 + uBase + b * 0.12), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }' });
    this.color = col;
  }
}

/** Exhaust: white at the pipe, coloured in the middle, gone at the tip. */
export class FlameMat extends THREE.ShaderMaterial {
  readonly color: THREE.Color;
  constructor(color: number) {
    const col = new THREE.Color(color);
    super({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uCol: { value: col }, uTime: shared.uTime },
      vertexShader: 'varying float l; varying vec3 n; varying vec3 v; void main(){ l = clamp(-position.z / 2.4, 0.0, 1.0); vec4 p = modelViewMatrix * vec4(position,1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 uCol; uniform float uTime; varying float l; varying vec3 n; varying vec3 v; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 1.5) * (1.0 - l) * (0.8 + 0.2 * sin(l * 24.0 + uTime * 50.0)); gl_FragColor = vec4(mix(uCol, vec3(1.0), pow(1.0 - l, 4.0)) * e * 2.6, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }' });
    this.color = col;
  }
}

export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
};
