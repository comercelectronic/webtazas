import * as THREE from 'three';
import { b, c, on, s, t, turned, type CarKind, type Part } from '../config/objects';
import { vehicleById } from '../config/vehicles';
import { carGeo, carMat, SHAPES } from './cars';
import { geoFrom, meshFrom } from './geo';
import { glassMat, pbr } from './materials';
import { carExtras } from './models';
import { scan, scanMesh } from './scans';

export interface Cosmetics { paint: string; wheels: string; topper: string; spoiler: string; sticker: string; trail: string; fx: string }

const PA = -1, PB = -2; // body paint, darker body paint
const W = 0xffffff, K = 0x101113, GY = 0xb0b4b8, DG = 0x3c3f44, GOLD = 0xe0a840;

/** A photographed thing bolted on: [id, height, x, y, z, heading, pitch] */
export type Put = [id: string, h: number, x: number, y: number, z: number, ry?: number, rx?: number];
type Wheel = [x: number, y: number, z: number, r: number, w: number, steer?: boolean];
type Anim = 'key' | 'toast' | 'fish' | 'legL' | 'legR' | 'drum' | 'roll' | 'armL' | 'armR' | 'spin' | 'blade' | 'jiggle';
interface Model { puts?: Put[]; car?: [CarKind, number, number]; body?: Part[]; wheels: Wheel[]; road?: boolean; extra?: { a: Anim; p: [number, number, number]; parts?: Part[]; put?: Put }[]; glass?: Part[]; top: [number, number]; tail: [number, number]; face: [number, number]; tracks?: [x: number, len: number, r: number, w: number] }
const four = (x: number, z: number, r: number, w: number): Wheel[] => [[-x, r, z, r, w, true], [x, r, z, r, w, true], [-x, r, -z, r, w], [x, r, -z, r, w]];
const carWheels = (k: CarKind, sc: number, w: number, y = 0): Wheel[] => { const q = SHAPES[k], x = (q.W / 2 - 0.1) * sc; return [[-x, q.r * sc + y, q.axles[1] * sc, q.r * sc, w, true], [x, q.r * sc + y, q.axles[1] * sc, q.r * sc, w, true], [-x, q.r * sc + y, q.axles[0] * sc, q.r * sc, w], [x, q.r * sc + y, q.axles[0] * sc, q.r * sc, w]]; };
const wire = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, r = 0.022): Part => { const d = new THREE.Vector3(x1 - x0, y1 - y0, z1 - z0), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); return { k: 'c', c: GY, s: [r, r, d.length()], p: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], r: [e.x, e.y, e.z], n: 6 }; };
const trolley = (): Part[] => {
  const o: Part[] = [], X = (z: number, y: number): number => 0.56 + (y - 0.95) * 0.14 + (1.3 - z) * 0.04, y0 = 0.95, y1 = 1.95, z0 = -1.15, z1 = 1.3;
  for (const k of [-1, 1]) { for (let i = 0; i <= 13; i++) { const z = z0 + (i / 13) * (z1 - z0); o.push(wire(k * X(z, y0), y0, z, k * X(z, y1), y1, z * 1.04, 0.014)); } for (let i = 0; i <= 4; i++) { const y = y0 + (i / 4) * (y1 - y0), r = i === 4 || !i ? 0.034 : 0.014; o.push(wire(k * X(z0, y), y, z0 * 1.03, k * X(z1, y), y, z1 * 1.03, r)); } o.push(wire(k * 0.5, 0.42, -1.05, k * 0.44, 0.42, 1.05, 0.036), wire(k * 0.5, 0.42, -1.05, k * 0.62, 1.95, -1.4, 0.036), wire(k * 0.44, 0.42, 1.05, k * 0.52, 0.95, 0.7, 0.036), wire(k * 0.62, 1.95, -1.4, k * 0.62, 2.12, -1.52, 0.036)); }
  for (const z of [z0, z1]) for (let i = 0; i <= 8; i++) { const f = i / 4 - 1; o.push(wire(f * X(z, y0), y0, z, f * X(z, y1), y1, z * 1.04, 0.014)); } for (const z of [z0, z1]) for (let i = 0; i <= 4; i++) { const y = y0 + (i / 4) * (y1 - y0); o.push(wire(-X(z, y), y, z * 1.03, X(z, y), y, z * 1.03, i === 4 ? 0.034 : 0.014)); }
  for (let i = 0; i <= 8; i++) { const f = i / 4 - 1; o.push(wire(f * X(z0, y0), y0, z0, f * X(z1, y0), y0, z1, 0.014)); } return on('chrome', ...o);
};
const washer = (): Part[] => [...on('paint', b(PA, 2.4, 2.7, 2.2, 0, 2.55), b(PA, 2.44, 0.5, 2.24, 0, 3.68)), ...on('flat', b(0x1a1c20, 1, 0.26, 0.06, 0.45, 3.68, 1.12)), ...on('chrome', t(GY, 0.78, 0.1, 6.283, 0, 2.4, 1.13), c(0xd8dade, 0.17, 0.15, 0.14, -0.72, 3.68, 1.16, 1.5708, 0, 0, 20), b(GY, 0.12, 0.34, 0.12, 0.84, 2.4, 1.2)), ...on('lamp', b(0x30c860, 0.12, 0.05, 0.04, 0.3, 3.72, 1.16)), ...on('flat', c(0x0a0b0c, 0.7, 0.7, 0.05, 0, 2.4, 1.1, 1.5708, 0, 0, 28)), ...on('concrete', b(0x54585c, 2.2, 0.2, 2, 0, 1.12))];
const leg = (): Part[] => [...on('chrome', c(GY, 0.13, 0.13, 1, 0, -0.5)), ...on('paint', c(0x2c3036, 0.22, 0.22, 0.7, 0, -0.35), b(0x2c3036, 0.62, 0.22, 1.05, 0, -1.08, 0.14)), ...on('rubber', b(K, 0.66, 0.1, 1.1, 0, -1.2, 0.14))];

