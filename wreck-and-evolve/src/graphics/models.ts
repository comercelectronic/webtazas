import * as THREE from 'three';
import { b, c, objDef, on, type CarKind, type ObjDef, type Part } from '../config/objects';
import { carGeo, carMat, isCarMat, SHAPES } from './cars';
import { foliageGeo } from './foliage';
import { geoFrom, getDetail } from './geo';
import { isShared, leafMat, pbr, real } from './materials';
import { scan, SCANS } from './scans';

/** One drawable layer of a thing. `own` geometries are disposed with it. */
export interface Layer { geo: THREE.BufferGeometry; mat: THREE.Material; own: boolean; tinted: boolean }

const tyre = (x: number, z: number, r: number, w: number): Part[] => [...on('rubber', c(0x141416, r, r, w, x, r, z, 0, 0, 1.5708, 26)), ...on('chrome', c(0x8a8e94, r * 0.64, r * 0.6, w * 1.03, x, r, z, 0, 0, 1.5708, 20)), ...on('flat', c(0x0c0c0e, r * 0.5, r * 0.5, w * 1.04, x, r, z, 0, 0, 1.5708, 20)), ...on('chrome', ...[0, 1, 2, 3, 4].map((i) => b(0xb4b8be, w * 1.06, r * 1.18, r * 0.16, x, r, z, i * 0.6283)), c(0x8a8e94, r * 0.16, r * 0.16, w * 1.1, x, r, z, 0, 0, 1.5708, 10))];
export const carExtras = (kind: CarKind, wheels = true): Part[] => {
  const q = SHAPES[kind], x = q.W / 2 - 0.13, out: Part[] = wheels ? q.axles.flatMap((z) => [-1, 1].flatMap((k) => tyre(k * x, z, q.r, 0.26))) : [];
  for (const k of [-1, 1]) out.push(...on('flat', b(0x0c0d0f, 0.22, 0.13, 0.12, k * (q.W / 2 + 0.06), kind === 'bus' ? 2.5 : q.hood + (kind === 'van' ? 0.45 : 0.16), q.glass[3] - (kind === 'van' ? 0.35 : 0.42))));
  if (kind === 'taxi') out.push(...on('lamp', b(0xffd890, 0.7, 0.2, 0.24, 0, q.H + 0.12, -0.3)), ...on('flat', b(0x0c0d0f, 0.8, 0.05, 0.3, 0, q.H + 0.02, -0.3)));
  if (kind === 'van') out.push(...on('chrome', b(0xa8acb0, 1.7, 0.05, 3.4, 0, q.H + 0.12, -1)));
  return out;
};

export const layersOf = (d: ObjDef): Layer[] => {
  if (d.scan) return scan(d.scan).map((p) => ({ geo: p.geo, mat: pbr ? p.mat : p.low, own: false, tinted: true }));
  const out: Layer[] = [];
  if (d.car) out.push({ geo: carGeo(d.car), mat: carMat(d.car), own: false, tinted: true }, { geo: geoFrom(carExtras(d.car)), mat: real, own: true, tinted: false });
  if (d.parts.length) out.push({ geo: geoFrom(d.parts), mat: real, own: true, tinted: d.parts.some((p) => p.i) });
  if (d.plant) out.push({ geo: foliageGeo(d.plant, getDetail()), mat: leafMat(), own: true, tinted: true });
  return out;
};
/** Scans are one unit tall. */
export const unitOf = (d: ObjDef): number => (d.scan ? d.h : 1);
export const scansFor = (ids: Iterable<string>): string[] => [...new Set([...ids].map((i) => objDef(i).scan).filter((x): x is string => !!x))];
export const paletteOf = (d: ObjDef): number[] => (d.scan ? SCANS[d.scan].pal : d.plant ? [0x3a4a20, 0x4a5a28, 0x5a4a34, 0x2c3a1a] : d.car ? [0x9a9ea4, 0x1a1c1f, 0xb8bcc0, 0x2a2c30] : [...new Set(d.parts.map((p) => SOLID[p.m ?? 'flat'] ?? p.c))].slice(0, 6));
const SOLID: Record<string, number> = { plaster: 0xb8b2a6, darkwood: 0x4a3828, plank: 0x7a6448, rust: 0x6a4028, corrugated: 0x8a8e90, brick: 0x8a4a38, brownbrick: 0x6a5040, concrete: 0x9a968e, slate: 0x4a4c50, clayroof: 0x9a5a40, sandstone: 0xa89070, marble: 0xc8c4bc, snow: 0xf0f4f8, bark: 0x4a3c30, rock: 0x6a625c, thatch: 0x8a7848, plate: 0x9a9ca0, container: 0x5a6a78, window: 0x24303a, glass: 0x9ab0b8 };

export const objMesh = (d: ObjDef, tint = 0xffffff): THREE.Group => {
  const g = new THREE.Group(); for (const l of layersOf(d)) { let mat = l.mat; void tint; if (d.car && isCarMat(mat)) { const im = new THREE.InstancedMesh(l.geo, mat, 1); im.setMatrixAt(0, new THREE.Matrix4()); im.setColorAt(0, new THREE.Color(tint)); im.castShadow = im.receiveShadow = true; g.add(im); continue; } const m = new THREE.Mesh(l.geo, mat); m.castShadow = m.receiveShadow = true; m.userData.shared = !l.own; g.add(m); }
  g.scale.setScalar(unitOf(d)); return g;
};
export const ownMat = (m: THREE.Material): boolean => !isShared(m) && !isCarMat(m);
