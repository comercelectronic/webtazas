import * as THREE from 'three';
import type { Surf } from '../config/objects';
import { assetBytes } from './scans';

/**
 * Photographed surfaces for everything that is not itself a photographed object. One physically based
 * material; every vertex says which layer of the surface atlas it wears and how. Projection is
 * triplanar in object space, so no model needs texture coordinates.
 */
export type Finish = [rough: number, metal: number, glow: number, flag: number]; // flag 1 = takes the instance tint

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
  uTime: { value: 0 }, uNoise: { value: noiseTex }, uSurfC: { value: null as THREE.Texture | null }, uSurfN: { value: null as THREE.Texture | null }, uSky: { value: null as THREE.Texture | null }, uSkyGain: { value: 1 }, uSkyExp: { value: 1 },
  uCam: { value: new THREE.Vector3() }, uHero: { value: new THREE.Vector4(0, -99, 0, 1) }, uMask: { value: null as THREE.Texture | null }, uSun: { value: new THREE.Vector3(26, 52, -18).normalize() }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uAmb: { value: new THREE.Color(0.5, 0.5, 0.6) },
};

const LAYERS: Surf[] = ['plaster', 'oak', 'darkwood', 'plank', 'greenmetal', 'bluemetal', 'rust', 'corrugated', 'brick', 'brownbrick', 'concrete', 'clayroof', 'linen', 'leather', 'facade', 'sandstone', 'marble', 'snow', 'bark', 'rock', 'slate', 'thatch', 'plate', 'container'];
/** How many world units one tile of each photograph covers. */
const TILE: Partial<Record<Surf, number>> = { plaster: 4, oak: 3, darkwood: 2.4, plank: 3.2, brick: 2.6, brownbrick: 2.6, concrete: 4, clayroof: 3, linen: 1, leather: 1.4, facade: 5, sandstone: 3.6, marble: 4, snow: 3, bark: 1.6, rock: 6, slate: 3, thatch: 2.4, plate: 4, container: 3.4, corrugated: 2.4, rust: 2, greenmetal: 2, bluemetal: 2 };
const METAL = new Set<Surf>(['plate', 'corrugated', 'rust']);
/** [layer (-1 plain, -2 building glass), tile size; negative = repaint with the vertex colour] */
export const layerOf = (m: Surf | undefined, color: number): [number, number] => { if (m === 'window') return [-2, 1]; const l = m ? LAYERS.indexOf(m) : -1; return [l, (TILE[m!] ?? 2) * (color === 0xffffff ? 1 : -1)]; };
export const finish = (m: Surf | undefined): Finish => {
  switch (m) {
    case 'glass': return [0.04, 0.2, 0, 0]; case 'window': return [0.06, 0, 0, 0]; case 'paint': return [0.32, 0, 0, 0]; case 'chrome': return [0.14, 1, 0, 0]; case 'rubber': return [0.82, 0, 0, 0];
    case 'lamp': return [0.4, 0, 5, 0]; case 'ice': return [0.05, 0.1, 0, 0]; case 'flat': case undefined: return [0.6, 0, 0, 0];
    default: return [1, METAL.has(m) ? 0.55 : 0, 0, 0];
  }
};