export const MODELS: Record<string, Model> = {
  // a die-cast racing car with a wind-up key
  racer: { car: ['racer', 0.8, 0], wheels: carWheels('racer', 0.8, 0.26), road: true, extra: [{ a: 'key', p: [0, 0.98, -0.95], parts: on('chrome', c(GY, 0.045, 0.045, 0.5, 0, -0.1), t(GY, 0.17, 0.045, 6.283, -0.18, 0.22), t(GY, 0.17, 0.045, 6.283, 0.18, 0.22)) }], top: [1.02, 0], tail: [0.74, -1.5], face: [0.5, 1.78] },
  // a shopping trolley with a fire extinguisher taped to it
  kart: { body: [...trolley(), ...on('paint', c(PA, 0.07, 0.07, 1.36, 0, 2.14, -1.54, 0, 0, 1.5708, 14)), ...on('flat', b(0xc8b8a0, 0.5, 0.05, 0.36, 0, 0.98, -0.7))], puts: [['o2', 1.5, 0, 0.62, -1.62, 3.1416, -1.35], ['chicken', 0.42, 0.05, 1, 0.75, 0.5], ['duckling', 0.55, 0.2, 1, -0.1, 0.4]], wheels: [[-0.44, 0.2, 1.05, 0.2, 0.1, true], [0.44, 0.2, 1.05, 0.2, 0.1, true], [-0.5, 0.2, -1.05, 0.2, 0.1], [0.5, 0.2, -1.05, 0.2, 0.1]], road: true, top: [2.05, 0.2], tail: [1.9, -1.2], face: [1.5, 1.42] },
  // a bathtub. Still full
  buggy: { body: [...on('marble', turned(0xf4f2ec, [[0.02, 0.5], [0.5, 0.5], [0.74, 0.62], [0.88, 0.95], [0.95, 1.42], [1.04, 1.5], [1.03, 1.56], [0.93, 1.52], [0.86, 1.42], [0.8, 1], [0.6, 0.7], [0.02, 0.66]], 1, 1.75)), ...on('ice', turned(0x6a98a4, [[0.02, 1.27], [0.84, 1.27]], 1, 1.75)), ...on('snow', ...[[0.3, 0.7, 0.24], [-0.25, 0.9, 0.3], [0.05, 1.15, 0.22], [-0.45, 0.35, 0.2], [0.5, 0.2, 0.17], [-0.5, -0.4, 0.19], [0.42, -0.6, 0.22]].map(([x, z, r]) => s(W, r * 1.3, r * 0.6, r * 1.3, x, 1.3, z))), ...on('chrome', c(GY, 0.05, 0.05, 0.6, -0.16, 1.8, -1.62), c(GY, 0.05, 0.05, 0.6, 0.16, 1.8, -1.62), t(GY, 0.16, 0.05, 3.1416, 0, 2.1, -1.62), c(GY, 0.06, 0.05, 0.5, 0, 2.1, -1.4, 1.3), ...[-0.3, 0.3].flatMap((x) => [c(GY, 0.09, 0.09, 0.05, x, 2, -1.62, 0, 0, 1.5708), b(GY, 0.05, 0.24, 0.05, x * 1.2, 2, -1.62), b(GY, 0.05, 0.05, 0.24, x * 1.2, 2, -1.62)]), b(DG, 1.7, 0.1, 0.12, 0, 0.44, 1.1), b(DG, 1.7, 0.1, 0.12, 0, 0.44, -1.1)), ...on('paint', b(PA, 0.36, 0.1, 2.6, 0, 0.44))], puts: [['duckling', 0.62, 0.15, 1.24, 0.15, 0.3]], wheels: four(0.96, 1.15, 0.5, 0.34), top: [1.55, -0.4], tail: [1.5, -1.8], face: [1, 1.75] },
  // a car. With a very large engine
  muscle: { car: ['sport', 0.86, 0.12], body: [...on('chrome', b(GY, 0.62, 0.24, 0.72, 0, 0.98, 0.98), c(GY, 0.1, 0.1, 0.62, -0.2, 1.14, 0.98, 1.5708), c(GY, 0.1, 0.1, 0.62, 0.2, 1.14, 0.98, 1.5708), ...[-1, 1].flatMap((k) => [0, 1, 2, 3].map((i) => c(GY, 0.05, 0.05, 0.36, k * 0.42, 0.98, 0.72 + i * 0.17, 0, 0, k * 0.9))), ...[-1, 1].map((k) => c(GY, 0.09, 0.09, 1.7, k * 0.98, 0.3, -0.1, 1.5708))), ...on('flat', b(K, 0.66, 0.16, 0.3, 0, 1.28, 1.02), b(PB, 1.62, 0.05, 0.38, 0, 1.12, -1.86), b(K, 0.05, 0.22, 0.2, -0.6, 1, -1.82), b(K, 0.05, 0.22, 0.2, 0.6, 1, -1.82))], wheels: carWheels('sport', 0.86, 0.4, 0.08), road: true, top: [1.24, -0.2], tail: [1, -1.8], face: [0.72, 2.02] },
  // the sofa. Six-wheel drive
  sofa: { puts: [['v_sofa', 1.42, 0, 0.62, 0]], body: on('rust', b(W, 2.9, 0.14, 0.16, 0, 0.56, 0.42), b(W, 2.9, 0.14, 0.16, 0, 0.56, -0.42), b(W, 0.14, 0.14, 1.4, -1.1, 0.56), b(W, 0.14, 0.14, 1.4, 1.1, 0.56)), wheels: [...four(1.28, 0.66, 0.46, 0.3), [-0.45, 0.46, -0.66, 0.46, 0.3], [0.45, 0.46, -0.66, 0.46, 0.3]], top: [2, -0.35], tail: [1.9, -0.62], face: [1, 0.68] },
  // whatever is under the cover is very large
  monster: { puts: [['car', 1.24, 0, 1.42, 0]], body: [...on('paint', b(PA, 0.24, 0.18, 3.1, -0.45, 1.36), b(PA, 0.24, 0.18, 3.1, 0.45, 1.36)), ...on('chrome', ...[-1.25, 1.25].flatMap((z) => [c(GY, 0.09, 0.09, 1.9, 0, 0.92, z, 0, 0, 1.5708), ...[-1, 1].flatMap((k) => [c(GY, 0.07, 0.07, 0.7, k * 0.62, 1.16, z + 0.18, 0.3), c(0xb89018, 0.13, 0.13, 0.5, k * 0.62, 1.2, z - 0.14, -0.3)])]))], wheels: four(1.16, 1.28, 0.94, 0.72), top: [2.55, -0.1], tail: [2.1, -1.6], face: [1.9, 1.75] },
  // a bull, and what makes him a dozer
  dozer: { puts: [['forklift', 1.7, 0, 0.72, -0.5, 1.5708], ['cow', 1.7, 0, 1.6, 1.05]], body: [...on('greenmetal', b(PA, 2, 0.5, 3.1, 0, 0.72), b(PA, 1.2, 0.5, 0.8, 0, 1.2, 1.1)), ...on('chrome', c(GY, 0.09, 0.09, 1.2, -0.85, 0.8, 1.9, 1.35), c(GY, 0.09, 0.09, 1.2, 0.85, 0.8, 1.9, 1.35)), ...on('rust', c(W, 0.1, 0.1, 1.1, 0.8, 2.6, -1.2))], extra: [{ a: 'blade', p: [0, 0, 0], parts: [...on('rust', b(W, 3.1, 0.5, 0.14, 0, 0.3, 2.62, -0.28), b(W, 3.1, 0.5, 0.14, 0, 0.75, 2.52, 0), b(W, 3.1, 0.4, 0.14, 0, 1.15, 2.6, 0.35)), ...on('chrome', b(GY, 3.14, 0.12, 0.18, 0, 0.08, 2.74, -0.28))] }], wheels: [], tracks: [1.15, 3.3, 0.5, 0.52], top: [3.2, 1], tail: [2.5, -1.5], face: [0.85, 2.74] },
  // the stove. On, obviously
  toaster: { puts: [['v_stove', 2.35, 0, 0.62, 0], ['noodles', 0.6, -0.3, 2.95, 0.3]], body: [...on('rust', b(W, 1.6, 0.16, 2, 0, 0.6)), ...on('paint', b(PA, 1.66, 0.22, 2.05, 0, 0.78)), ...on('chrome', ...[-0.45, 0.45].flatMap((x) => [c(GY, 0.2, 0.3, 0.7, x, 1.3, -1.25, 1.5708, 0, 0, 20), c(0x26282c, 0.25, 0.25, 0.04, x, 1.3, -1.61, 1.5708, 0, 0, 20)]))], wheels: four(0.96, 0.8, 0.5, 0.42), top: [2.98, -0.3], tail: [2.7, -0.9], face: [1.5, 1] },
  // a tank. For fish
  tank: { body: [...on('greenmetal', b(PA, 1.7, 0.55, 3.2, 0, 0.8)), ...on('chrome', ...[-1, 1].flatMap((x) => [-1.35, 1.35].map((z) => b(0x4a4d52, 0.09, 1.9, 0.09, x, 2.05, z))), ...[1.12, 3].flatMap((y) => [b(0x4a4d52, 2.09, 0.1, 0.1, 0, y, 1.35), b(0x4a4d52, 2.09, 0.1, 0.1, 0, y, -1.35), b(0x4a4d52, 0.1, 0.1, 2.8, 1, y, 0), b(0x4a4d52, 0.1, 0.1, 2.8, -1, y, 0)]), c(0x3c4a3c, 0.13, 0.15, 1.7, 0, 1.3, 2.4, 1.5708, 0, 0, 18), c(0x3c4a3c, 0.19, 0.19, 0.3, 0, 1.3, 3.2, 1.5708, 0, 0, 18)), ...on('sandstone', b(W, 1.95, 0.2, 2.65, 0, 1.2)), ...on('rock', s(W, 0.35, 0.3, 0.3, -0.5, 1.4, -0.8), s(W, 0.25, 0.2, 0.25, 0.6, 1.36, 0.7))], glass: [b(0xa8d8e0, 1.98, 1.85, 2.68, 0, 2.06), b(0x58a8b8, 1.9, 1.4, 2.6, 0, 1.95)], extra: [{ a: 'fish', p: [0, 1.95, 0], put: ['chicken', 0.36, 0, 0, 0, 1.5708] }], wheels: [], tracks: [1.12, 3.5, 0.52, 0.5], top: [3.05, 0], tail: [2.6, -1.5], face: [0.85, 1.65] },
  // the duck
  duck: { puts: [['duckling', 3, 0, 0.35, 0]], body: on('chrome', ...[-1, 1].flatMap((k) => [c(0x6a6e74, 0.34, 0.26, 1.5, k * 1.32, 1.3, -0.6, 1.5708, 0, 0, 24), c(GY, 0.36, 0.36, 0.14, k * 1.32, 1.3, 0.2, 1.5708, 0, 0, 24), c(0x26282c, 0.3, 0.2, 0.04, k * 1.32, 1.3, 0.28, 1.5708, 0, 0, 24), b(0x6a6e74, 0.5, 0.12, 0.7, k * 1.05, 1.3, -0.5)])), wheels: four(0.92, 0.95, 0.42, 0.32), top: [3.25, 0.5], tail: [1.9, -1.45], face: [2.1, 1.75] },
  // washing machine, unloaded, unhinged
  titan: { body: washer(), glass: [s(0x9ab4c0, 0.7, 0.7, 0.24, 0, 2.4, 1.14)], extra: [{ a: 'drum', p: [0, 2.4, 1.12], parts: [...on('linen', s(0x3a5a8c, 0.3, 0.2, 0.06, 0.3, 0.1), s(0x9a2a24, 0.24, 0.2, 0.06, -0.26, -0.24)), ...on('leather', s(W, 0.2, 0.16, 0.06, -0.1, 0.36))] }, { a: 'legL', p: [-0.72, 1.24, 0], parts: leg() }, { a: 'legR', p: [0.72, 1.24, 0], parts: leg() }, { a: 'armL', p: [-1.36, 3, 0], parts: [...on('chrome', c(GY, 0.11, 0.11, 1.2, 0, -0.6)), ...on('rust', c(W, 0.24, 0.24, 0.7, 0, -1.25, 0, 0, 0, 1.5708))] }, { a: 'armR', p: [1.36, 3, 0], parts: [...on('chrome', c(GY, 0.11, 0.11, 1.2, 0, -0.6)), ...on('rust', c(W, 0.24, 0.24, 0.7, 0, -1.25, 0, 0, 0, 1.5708))] }], wheels: [], top: [3.95, 0], tail: [3.4, -1.15], face: [3.05, 1.16] },
  // coffee cart, no brakes, no sleep
  coffee: { puts: [['v_coffee', 3.5, 0, 0.42, 0, 1.5708], ['bbq', 1.5, -0.55, 1.2, -2.5, 0, -1.4], ['bbq', 1.5, 0.55, 1.2, -2.5, 0, -1.4]], body: [...on('paint', b(PA, 2.1, 0.24, 4.3, 0, 0.7), b(PA, 2.3, 0.4, 0.3, 0, 0.72, 2.2)), ...on('rust', b(W, 1.6, 0.16, 1.2, 0, 1, -2.4))], wheels: four(1.18, 1.5, 0.66, 0.5), top: [3.95, 0], tail: [2.2, -2.2], face: [1.25, 2.3] },
  // somewhere between a moon and a mistake
  planet: { extra: [{ a: 'roll', p: [0, 2.1, 0], parts: on('rock', s(0x8a8c94, 2.1, 2.1, 2.1), s(0x6a6460, 0.7, 0.4, 0.7, 0.9, 1.6, 0.5), s(0x6a6460, 0.6, 0.6, 0.3, -0.6, -0.4, 1.85), s(0x7a7470, 0.35, 0.7, 0.7, 1.9, -0.3, -0.3), s(0x7a7470, 0.7, 0.35, 0.6, -0.6, -1.85, -0.4), s(0x6a6460, 0.35, 0.6, 0.6, -1.9, 0.5, -0.5), s(0x6a6460, 0.6, 0.6, 0.35, 0.4, 0.4, -1.95)) }, { a: 'spin', p: [0, 2.1, 0], parts: on('rock', ...Array.from({ length: 34 }, (_, i) => { const a = i * 0.1848, q = 2.95 + ((i * 37) % 7) * 0.09, k = 0.08 + ((i * 13) % 5) * 0.035; return s(0x9a9088, k * 1.3, k, k, Math.cos(a) * q, Math.sin(a) * 0.6, Math.sin(a) * q, i, i * 2); })) }], wheels: [], top: [4.3, 0], tail: [3, -2], face: [2.2, 2.1] },
};

