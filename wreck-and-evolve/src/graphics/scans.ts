import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import info from '../assets/scans.json';

/** Photographed objects (Poly Haven, CC0), one unit tall and standing on the floor. */
export interface ScanInfo { src: string; w: number; d: number; tris: number; pal: number[] }
export const SCANS = info as Record<string, ScanInfo>;
export interface ScanPart { geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial; low: THREE.MeshLambertMaterial }
/** A single-page build (scripts/onepage.mjs) hands every asset over as a blob; everywhere else this is a plain path. */
const packed = (globalThis as { __pack?: Map<string, { url: string; blob: Blob }> }).__pack;
export const assetUrl = (p: string): string => packed?.get(p)?.url ?? `${import.meta.env.BASE_URL}a/${p}`;
/** Raw bytes, without fetching a blob: address, which strict pages forbid. */
export const assetBytes = async (p: string): Promise<ArrayBuffer> => { const b = packed?.get(p)?.blob; if (b) return b.arrayBuffer(); const r = await fetch(assetUrl(p)); if (!r.ok) throw new Error(`${p}: ${r.status}`); return r.arrayBuffer(); };

const cache = new Map<string, ScanPart[]>(), going = new Map<string, Promise<void>>();
let loader: GLTFLoader | null = null; let maxAniso = 4;
export const setAniso = (n: number): void => { maxAniso = Math.min(8, n); };

const floats = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, n: number): THREE.BufferAttribute => { const o = new Float32Array(a.count * n); for (let i = 0; i < a.count; i++) for (let k = 0; k < n; k++) o[i * n + k] = a.getComponent(i, k); return new THREE.BufferAttribute(o, n); };
const fetchScan = async (id: string): Promise<void> => {
  if (!loader) { loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); if (packed) loader.register((p) => { (p as unknown as { textureLoader: THREE.TextureLoader }).textureLoader = new THREE.TextureLoader(); return { name: 'img' }; }); }
  const g = await loader.parseAsync(await assetBytes(`m/${id}.glb`), ''), out: ScanPart[] = []; g.scene.updateMatrixWorld(true);
  g.scene.traverse((o) => {
    const m = o as THREE.Mesh; if (!m.isMesh) return; const q = new THREE.BufferGeometry(), src = m.geometry;
    q.setAttribute('position', floats(src.attributes.position, 3)); q.setIndex(src.index); q.setAttribute('uv', src.attributes.uv ? floats(src.attributes.uv, 2) : new THREE.BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (src.attributes.normal) q.setAttribute('normal', floats(src.attributes.normal, 3)); else q.computeVertexNormals(); q.applyMatrix4(m.matrixWorld); q.computeBoundingSphere(); q.computeBoundingBox();
    const mat = m.material as THREE.MeshStandardMaterial; if (mat.transparent || mat.alphaTest) { mat.transparent = false; mat.alphaTest = 0.45; mat.depthWrite = true; }
    for (const t of [mat.map, mat.normalMap, mat.roughnessMap]) if (t) t.anisotropy = maxAniso;
    out.push({ geo: q, mat, low: new THREE.MeshLambertMaterial({ map: mat.map, color: mat.color, alphaTest: mat.alphaTest, side: mat.side }) });
  });
  cache.set(id, out);
};
export const loadScan = (id: string): Promise<void> => { if (!going.has(id)) going.set(id, fetchScan(id).catch((e) => { going.delete(id); throw e; })); return going.get(id)!; };
export const scan = (id: string): ScanPart[] => cache.get(id) ?? [];
export const hasScan = (id: string): boolean => cache.has(id);
/** Frees every scan not in the list: only one world's worth of photographs stays on the GPU. */
export const keepScans = (keep: Set<string>): void => { for (const [id, ps] of cache) if (!keep.has(id)) { for (const p of ps) { p.geo.dispose(); for (const t of [p.mat.map, p.mat.normalMap, p.mat.roughnessMap, p.mat.metalnessMap, p.mat.aoMap]) t?.dispose(); p.mat.dispose(); p.low.dispose(); } cache.delete(id); going.delete(id); } };
/** A single, movable copy, h units tall. */
export const scanMesh = (id: string, h: number, pbr = true, tint?: number): THREE.Group => { const g = new THREE.Group(); for (const p of scan(id)) { let mat: THREE.Material = pbr ? p.mat : p.low; if (tint !== undefined) { mat = mat.clone(); (mat as THREE.MeshStandardMaterial).color.multiply(new THREE.Color(tint)); } const m = new THREE.Mesh(p.geo, mat); m.castShadow = m.receiveShadow = true; m.userData.shared = true; g.add(m); } g.scale.setScalar(h); return g; };