let atlas: Promise<void> | null = null;
/** Through a blob, so the pixels stay readable even when the page sits in a sandboxed frame. */
const loadImage = async (p: string): Promise<HTMLImageElement> => { const i = new Image(), u = URL.createObjectURL(new Blob([await assetBytes(p)], { type: 'image/webp' })); i.decoding = 'async'; i.src = u; await i.decode(); URL.revokeObjectURL(u); return i; };
export const loadSurfaces = (aniso: number): Promise<void> => (atlas ??= (async () => {
  for (const [k, f, srgb] of [['uSurfC', 'surf_c.webp', true], ['uSurfN', 'surf_n.webp', false]] as const) {
    const img = await loadImage(f), P = img.width, n = LAYERS.length, c = document.createElement('canvas'); c.width = P; c.height = P; const g = c.getContext('2d', { willReadFrequently: true })!, data = new Uint8Array(P * P * 4 * n);
    for (let i = 0; i < n; i++) { g.drawImage(img, 0, i * P, P, P, 0, 0, P, P); data.set(g.getImageData(0, 0, P, P).data, i * P * P * 4); }
    const t = new THREE.DataArrayTexture(data, P, P, n); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; shared[k].value = t;
  }
})());
const texCache = new Map<string, THREE.Texture>();
/** Photographs used by one world; released with `dropTextures`. */
export const loadTexture = async (path: string, srgb: boolean, aniso = 8): Promise<THREE.Texture> => { const hit = texCache.get(path); if (hit) return hit; const t = new THREE.Texture(await loadImage(path)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; texCache.set(path, t); return t; };
export const texture = (path: string): THREE.Texture | null => texCache.get(path) ?? null;
export const dropTextures = (keep: Set<string>): void => { for (const [k, t] of texCache) if (!keep.has(k) && k !== 'leaves.webp') { t.dispose(); texCache.delete(k); } };

const TRI = `
#ifdef HAS_ATLAS
  precision highp sampler2DArray; uniform sampler2DArray uSurfC, uSurfN;
#endif
varying vec4 vSurf; varying vec2 vLay; varying vec3 vObj; varying vec3 vON; varying vec3 vTx; varying vec3 vTy; varying vec3 vTz; uniform sampler2D uNoise;
float hash2(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }`;
const patch = (m: THREE.Material, pbr: boolean): void => {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared); s.defines = { ...s.defines, HAS_ATLAS: '' };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 surf; attribute vec2 lay; varying vec4 vSurf; varying vec2 vLay; varying vec3 vObj; varying vec3 vON; varying vec3 vTx; varying vec3 vTy; varying vec3 vTz;')
      .replace('#include <color_vertex>', `vColor = vec4(color, 1.0);
#ifdef USE_INSTANCING_COLOR
  if (abs(surf.w - 1.0) < 0.3) vColor.rgb *= instanceColor.rgb;
#endif`)
      .replace('#include <begin_vertex>', `vec3 transformed = position; vSurf = surf; vLay = lay; vObj = position; vON = normal;
  mat3 toView = normalMatrix;
#ifdef USE_INSTANCING
  mat3 im3 = mat3(instanceMatrix); toView = normalMatrix * im3;
#endif
  vTx = normalize(toView * vec3(1.0, 0.0, 0.0)); vTy = normalize(toView * vec3(0.0, 1.0, 0.0)); vTz = normalize(toView * vec3(0.0, 0.0, 1.0));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + TRI)
      .replace('#include <color_fragment>', `#include <color_fragment>
  vec3 w3 = pow(abs(normalize(vON)), vec3(6.0)); w3 /= w3.x + w3.y + w3.z; float rgh = vSurf.x; vec3 bump = vec3(0.0); float ly = floor(vLay.x + 0.5);
  if (ly > -0.5) {
    float k = 1.0 / abs(vLay.y); vec2 ux = vObj.zy * k, uy = vObj.xz * k, uz = vObj.xy * k;
    vec3 cx = texture(uSurfC, vec3(ux, ly)).rgb, cy = texture(uSurfC, vec3(uy, ly)).rgb, cz = texture(uSurfC, vec3(uz, ly)).rgb, ph = cx * w3.x + cy * w3.y + cz * w3.z;
    vec3 nx = texture(uSurfN, vec3(ux, ly)).rgb, ny = texture(uSurfN, vec3(uy, ly)).rgb, nz = texture(uSurfN, vec3(uz, ly)).rgb; rgh = clamp(nx.b * w3.x + ny.b * w3.y + nz.b * w3.z, 0.12, 1.0);
    nx.xy = nx.xy * 2.0 - 1.0; ny.xy = ny.xy * 2.0 - 1.0; nz.xy = nz.xy * 2.0 - 1.0; bump = vec3(0.0, nx.y, nx.x) * w3.x + vec3(ny.x, 0.0, ny.y) * w3.y + vec3(nz.x, nz.y, 0.0) * w3.z;
    if (vLay.y > 0.0) diffuseColor.rgb *= ph; else { vec3 av = textureLod(uSurfC, vec3(0.5, 0.5, ly), 9.0).rgb; diffuseColor.rgb *= clamp(dot(ph, vec3(0.333)) / max(0.02, dot(av, vec3(0.333))), 0.25, 1.8); }
  } else if (ly < -1.5) { // building glass: dark rooms, a few blinds, slightly uneven panes
    vec2 cell = floor(vec2((vObj.x + vObj.z) * 0.62, vObj.y * 0.6)); float h = hash2(cell); diffuseColor.rgb = mix(vec3(0.018, 0.024, 0.03), vec3(0.32, 0.3, 0.26), step(0.72, h) * 0.55 * step(fract(vObj.y * 0.6), 0.35 + h * 0.6)); bump = (vec3(hash2(cell + 3.0), hash2(cell + 7.0), hash2(cell + 11.0)) - 0.5) * 0.035;
  }
  float grime = texture2D(uNoise, vObj.xz * 0.09 + vObj.y * vec2(0.071, 0.053)).g; diffuseColor.rgb *= 0.86 + grime * 0.28;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * vSurf.z;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n  normal = normalize(normal + (vTx * bump.x + vTy * bump.y + vTz * bump.z));');
    if (pbr) s.fragmentShader = s.fragmentShader
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rgh + (grime - 0.5) * 0.12, 0.04, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = clamp(vSurf.y, 0.0, 1.0);');
  };
  m.customProgramCacheKey = () => 'real' + pbr;
};
const make = (pbr: boolean, o: { fog?: boolean } = {}): THREE.Material => { const m = pbr ? new THREE.MeshStandardMaterial({ vertexColors: true, ...o }) : new THREE.MeshLambertMaterial({ vertexColors: true, ...o }); patch(m, pbr); return m; };
const sets = { hi: make(true), lo: make(false) };