const TOPPERS: Record<string, { parts?: Part[]; put?: Put }> = {
  cone: { put: ['cone', 1.1, 0, 0, 0] }, duck: { put: ['duckling', 0.9, 0, 0, 0] }, gnome: { put: ['gnome', 1.2, 0, 0, 0] }, goldgnome: { put: ['gnome', 1.2, 0, 0, 0] },
  egg: { parts: [...on('paint', turned(0xf6f4ee, [[0.02, 0.09], [0.4, 0.08], [0.66, 0.04], [0.78, 0]], 1, 0.9), s(0xe89a10, 0.3, 0.2, 0.3, 0.05, 0.1))] },
  propeller: { parts: [...on('linen', s(0x8a1a16, 0.5, 0.36, 0.5, 0, 0.06), s(0x1c3c6a, 0.36, 0.38, 0.51, 0, 0.06)), ...on('chrome', c(GY, 0.03, 0.03, 0.34, 0, 0.5)), ...on('paint', b(0xc89018, 1.3, 0.03, 0.16, 0, 0.68, 0, 0.2), b(0xc89018, 0.16, 0.03, 1.3, 0, 0.68, 0, 0, 0, 0.2))] },
  crown: { parts: on('chrome', c(GOLD, 0.52, 0.48, 0.34, 0, 0.2, 0, 0, 0, 0, 28), ...[0, 0.785, 1.571, 2.356, 3.142, 3.927, 4.712, 5.498].flatMap((a) => [c(GOLD, 0.01, 0.13, 0.36, Math.sin(a) * 0.47, 0.52, Math.cos(a) * 0.47), s(0xf0e8d8, 0.05, 0.05, 0.05, Math.sin(a) * 0.47, 0.72, Math.cos(a) * 0.47)])) },
};
const SPOILERS: Record<string, Part[]> = {
  sport: on('paint', b(PB, 2, 0.06, 0.46, 0, 0.62, 0, -0.1), b(PB, 0.05, 0.26, 0.56, -1, 0.64), b(PB, 0.05, 0.26, 0.56, 1, 0.64), b(K, 0.06, 0.6, 0.2, -0.6, 0.3), b(K, 0.06, 0.6, 0.2, 0.6, 0.3)),
  ironing: [...on('linen', b(0x7a98b8, 0.62, 0.09, 2.3, 0, 0.7, 0, 0, 1.5708)), ...on('chrome', c(GY, 0.035, 0.035, 1, -0.4, 0.25, 0, 0, 0, 0.6), c(GY, 0.035, 0.035, 1, 0.4, 0.25, 0, 0, 0, -0.6))],
  wings: on('chrome', ...[-1, 1].flatMap((k) => [b(0xb8bcc0, 1.7, 0.05, 0.6, k * 1.1, 0.5, 0, 0, k * -0.2, k * 0.22), b(0x8a1a16, 0.5, 0.06, 0.4, k * 1.85, 0.68, -0.08, 0, k * -0.2, k * 0.22), c(0x6a6e74, 0.12, 0.12, 0.7, k * 0.9, 0.36, 0.1, 1.5708, 0, 0, 16)])),
};
const STICKERS: Record<string, Part[]> = {
  moustache: on('leather', ...[-1, 1].flatMap((k) => [s(0x2a1a12, 0.3, 0.11, 0.09, k * 0.24, 0, 0, 0, 0, k * -0.25), c(0x2a1a12, 0.01, 0.075, 0.4, k * 0.62, 0.1, 0, 0, 0, k * -0.9)])),
  lips: on('paint', s(0xa01018, 0.34, 0.1, 0.1, 0, -0.08), s(0xa01018, 0.2, 0.1, 0.1, -0.14, 0.06), s(0xa01018, 0.2, 0.1, 0.1, 0.14, 0.06)),
  bolt: on('lamp', b(0xffb020, 0.16, 0.42, 0.05, 0.07, 0.18, 0, 0, 0, -0.4), b(0xffb020, 0.16, 0.42, 0.05, -0.07, -0.16, 0, 0, 0, -0.4)),
};
const roadWheel = (r: number, w: number): Part[] => [...on('rubber', turned(0x131315, [[r * 0.62, -w / 2], [r * 0.93, -w / 2], [r, -w * 0.36], [r, w * 0.36], [r * 0.93, w / 2], [r * 0.62, w / 2]])), ...on('chrome', turned(0xc4c8cc, [[r * 0.67, -w * 0.52], [r * 0.6, -w * 0.5], [r * 0.56, -w * 0.2], [r * 0.56, w * 0.2], [r * 0.6, w * 0.5], [r * 0.67, w * 0.52]]), c(0x9a9ea4, r * 0.15, r * 0.15, w * 0.96, 0, 0, 0, 0, 0, 0, 14), ...[0, 1, 2, 3, 4].flatMap((i) => [-1, 1].map((k) => b(0xb0b4b8, r * 1.12, w * 0.1, r * 0.13, 0, k * w * 0.4, 0, 0, i * 1.2566)))), ...on('flat', c(0x0a0a0b, r * 0.56, r * 0.56, w * 0.5, 0, 0, 0, 0, 0, 0, 24))];
/** Axle along y; the wheel group lays them down. */
const WHEEL_STYLES: Record<string, (r: number, w: number) => Part[]> = {
  stock: roadWheel,
  donut: (r, w) => [...on('linen', t(0xb87838, r * 0.64, r * 0.35, 6.283, 0, 0, 0, 1.5708)), ...on('paint', t(0x4a2414, r * 0.65, r * 0.33, 6.283, 0, w * 0.14, 0, 1.5708), t(0x4a2414, r * 0.65, r * 0.33, 6.283, 0, -w * 0.14, 0, 1.5708), ...Array.from({ length: 16 }, (_, i) => b([0xd8d4c8, 0xc83a4a, 0x3a7ac0, 0xd8a830][i % 4], r * 0.15, 0.02, r * 0.04, Math.cos(i * 2.4) * r * 0.65, (i % 2 ? 1 : -1) * (w * 0.14 + r * 0.33), Math.sin(i * 2.4) * r * 0.65, 0, i)))],
  pizza: (r, w) => [...on('linen', turned(0xc08a48, [[0.01, -w / 2], [r * 0.95, -w / 2], [r, 0], [r * 0.95, w / 2], [r * 0.85, w * 0.42], [0.01, w * 0.42]])), ...on('leather', c(0xd8a040, r * 0.85, r * 0.85, w * 1.02, 0, 0, 0, 0, 0, 0, 28), ...[0, 1.26, 2.5, 3.77, 5, 0.6].map((a, i) => c(0x9a2a1a, r * 0.15, r * 0.15, w * 1.08, Math.sin(a) * r * (i > 4 ? 0.1 : 0.54), 0, Math.cos(a) * r * (i > 4 ? 0.1 : 0.54), 0, 0, 0, 14)))],
  neon: (r, w) => [...roadWheel(r, w), ...on('lamp', t(0x20c8ff, r * 0.7, 0.025, 6.283, 0, w * 0.53, 0, 1.5708), t(0x20c8ff, r * 0.7, 0.025, 6.283, 0, -w * 0.53, 0, 1.5708))],
  square: (r, w) => [...on('plank', b(W, r * 1.72, w, r * 1.72)), ...on('rust', b(W, r * 1.76, w * 1.04, r * 0.16), b(W, r * 0.16, w * 1.04, r * 1.76), c(W, r * 0.2, r * 0.2, w * 1.12))],
};

const topperScan = (c0: Cosmetics): string[] => { const p = TOPPERS[c0.topper]?.put; return p ? [p[0]] : []; };
/** Scans a vehicle needs before it can be drawn. */
export const vehicleScans = (id: string, c0?: Cosmetics): string[] => { const m = MODELS[id]; return [...new Set([...(m.puts ?? []).map((p) => p[0]), ...(m.extra ?? []).flatMap((e) => (e.put ? [e.put[0]] : [])), ...(m.road ? [] : ['pipes', 'ufo']), ...(c0 ? topperScan(c0) : [])])]; };
export const putMesh = ([id, h, x, y, z, ry = 0, rx = 0]: Put, tint?: number): THREE.Group => { const g = scanMesh(id, h, pbr, tint); g.position.set(x, y, z); g.rotation.set(rx, ry, 0, 'YXZ'); return g; };
const own = (geo: THREE.BufferGeometry): THREE.Mesh => { const m = meshFrom([b(0, 0.01, 0.01, 0.01)]); m.geometry.dispose(); m.geometry = geo; return m; };
/** Photographed tyre on a photographed rim. Axle along x. */
export const tyreMesh = (r: number, w: number): THREE.Group => { const g = new THREE.Group(); for (const [id, k, d] of [['pipes', 1, 0.275], ['ufo', 0.66, 0.371]] as const) for (const p of scan(id)) { const m = new THREE.Mesh(p.geo, pbr ? p.mat : p.low); m.castShadow = m.receiveShadow = true; m.userData.shared = true; m.scale.set(r * 2 * k, r * 2 * k, (w * (k < 1 ? 0.92 : 1)) / d); m.rotation.y = Math.PI / 2; m.position.y = -r * k; g.add(m); } return g; };
export const trackParts = (x: number, len: number, r: number, w: number, steel = 0x2c2e31): Part[] => { const o: Part[] = [], n = Math.round((len * 2 + 3 * r) / 0.24), L = len - r * 2; for (const q of [-x, x]) for (let i = 0; i < n; i++) { let d = (i / n) * (L * 2 + Math.PI * 2 * r), y: number, z: number, a: number; if (d < L) { y = r * 2; z = -L / 2 + d; a = 0; } else if ((d -= L) < Math.PI * r) { const f = d / r; y = r + Math.cos(f) * r; z = L / 2 + Math.sin(f) * r; a = f; } else if ((d -= Math.PI * r) < L) { y = 0; z = L / 2 - d; a = 0; } else { const f = (d - L) / r; y = r - Math.cos(f) * r; z = -L / 2 - Math.sin(f) * r; a = f; } o.push(b(steel, w, 0.07, 0.2, q, y, z, a)); } return [...on('rust', ...o), ...on('rubber', ...[-x, x].flatMap((q) => [b(K, w * 0.8, r * 1.72, L, q, r, 0)])), ...on('greenmetal', ...[-x, x].flatMap((q) => [-0.5, -0.17, 0.17, 0.5].map((f) => c(0x6a6e64, r * 0.62, r * 0.62, w * 0.94, q, r * 0.94, f * L * 1.05, 0, 0, 1.5708, 20)))), ...on('greenmetal', ...[-x, x].flatMap((q) => [-1, 1].map((k) => c(0x6a6e64, r * 0.8, r * 0.8, w * 0.9, q, r, (k * L) / 2, 0, 0, 1.5708, 22))))]; };
export const goldMat = (): THREE.Material => (gold ??= new THREE.MeshStandardMaterial({ color: 0xf0b848, metalness: 1, roughness: 0.22 })); let gold: THREE.Material | null = null;