/** The one material behind every procedural thing. */
export let real: THREE.Material = sets.hi;
export let pbr = true;
export const usePbr = (on: boolean): void => { pbr = on; real = on ? sets.hi : sets.lo; };
export const glow = new THREE.MeshBasicMaterial({ vertexColors: true });
export const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, roughness: 0.02, metalness: 0, envMapIntensity: 2.2, specularIntensity: 1, depthWrite: false });

/** Leaf cards cut from photographs, swaying a little. */
const leafMats = new Map<string, THREE.Material>();
export const leafMat = (): THREE.Material => {
  const k = String(pbr); let m = leafMats.get(k); if (m) return m; const o = { map: texture('leaves.webp'), alphaTest: 0.42, side: THREE.DoubleSide, vertexColors: true };
  m = pbr ? new THREE.MeshStandardMaterial({ ...o, roughness: 0.62, envMapIntensity: 0.7 }) : new THREE.MeshLambertMaterial(o);
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uTime: shared.uTime }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', `vec3 transformed = position;
#ifdef USE_INSTANCING
  float sw = position.y * 0.012; transformed.x += sin(uTime * 1.7 + instanceMatrix[3].x * 0.4 + position.y * 0.7 + position.z) * sw; transformed.z += cos(uTime * 1.3 + instanceMatrix[3].z * 0.4 + position.x) * sw;
#endif`); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize(vNormal);').replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= 1.0 + 0.6 * max(0.0, log2(max(length(dFdx(vMapUv)), length(dFdy(vMapUv))) * 512.0));'); };
  m.customProgramCacheKey = () => 'leaf' + k; leafMats.set(k, m); return m;
};
export const isShared = (m: THREE.Material): boolean => m === sets.hi || m === sets.lo || m === glow || m === glassMat || [...leafMats.values()].includes(m);

const EQ = 'vec2 eq(vec3 d){ return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5); }';
/** Undoes the camera curve baked in the sky photograph, so our own curve can be applied once. */
export const SKY_GLSL = `${EQ} uniform sampler2D uSky; uniform float uSkyGain, uSkyExp; vec3 invTone(vec3 y){ y = min(y, vec3(0.985)); return (-0.59 * y + 0.03 - sqrt(max(vec3(0.0), -1.0127 * y * y + 1.3702 * y + 0.0009))) / (2.0 * (2.43 * y - 2.51)); }
vec3 skyAt(vec3 d, float lod){ return invTone(textureLod(uSky, eq(d), lod).rgb * uSkyGain) / uSkyExp; }`;

/** Photographed ground: two scales mixed to hide the tiling, melting into the panorama at the horizon. */
export const groundMat = (id: string, tile: number, o: { offset?: number; horizon?: boolean; melt?: [number, number]; tint?: number; rough?: number; normal?: number } = {}): THREE.Material => {
  const c = texture(`f/${id}_c.webp`), n = texture(`f/${id}_n.webp`), base = { color: o.tint ?? 0xffffff, map: c, fog: !o.horizon, ...(o.offset ? { polygonOffset: true, polygonOffsetFactor: -o.offset, polygonOffsetUnits: -o.offset } : {}) };
  const m = pbr ? new THREE.MeshStandardMaterial({ ...base, roughness: 1 }) : new THREE.MeshLambertMaterial(base);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared, { uNr: { value: n }, uTile: { value: 1 / tile }, uRk: { value: o.rough ?? 1 }, uNk: { value: o.normal ?? 1 }, uMelt: { value: new THREE.Vector2(...(o.melt ?? [105, 300])) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\n vW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform sampler2D uNoise, uNr; uniform float uTile, uRk, uNk; uniform vec2 uMelt; ${SKY_GLSL}`)
      .replace('#include <map_fragment>', `
  vec2 q1 = vW.xz * uTile, q2 = mat2(0.8, 0.6, -0.6, 0.8) * vW.xz * uTile * 0.43 + 0.37; float mixk = smoothstep(0.4, 0.62, texture2D(uNoise, vW.xz * 0.021).g);
  vec3 g1 = texture2D(map, q1).rgb, g2 = texture2D(map, q2).rgb; diffuseColor.rgb *= mix(g1, g2, mixk);
  float big = texture2D(uNoise, vW.xz * 0.0047).r, mid = texture2D(uNoise, vW.xz * 0.037 + 0.3).g; diffuseColor.rgb *= 1.0 + (big - 0.5) * 0.42 + (mid - 0.5) * 0.2;`)
      .replace('#include <roughnessmap_fragment>', 'vec3 nr = mix(texture2D(uNr, q1).rgb, texture2D(uNr, q2).rgb, mixk); float roughnessFactor = clamp(nr.b * uRk, 0.08, 1.0);')
      .replace('#include <normal_fragment_maps>', pbr ? 'vec2 nb = (nr.xy * 2.0 - 1.0) * uNk; normal = normalize(normal + (viewMatrix * vec4(nb.x, 0.0, -nb.y, 0.0)).xyz);' : '');
    if (o.horizon) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float hz = smoothstep(uMelt.x, uMelt.y, length(vW.xz)); outgoingLight = mix(outgoingLight, skyAt(normalize(vW - cameraPosition), 0.0), hz);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'ground' + pbr + !!o.horizon;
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