export class VehicleView {
  readonly root = new THREE.Group();
  readonly body = new THREE.Group();
  private wheels: { m: THREE.Object3D; r: number; steer: boolean }[] = [];
  private extras: { a: Anim; m: THREE.Object3D; y: number }[] = [];
  private spin = 0; private t = 0; private lean = 0; private pitch = 0; private punch = 0;
  readonly height: number;

  constructor(readonly id: string, cos: Cosmetics, paint: number | null) {
    const m = MODELS[id], def = vehicleById(id);
    const main = new THREE.Color(paint ?? def.paint), dark = main.clone().multiplyScalar(0.45), tint = (x: number): number => (x === PA ? main.getHex() : x === PB ? dark.getHex() : x);
    if (m.car) {
      const [k, sc, y] = m.car, im = new THREE.InstancedMesh(carGeo(k), carMat(k), 1); im.setMatrixAt(0, new THREE.Matrix4()); im.setColorAt(0, main); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.userData.shared = true; const g = new THREE.Group(); g.add(im, own(geoFrom(carExtras(k, false), false))); g.scale.setScalar(sc); g.position.y = y; this.body.add(g);
    }
    if (m.body?.length) this.body.add(meshFrom(m.body, tint));
    for (const p of m.puts ?? []) this.body.add(putMesh(p, paint !== null && p === m.puts![0] ? new THREE.Color(paint).lerp(new THREE.Color(W), 0.35).getHex() : undefined));
    if (m.glass) for (const p of m.glass) { const q = new THREE.Mesh(geoFrom([p], false), glassMat); q.renderOrder = 2; this.body.add(q); }
    for (const e of m.extra ?? []) { const x = new THREE.Group(); if (e.parts) x.add(meshFrom(e.parts, tint)); if (e.put) x.add(putMesh(e.put)); x.position.set(...e.p); this.body.add(x); this.extras.push({ a: e.a, m: x, y: e.p[1] }); }
    const wheel = (x: number, y: number, z: number, r: number, w: number, steer: boolean): void => {
      let mesh: THREE.Object3D; if (cos.wheels === 'stock' && !m.road) mesh = tyreMesh(r, w); else { mesh = own(geoFrom((WHEEL_STYLES[cos.wheels] ?? WHEEL_STYLES.stock)(r, w), false)); mesh.rotation.z = Math.PI / 2; }
      const piv = new THREE.Group(); piv.position.set(x, y, z); piv.rotation.order = 'YXZ'; piv.add(mesh); this.root.add(piv); this.wheels.push({ m: piv, r, steer });
    };
    for (const [x, y, z, r, w, st] of m.wheels) wheel(x, y, z, r, w, !!st);
    if (m.tracks) this.root.add(meshFrom(trackParts(...m.tracks)));
    const top = TOPPERS[cos.topper]; if (top) { const x = new THREE.Group(); if (top.parts) x.add(meshFrom(top.parts)); if (top.put && scan(top.put[0]).length) { const q = putMesh(top.put); if (cos.topper === 'goldgnome') q.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).material = goldMat(); }); x.add(q); } x.position.set(0, m.top[0], m.top[1]); this.body.add(x); if (cos.topper === 'propeller') this.extras.push({ a: 'key', m: x, y: m.top[0] }); }
    if (SPOILERS[cos.spoiler]) { const x = meshFrom(SPOILERS[cos.spoiler], tint); x.position.set(0, m.tail[0], m.tail[1]); this.body.add(x); }
    if (STICKERS[cos.sticker]) { const x = meshFrom(STICKERS[cos.sticker]); x.position.set(0, m.face[0], m.face[1]); this.body.add(x); }
    this.root.add(this.body);
    this.height = m.top[0] + 0.4;
  }

  bump(v = 1): void { this.punch = Math.min(1.4, this.punch + v); }

  update(dt: number, o: { speed: number; steer: number; drift: number; air: boolean; ability: boolean; turbo: boolean; max?: number }): void {
    this.t += dt; const t = this.t;
    this.spin += (o.speed * dt) / 0.55;
    this.punch = Math.max(0, this.punch - dt * 4.5);
    const k = 1 - Math.exp(-9 * dt), run = Math.min(1, Math.abs(o.speed) / (o.max ?? 25));
    // weight on springs, not rubber
    this.lean += (-o.steer * 0.1 * run - o.drift * 0.01 - this.lean) * k; this.pitch += ((o.turbo ? -0.06 : 0) + (o.air ? -0.12 : 0) - this.pitch) * k;
    this.body.rotation.z = this.lean + Math.sin(this.punch * 11) * this.punch * 0.03; this.body.rotation.x = this.pitch + Math.sin(this.punch * 13) * this.punch * 0.05;
    this.body.position.y = (Math.sin(t * 17) + Math.sin(t * 29.3) * 0.6) * 0.016 * run - Math.sin(this.punch * 9) * this.punch * 0.05;
    for (const w of this.wheels) { w.m.rotation.x = this.spin * (0.55 / w.r) * 0.6; w.m.rotation.y = w.steer ? -o.steer * -0.45 : 0; }
    for (const { a, m, y } of this.extras) switch (a) {
      case 'key': m.rotation.y += dt * (3 + Math.abs(o.speed) * 0.7); break;
      case 'fish': m.position.set(Math.sin(t * 1.3) * 0.45, y + Math.sin(t * 2.1) * 0.25, Math.cos(t * 0.9) * 0.7); m.rotation.y = Math.sin(t * 0.9) * 1.4; break;
      case 'legL': case 'legR': { const f = this.spin * 0.42 + (a === 'legL' ? 0 : Math.PI); m.rotation.x = Math.sin(f) * 0.7 * run; m.position.y = y + Math.max(0, Math.cos(f)) * 0.3 * run; break; }
      case 'armL': case 'armR': m.rotation.x = o.ability ? t * 14 : -Math.sin(this.spin * 0.42 + (a === 'armL' ? 0 : Math.PI)) * 0.8 * run; m.rotation.z = (a === 'armL' ? -1 : 1) * (0.12 + this.punch * 0.4); break;
      case 'drum': m.rotation.z += dt * (o.ability ? 26 : 2 + Math.abs(o.speed) * 0.25); break;
      case 'roll': m.rotation.x += (o.speed * dt) / 2.2; break;
      case 'spin': m.rotation.y += dt * 0.7; m.rotation.z = Math.sin(t * 0.6) * 0.15; break;
      case 'blade': m.position.y = y + this.punch * 0.25; break;
      default: break;
    }
  }
  dispose(): void { this.root.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; if (!m.userData.shared) m.geometry.dispose(); if ((m as THREE.InstancedMesh).isInstancedMesh) (m as THREE.InstancedMesh).dispose(); }); this.root.removeFromParent(); }
}

