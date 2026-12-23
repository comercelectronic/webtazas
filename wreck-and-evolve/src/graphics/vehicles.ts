import * as THREE from 'three';
import { b, c, s, t, type Part } from '../config/objects';
import { vehicleById } from '../config/vehicles';
import { eyeGeo, geoFrom, meshFrom } from './geo';
import { glassMat, toon } from './materials';

export interface Cosmetics { paint: string; wheels: string; topper: string; spoiler: string; sticker: string; trail: string; fx: string }

const PA = -1, PB = -2; // body paint, darker body paint
const W = 0xffffff, K = 0x2a2140, Y = 0xffd21f, O = 0xff8a1f, R = 0xf23b4b, BL = 0x2f8dff, G = 0x4cc94a, PK = 0xff7ac0, BR = 0xa8683a, DB = 0x7a4526, GY = 0xb4bfd2, DG = 0x5b6680, CR = 0xfff0d0, SK = 0xffcfa0, GL = 0xbdf0ff;

type Wheel = [x: number, y: number, z: number, r: number, w: number, steer?: boolean];
type Anim = 'key' | 'flexL' | 'flexR' | 'bob' | 'toast' | 'fish' | 'legL' | 'legR' | 'drum' | 'steam' | 'roll' | 'zzz' | 'jaw' | 'armL' | 'armR' | 'jiggle' | 'spin' | 'blade';
interface Model { body: Part[]; wheels: Wheel[]; extra?: { a: Anim; p: [number, number, number]; parts: Part[] }[]; glass?: Part[]; eyes: [y: number, z: number, gap: number, r: number]; top: [number, number]; tail: [number, number]; face: [number, number]; tracks?: [x: number, len: number, r: number, w: number] }

const four = (x: number, z: number, r: number, w: number): Wheel[] => [[-x, r, z, r, w, true], [x, r, z, r, w, true], [-x, r, -z, r, w], [x, r, -z, r, w]];

const MODELS: Record<string, Model> = {
  // a toy racing car with a wind-up key
  racer: {
    body: [b(PA, 1.5, 0.55, 3, 0, 0.62), b(PB, 1.2, 0.3, 0.8, 0, 0.5, 1.6), s(GL, 0.55, 0.42, 0.7, 0, 1, -0.05), b(W, 0.4, 0.05, 3.02, 0, 0.9), c(W, 0.42, 0.42, 0.06, 0, 0.92, 0.95), b(K, 0.12, 0.05, 0.4, 0, 0.98, 0.95), b(PB, 1.7, 0.12, 0.45, 0, 1.25, -1.45), b(PB, 0.12, 0.5, 0.3, -0.6, 1, -1.4), b(PB, 0.12, 0.5, 0.3, 0.6, 1, -1.4)],
    wheels: four(0.92, 1, 0.45, 0.4), extra: [{ a: 'key', p: [0, 1.5, -0.75], parts: [c(GY, 0.07, 0.07, 0.6, 0, -0.2), t(Y, 0.26, 0.09, 6.28, -0.3, 0.25), t(Y, 0.26, 0.09, 6.28, 0.3, 0.25)] }],
    eyes: [0.95, 1.55, 0.36, 0.3], top: [1.4, 0.1], tail: [1.25, -1.5], face: [0.55, 2.02],
  },
  // a shopping trolley with a fire extinguisher taped to it
  kart: {
    body: [b(GY, 1.7, 0.1, 2.5, 0, 0.7), ...[-0.85, 0.85].flatMap((x) => [b(GY, 0.09, 0.09, 2.7, x, 1.75), b(GY, 0.09, 0.09, 2.6, x, 1.25), ...[-1.1, -0.55, 0, 0.55, 1.1].map((z) => b(GY, 0.07, 1.1, 0.07, x, 1.22, z))]), ...[-0.45, 0, 0.45].flatMap((x) => [b(GY, 0.07, 1.1, 0.07, x, 1.22, 1.3), b(GY, 0.07, 1.1, 0.07, x, 1.22, -1.2)]), b(GY, 1.75, 0.09, 0.09, 0, 1.75, 1.32), b(PA, 1.9, 0.18, 0.18, 0, 2.05, -1.5), b(GY, 0.1, 0.5, 0.5, -0.85, 1.85, -1.4, 0.5), b(GY, 0.1, 0.5, 0.5, 0.85, 1.85, -1.4, 0.5), b(PA, 1.1, 0.5, 0.06, 0, 1.3, 1.38), s(G, 0.5, 0.48, 0.5, -0.3, 1.2, 0.4), c(0xe0a050, 0.14, 0.14, 1.9, 0.35, 1.6, 0.2, 0.5, 0, 0.2), b(PK, 0.6, 0.8, 0.5, 0.35, 1.15, -0.6), s(O, 0.3, 0.3, 0.3, -0.35, 1.05, -0.5), c(R, 0.27, 0.27, 1.1, 0, 0.75, -1.65, 1.57), c(K, 0.12, 0.22, 0.4, 0, 0.75, -2.35, 1.57), b(DG, 1.5, 0.12, 2.3, 0, 0.45)],
    wheels: [[-0.75, 0.28, 1.05, 0.28, 0.22, true], [0.75, 0.28, 1.05, 0.28, 0.22, true], [-0.75, 0.28, -1, 0.28, 0.22], [0.75, 0.28, -1, 0.28, 0.22]],
    eyes: [1.95, 1.35, 0.36, 0.3], top: [1.9, 0.5], tail: [2.1, -1.5], face: [1.3, 1.46],
  },
  // a bathtub, mid-bath
  buggy: {
    body: [b(W, 1.9, 0.9, 3.2, 0, 1), b(W, 2.15, 0.2, 3.5, 0, 1.45), b(0x5fd4ff, 1.6, 0.12, 2.9, 0, 1.55), ...[[-0.5, 0.9], [0.4, 0.5], [-0.2, -0.2], [0.5, -0.7], [-0.6, -0.9], [0.1, 1.1]].map(([x, z], i) => s(W, 0.3 + (i % 3) * 0.08, 0.26, 0.3, x, 1.68, z)), c(Y, 0.07, 0.07, 1.6, 0, 2.2, -1.6), c(Y, 0.36, 0.1, 0.25, 0, 2.9, -1.25, 0.5), c(Y, 0.07, 0.07, 0.5, 0, 2.95, -1.45, 1.3), b(PA, 2, 0.28, 3.24, 0, 0.75), s(Y, 0.3, 0.24, 0.36, 0.35, 1.85, 0.1), s(Y, 0.19, 0.19, 0.19, 0.35, 2.12, 0.25), b(O, 0.16, 0.07, 0.16, 0.35, 2.08, 0.45)],
    wheels: four(1.12, 1.05, 0.55, 0.5), eyes: [1.75, 1.6, 0.42, 0.34], top: [3, -1.3], tail: [1.6, -1.8], face: [0.95, 1.72],
  },
  // a muscle car. it has muscles.
  muscle: {
    body: [b(PA, 2, 0.7, 3.8, 0, 0.8), b(PB, 1.7, 0.6, 1.5, 0, 1.35, -0.6), b(GL, 1.74, 0.35, 1.2, 0, 1.4, -0.6), b(PA, 1.6, 0.14, 1.3, 0, 1.7, -0.6), b(W, 0.28, 0.04, 1.8, -0.3, 1.17, 1), b(W, 0.28, 0.04, 1.8, 0.3, 1.17, 1), b(GY, 0.7, 0.5, 0.8, 0, 1.4, 0.95), c(K, 0.13, 0.13, 0.3, -0.2, 1.75, 0.95), c(K, 0.13, 0.13, 0.3, 0.2, 1.75, 0.95), b(K, 1.6, 0.3, 0.1, 0, 0.75, 1.92), b(GY, 2.05, 0.18, 0.2, 0, 0.5, 1.95), c(GY, 0.11, 0.11, 0.7, -0.6, 0.45, -2, 1.57), c(GY, 0.11, 0.11, 0.7, 0.6, 0.45, -2, 1.57)],
    wheels: [[-1.02, 0.48, 1.2, 0.48, 0.4, true], [1.02, 0.48, 1.2, 0.48, 0.4, true], [-1.08, 0.6, -1.2, 0.6, 0.55], [1.08, 0.6, -1.2, 0.6, 0.55]],
    extra: [{ a: 'flexL', p: [-1.1, 1.25, 0.1], parts: [s(SK, 0.62, 0.42, 0.42, -0.5, 0.1), s(SK, 0.42, 0.52, 0.42, -0.62, 0.36), s(SK, 0.32, 0.62, 0.32, -1.1, 0.75), s(SK, 0.36, 0.34, 0.36, -1.1, 1.4)] }, { a: 'flexR', p: [1.1, 1.25, 0.1], parts: [s(SK, 0.62, 0.42, 0.42, 0.5, 0.1), s(SK, 0.42, 0.52, 0.42, 0.62, 0.36), s(SK, 0.32, 0.62, 0.32, 1.1, 0.75), s(SK, 0.36, 0.34, 0.36, 1.1, 1.4)] }],
    eyes: [1.25, 1.75, 0.55, 0.3], top: [1.8, -0.6], tail: [1.25, -1.8], face: [0.95, 2],
  },
  // six-wheel-drive sofa
  sofa: {
    body: [b(PA, 3, 0.7, 2.4, 0, 1.05), b(PA, 3, 1.5, 0.6, 0, 1.9, -1.1), b(PB, 0.6, 1.1, 2.5, -1.45, 1.55), b(PB, 0.6, 1.1, 2.5, 1.45, 1.55), b(PK, 1.1, 0.4, 1.6, -0.58, 1.5, 0.2), b(PK, 1.1, 0.4, 1.6, 0.58, 1.5, 0.2), b(Y, 0.7, 0.7, 0.25, -0.7, 2, -0.6, -0.3, 0, 0.3), b(DB, 2.8, 0.25, 2.2, 0, 0.62), b(K, 0.3, 0.08, 0.6, 0.6, 1.74, 0.4, 0, 0.4), c(GY, 0.05, 0.05, 1.8, 1.45, 2.8, -1), c(Y, 0.3, 0.55, 0.55, 1.45, 3.8, -1)],
    wheels: [[-1.35, 0.45, 1, 0.45, 0.4, true], [1.35, 0.45, 1, 0.45, 0.4, true], [-1.5, 0.45, 0, 0.45, 0.4], [1.5, 0.45, 0, 0.45, 0.4], [-1.35, 0.45, -1, 0.45, 0.4], [1.35, 0.45, -1, 0.45, 0.4]],
    eyes: [2.55, -0.72, 0.55, 0.4], top: [2.7, -1.1], tail: [1.7, -1.5], face: [1.1, 1.25],
  },
  // a truck that is a monster
  monster: {
    body: [s(PA, 1.5, 1.25, 2, 0, 2.3), ...Array.from({ length: 16 }, (_, i) => c(PB, 0, 0.28, 0.6, Math.sin(i * 2.4) * 1.1, 3.1 + Math.cos(i * 1.7) * 0.3, -1.5 + i * 0.19, -0.4, 0, -Math.sin(i * 2.4) * 0.7)), c(CR, 0, 0.22, 0.9, -0.8, 3.7, 0.7, 0, 0, 0.4), c(CR, 0, 0.22, 0.9, 0.8, 3.7, 0.7, 0, 0, -0.4), s(K, 1.05, 0.6, 0.5, 0, 2, 1.65), b(DG, 1.4, 0.3, 3.4, 0, 1.15), b(DG, 2.8, 0.2, 0.2, 0, 1, 1.4), b(DG, 2.8, 0.2, 0.2, 0, 1, -1.4)],
    wheels: four(1.6, 1.4, 1, 0.8), extra: [{ a: 'jaw', p: [0, 1.75, 1.5], parts: [b(PA, 1.7, 0.4, 0.8, 0, -0.1, 0.2), ...[-0.6, -0.2, 0.2, 0.6].map((x) => c(W, 0, 0.16, 0.4, x, 0.28, 0.5)), b(R, 0.6, 0.12, 0.7, 0, 0.14, 0.25)] }],
    eyes: [3.05, 1.35, 0.55, 0.48], top: [3.5, -0.2], tail: [2.6, -1.9], face: [2.5, 2],
  },
  // a bull. it dozes.
  dozer: {
    body: [b(PA, 2.2, 0.7, 3, 0, 1.1, -0.2), s(BR, 1.05, 1, 1.5, 0, 2.2, -0.3), s(BR, 0.7, 0.65, 0.65, 0, 2.7, 1.1), s(SK, 0.52, 0.36, 0.4, 0, 2.45, 1.65), c(CR, 0.03, 0.17, 0.9, -0.85, 3.15, 1, 0, 0, 0.9), c(CR, 0.03, 0.17, 0.9, 0.85, 3.15, 1, 0, 0, -0.9), t(Y, 0.17, 0.05, 6.28, 0, 2.2, 2), c(BL, 0.06, 0.6, 1.2, 0.1, 3.55, 0.85, -0.3, 0, -0.35), t(W, 0.5, 0.13, 6.28, 0, 3.1, 1, 1.4), s(W, 0.18, 0.18, 0.18, 0.4, 4.05, 0.65), c(BR, 0.06, 0.06, 1, 0, 2.4, -1.9, -0.8)],
    wheels: [], tracks: [1.3, 3.2, 0.55, 0.7], extra: [{ a: 'blade', p: [0, 0.75, 2.2], parts: [b(PA, 3.8, 1.3, 0.35, 0, 0), b(GY, 3.9, 0.3, 0.5, 0, -0.55, 0.1), b(PB, 0.3, 0.3, 1.5, -1.1, 0, -0.8), b(PB, 0.3, 0.3, 1.5, 1.1, 0, -0.8)] }, { a: 'zzz', p: [0.9, 4, 1], parts: [b(W, 0.5, 0.12, 0.12, 0, 0.2), b(W, 0.5, 0.12, 0.12, 0, -0.2), b(W, 0.55, 0.12, 0.12, 0, 0, 0, 0, 0, 0.7)] }],
    eyes: [2.85, 1.55, 0.32, 0.22], top: [3.3, -0.4], tail: [1.6, -1.8], face: [2.3, 2.1],
  },
  // armoured toaster
  toaster: {
    body: [b(PA, 2.3, 2, 3.1, 0, 2), b(PB, 2.4, 0.3, 3.2, 0, 1), b(K, 0.35, 0.1, 2.4, -0.5, 3.02), b(K, 0.35, 0.1, 2.4, 0.5, 3.02), b(R, 0.35, 0.3, 0.5, 0, 2.2, 1.7), b(K, 0.12, 1.1, 0.1, 0, 2, 1.57), c(R, 0.22, 0.22, 0.2, -0.7, 1.5, 1.6, 1.57), c(GY, 0.2, 0.2, 0.2, 0.7, 1.5, 1.6, 1.57), ...[-1.18, 1.18].flatMap((x) => [b(PB, 0.12, 1.2, 0.3, x, 2, 0.9), b(PB, 0.12, 1.2, 0.3, x, 2, -0.9)]), c(K, 0.06, 0.06, 1.8, 0.6, 1.4, -2.2, 1.2), b(K, 0.3, 0.2, 0.4, 0.6, 1.1, -3.1)],
    wheels: [], tracks: [1.35, 3.3, 0.55, 0.65], extra: [{ a: 'toast', p: [0, 3, 0], parts: [b(0xe0a050, 0.26, 1.4, 1.7, -0.5, 0.2), b(0xe0a050, 0.26, 1.4, 1.7, 0.5, 0.2), b(0xb87830, 0.28, 0.16, 1.72, -0.5, 0.86), b(0xb87830, 0.28, 0.16, 1.72, 0.5, 0.86)] }],
    eyes: [2.55, 1.6, 0.6, 0.36], top: [4, 0], tail: [2.6, -1.7], face: [1.9, 1.75],
  },
  // a tank. for fish.
  tank: {
    body: [b(PA, 2.6, 0.5, 3.4, 0, 1.15), b(CR, 2.3, 0.3, 3, 0, 1.5), b(PA, 2.6, 0.22, 3.4, 0, 3.5), s(R, 0.25, 0.5, 0.25, -0.7, 1.85, -0.9), s(PK, 0.3, 0.35, 0.3, 0.7, 1.8, 0.9), c(G, 0.05, 0.12, 1.3, -0.8, 2.2, 0.8), c(G, 0.05, 0.12, 1, 0.8, 2, -0.8), b(DG, 0.6, 0.6, 0.6, 0.3, 1.9, -1), c(DG, 0.17, 0.22, 2.1, 0, 3.9, 1.7, 1.45), s(DG, 0.6, 0.4, 0.7, 0, 3.75, 0.4), ...[[-1.2, -1.6], [1.2, -1.6], [-1.2, 1.6], [1.2, 1.6]].map(([x, z]) => b(PB, 0.16, 2.1, 0.16, x, 2.45, z))],
    glass: [b(0x8fe8ff, 2.35, 1.85, 3.15, 0, 2.5)],
    wheels: [], tracks: [1.45, 3.6, 0.6, 0.7], extra: [{ a: 'fish', p: [0, 2.5, 0], parts: [s(O, 0.32, 0.36, 0.6, 0, 0, 0), c(O, 0.02, 0.35, 0.5, 0, 0, -0.75, 1.57), b(W, 0.68, 0.6, 0.12, 0, 0, 0.1), s(K, 0.08, 0.1, 0.1, -0.26, 0.1, 0.36), s(K, 0.08, 0.1, 0.1, 0.26, 0.1, 0.36)] }],
    eyes: [4.15, 0.95, 0.34, 0.3], top: [4.1, -0.3], tail: [3.6, -1.7], face: [1.2, 1.9],
  },
  // rubber duck from the future
  duck: {
    body: [s(PA, 1.6, 1.15, 2, 0, 1.75), c(PA, 0.05, 0.6, 1.2, 0, 2.4, -1.9, -0.9), s(PA, 1.05, 1.05, 1.05, 0, 3.35, 0.9), b(O, 1, 0.24, 0.9, 0, 3.15, 1.95), b(0xe06a10, 0.9, 0.14, 0.7, 0, 2.98, 1.85), b(0x18f0ff, 1.7, 0.42, 0.7, 0, 3.6, 1.45), b(K, 1.8, 0.56, 0.6, 0, 3.6, 1.35), s(PB, 0.4, 0.7, 1.1, -1.45, 1.9, -0.2), s(PB, 0.4, 0.7, 1.1, 1.45, 1.9, -0.2), t(0xff3df0, 1.5, 0.13, 6.28, 0, 0.75, 0, 1.57), t(0x18f0ff, 1.05, 0.12, 6.28, 0, 0.5, 0, 1.57), c(GY, 0.05, 0.05, 0.8, 0.5, 4.6, 0.7), s(0xff3df0, 0.16, 0.16, 0.16, 0.5, 5, 0.7)],
    wheels: [], eyes: [3.62, 1.72, 0.42, 0.24], top: [4.3, 0.8], tail: [2.6, -1.6], face: [2.3, 1.95],
  },
  // washing machine with legs and ambition
  titan: {
    body: [b(PA, 2.8, 2.9, 2.3, 0, 3.4), b(PB, 2.9, 0.5, 2.4, 0, 4.7), c(GY, 1.05, 1.05, 0.25, 0, 3.2, 1.2, 1.57, 0, 0, 18), c(R, 0.18, 0.18, 0.15, 0.9, 4.7, 1.25, 1.57), c(BL, 0.18, 0.18, 0.15, 0.45, 4.7, 1.25, 1.57), b(0x18f0ff, 0.9, 0.28, 0.1, -0.7, 4.7, 1.22), b(DG, 1.6, 0.5, 1.4, 0, 1.75)],
    wheels: [], extra: [{ a: 'drum', p: [0, 3.2, 1.3], parts: [c(0x5fd4ff, 0.85, 0.85, 0.16, 0, 0, 0, 1.57, 0, 0, 18), s(R, 0.3, 0.3, 0.1, 0.35, 0.2, 0.08), s(Y, 0.26, 0.26, 0.1, -0.3, 0.3, 0.08), s(W, 0.3, 0.2, 0.1, 0, -0.4, 0.08)] }, { a: 'legL', p: [-0.8, 1.8, 0], parts: [b(GY, 0.6, 1.2, 0.7, 0, -0.5), b(R, 0.95, 0.55, 1.6, 0, -1.5, 0.25)] }, { a: 'legR', p: [0.8, 1.8, 0], parts: [b(GY, 0.6, 1.2, 0.7, 0, -0.5), b(R, 0.95, 0.55, 1.6, 0, -1.5, 0.25)] }, { a: 'armL', p: [-1.75, 4.1, 0], parts: [s(DG, 0.45, 0.45, 0.45), b(GY, 0.55, 1.5, 0.6, -0.1, -0.9), b(R, 0.9, 0.8, 0.9, -0.1, -1.9, 0.1)] }, { a: 'armR', p: [1.75, 4.1, 0], parts: [s(DG, 0.45, 0.45, 0.45), b(GY, 0.55, 1.5, 0.6, 0.1, -0.9), b(R, 0.9, 0.8, 0.9, 0.1, -1.9, 0.1)] }],
    eyes: [5.3, 0.7, 0.55, 0.5], top: [5, -0.3], tail: [4.4, -1.3], face: [2.1, 1.25],
  },
  // coffee machine the size of a cathedral
  coffee: {
    body: [b(PA, 3, 3.4, 2.8, 0, 2.9, -0.3), b(PB, 3.3, 0.6, 3.2, 0, 4.8, -0.2), b(GY, 3, 0.4, 3.8, 0, 1.2, 0.2), b(K, 2.4, 1.5, 0.2, 0, 2.5, 1.15), c(GY, 0.35, 0.5, 0.5, 0, 3.5, 1.5), c(DB, 0.09, 0.09, 1, 0, 2.8, 1.6), c(W, 0.6, 0.45, 0.9, 0, 1.85, 1.6), c(DB, 0.5, 0.5, 0.06, 0, 2.3, 1.6), t(W, 0.28, 0.09, 6.28, 0.7, 1.9, 1.6), c(Y, 0.12, 0.12, 2.6, -1.7, 3.6, 0.6), c(Y, 0.12, 0.12, 2.6, 1.7, 3.6, 0.6), c(W, 0.5, 0.4, 0.7, -0.9, 5.45, -0.4), c(W, 0.5, 0.4, 0.7, 0.9, 5.45, -0.4), s(BR, 0.4, 0.25, 0.4, 0, 5.2, 0.4), c(GY, 0.3, 0.3, 0.1, 0, 4.2, 1.2, 1.57)],
    wheels: [], tracks: [1.75, 4.2, 0.7, 0.8], extra: [{ a: 'steam', p: [0, 6.4, -0.4], parts: [s(W, 0.4, 0.4, 0.4, -0.9, 0), s(W, 0.3, 0.3, 0.3, 0.9, 0.3), s(W, 0.25, 0.25, 0.25, -0.8, 0.8), s(W, 0.35, 0.35, 0.35, 0.8, 0.9)] }],
    eyes: [4.85, 1.45, 0.6, 0.46], top: [5.2, -0.4], tail: [4.6, -1.9], face: [3, 1.35],
  },
  // a planet. it breaks worlds. it is rather embarrassed about it.
  planet: {
    body: [t(PK, 3, 0.16, 6.28, 0, 2.3, 0, 1.35), t(Y, 3.4, 0.1, 6.28, 0, 2.3, 0, 1.35)],
    wheels: [], extra: [{ a: 'roll', p: [0, 2.3, 0], parts: [s(PA, 2.1, 2.1, 2.1), ...[[0.9, 1.4, 1.1, 0.95], [-1.3, 0.3, 1.3, 1], [0.2, -1.6, 1.1, 0.9], [1.7, -0.4, -0.8, 0.95], [-0.8, 1.4, -1.1, 0.85], [-1.5, -0.9, -0.9, 0.8], [0.3, 0.5, -1.95, 0.8]].map(([x, y, z, r]) => s(G, r, r * 0.9, r, x * 0.82, y * 0.82, z * 0.82)), s(W, 0.9, 0.5, 0.9, 0, 1.85, 0), s(W, 0.9, 0.5, 0.9, 0, -1.85, 0)] }, { a: 'spin', p: [0, 2.3, 0], parts: [s(GY, 0.5, 0.5, 0.5, 3.9, 0.6, 0), s(DG, 0.15, 0.15, 0.15, 4.2, 0.9, 0.2)] }],
    eyes: [3.2, 1.75, 0.65, 0.6], top: [4.4, 0], tail: [2.4, -2.2], face: [2, 2.15],
  },
};

const TOPPERS: Record<string, Part[]> = {
  cone: [c(O, 0.08, 0.5, 1.3, 0, 0.65), c(W, 0.24, 0.35, 0.3, 0, 0.65), b(O, 1.2, 0.12, 1.2, 0, 0.05)],
  egg: [s(W, 0.9, 0.12, 0.8, 0, 0.1), s(Y, 0.35, 0.3, 0.35, 0.1, 0.2)],
  propeller: [s(R, 0.6, 0.42, 0.6, 0, 0.1), s(BL, 0.45, 0.46, 0.62, 0.02, 0.1), c(GY, 0.05, 0.05, 0.4, 0, 0.6), b(Y, 1.6, 0.06, 0.25, 0, 0.8), b(Y, 0.25, 0.06, 1.6, 0, 0.8)],
  crown: [c(Y, 0.6, 0.55, 0.4, 0, 0.25), ...[0, 1.26, 2.51, 3.77, 5.03].map((a) => c(Y, 0, 0.18, 0.5, Math.sin(a) * 0.5, 0.65, Math.cos(a) * 0.5)), s(R, 0.12, 0.12, 0.12, 0, 0.3, 0.6)],
  duck: [s(Y, 0.55, 0.42, 0.65, 0, 0.4), s(Y, 0.36, 0.36, 0.36, 0, 0.9, 0.25), b(O, 0.3, 0.1, 0.3, 0, 0.85, 0.65)],
  gnome: [c(R, 0.02, 0.6, 1.5, 0, 0.7, 0, -0.15), t(W, 0.5, 0.16, 6.28, 0, 0.1, 0, 1.57)],
  goldgnome: [c(Y, 0.4, 0.5, 0.6, 0, 0.3), s(0xffe98a, 0.36, 0.34, 0.36, 0, 0.8), c(Y, 0, 0.42, 0.9, 0, 1.35)],
};
const SPOILERS: Record<string, Part[]> = {
  sport: [b(PB, 2.2, 0.12, 0.6, 0, 0.6), b(PB, 0.12, 0.6, 0.4, -0.8, 0.3), b(PB, 0.12, 0.6, 0.4, 0.8, 0.3)],
  ironing: [b(BL, 1, 0.12, 2.6, 0, 0.7, 0, 0, 1.57), c(GY, 0.05, 0.05, 1, -0.4, 0.25, 0, 0, 0, 0.6), c(GY, 0.05, 0.05, 1, 0.4, 0.25, 0, 0, 0, -0.6)],
  wings: [b(W, 1.5, 0.12, 0.7, -1.1, 0.6, 0, 0, 0.2, -0.4), b(W, 1.5, 0.12, 0.7, 1.1, 0.6, 0, 0, -0.2, 0.4), b(CR, 0.9, 0.1, 0.5, -1.7, 0.95, -0.1, 0, 0.2, -0.6), b(CR, 0.9, 0.1, 0.5, 1.7, 0.95, -0.1, 0, -0.2, 0.6)],
};
const STICKERS: Record<string, Part[]> = {
  moustache: [s(K, 0.4, 0.17, 0.1, -0.33, 0, 0, 0, 0, 0.25), s(K, 0.4, 0.17, 0.1, 0.33, 0, 0, 0, 0, -0.25), c(K, 0.02, 0.1, 0.35, -0.72, 0.14, 0, 0, 0, 0.7), c(K, 0.02, 0.1, 0.35, 0.72, 0.14, 0, 0, 0, -0.7)],
  lips: [s(R, 0.36, 0.13, 0.12, 0, -0.09), s(R, 0.21, 0.13, 0.12, -0.15, 0.08), s(R, 0.21, 0.13, 0.12, 0.15, 0.08)],
  bolt: [b(Y, 0.28, 0.55, 0.1, 0.1, 0.25, 0, 0, 0, -0.4), b(Y, 0.28, 0.55, 0.1, -0.1, -0.2, 0, 0, 0, -0.4)],
};
const WHEEL_STYLES: Record<string, (r: number, w: number) => Part[]> = {
  stock: (r, w) => [c(K, r, r, w, 0, 0, 0, 0, 0, 1.5708, 12), c(GY, r * 0.52, r * 0.52, w * 1.08, 0, 0, 0, 0, 0, 1.5708, 6), b(DG, w * 1.12, r * 0.9, r * 0.16)],
  donut: (r, w) => [t(PK, r * 0.68, r * 0.32, 6.28, 0, 0, 0, 0, 1.5708), t(0xe0a050, r * 0.66, r * 0.33, 6.28, w * 0.12, 0, 0, 0, 1.5708), b(W, w, r * 0.08, r * 0.2, -0.05, r * 0.7), b(BL, w, r * 0.08, r * 0.2, -0.05, -r * 0.7), b(Y, w, r * 0.2, r * 0.08, -0.05, 0, r * 0.7)],
  pizza: (r, w) => [c(0xe0a050, r, r, w, 0, 0, 0, 0, 0, 1.5708, 14), c(Y, r * 0.86, r * 0.86, w * 1.06, 0, 0, 0, 0, 0, 1.5708, 14), ...[0, 1.26, 2.5, 3.77, 5].map((a) => c(R, r * 0.17, r * 0.17, w * 1.14, 0, Math.sin(a) * r * 0.52, Math.cos(a) * r * 0.52, 0, 0, 1.5708))],
  neon: (r, w) => [c(0x1a0c4a, r, r, w, 0, 0, 0, 0, 0, 1.5708, 12), t(0x18f0ff, r * 0.84, r * 0.1, 6.28, w * 0.45, 0, 0, 0, 1.5708), t(0x18f0ff, r * 0.84, r * 0.1, 6.28, -w * 0.45, 0, 0, 0, 1.5708), b(0xff3df0, w * 1.1, r * 1.3, r * 0.16)],
  square: (r, w) => [b(K, w, r * 1.75, r * 1.75), b(Y, w * 1.08, r * 0.8, r * 0.8)],
};

let eyeHappy: THREE.BufferGeometry | null = null;

export class VehicleView {
  readonly root = new THREE.Group();
  readonly body = new THREE.Group();
  private wheels: { m: THREE.Object3D; r: number; steer: boolean }[] = [];
  private extras: { a: Anim; m: THREE.Object3D; y: number }[] = [];
  private eyes: THREE.Mesh[] = [];
  private spin = 0; private t = 0; private lean = 0; private pitch = 0; private punch = 0; private stretch = 1;
  readonly height: number;

  constructor(readonly id: string, cos: Cosmetics, paint: number | null) {
    const m = MODELS[id], def = vehicleById(id);
    const main = new THREE.Color(paint ?? def.paint), dark = main.clone().multiplyScalar(0.62);
    const tint = (x: number): number => (x === PA ? main.getHex() : x === PB ? dark.getHex() : x);
    this.body.add(meshFrom(m.body, tint));
    if (m.glass) this.body.add(new THREE.Mesh(geoFrom(m.glass, false), glassMat));
    for (const e of m.extra ?? []) { const x = meshFrom(e.parts, tint); x.position.set(...e.p); this.body.add(x); this.extras.push({ a: e.a, m: x, y: e.p[1] }); }
    const style = WHEEL_STYLES[cos.wheels] ?? WHEEL_STYLES.stock, cache = new Map<string, THREE.BufferGeometry>();
    const wheel = (x: number, y: number, z: number, r: number, w: number, steer: boolean): void => {
      const k = r + '/' + w; let g = cache.get(k); if (!g) { g = geoFrom(style(r, w), false); cache.set(k, g); }
      const mesh = new THREE.Mesh(g, toon); mesh.castShadow = mesh.receiveShadow = true;
      const piv = new THREE.Group(); piv.position.set(x, y, z); piv.rotation.order = 'YXZ'; piv.add(mesh); this.root.add(piv);
      this.wheels.push({ m: piv, r, steer });
    };
    for (const [x, y, z, r, w, st] of m.wheels) wheel(x, y, z, r, w, !!st);
    if (m.tracks) {
      const [x, len, r, w] = m.tracks;
      const tr: Part[] = [];
      for (const q of [-x, x]) { tr.push(b(K, w, r * 1.9, len - r, q, r, 0), c(K, r * 0.95, r * 0.95, w, q, r, (len - r) / 2, 0, 0, 1.5708, 12), c(K, r * 0.95, r * 0.95, w, q, r, -(len - r) / 2, 0, 0, 1.5708, 12)); for (let i = 0; i < 7; i++) tr.push(b(DG, w * 1.06, 0.12, 0.2, q, r * 1.98, -len / 2 + 0.3 + (i * (len - 0.6)) / 6)); }
      this.root.add(meshFrom(tr));
      for (const q of [-x, x]) for (const f of [-0.34, 0, 0.34]) wheel(q + Math.sign(q) * 0.06, r, f * len, r * 0.62, w, false);
    }
    if (TOPPERS[cos.topper]) { const x = meshFrom(TOPPERS[cos.topper], undefined); x.position.set(0, m.top[0], m.top[1]); this.body.add(x); if (cos.topper === 'propeller') this.extras.push({ a: 'key', m: x, y: m.top[0] }); }
    if (SPOILERS[cos.spoiler]) { const x = meshFrom(SPOILERS[cos.spoiler], tint); x.position.set(0, m.tail[0], m.tail[1]); this.body.add(x); }
    if (STICKERS[cos.sticker]) { const x = meshFrom(STICKERS[cos.sticker]); x.position.set(0, m.face[0], m.face[1]); this.body.add(x); }
    eyeHappy ??= eyeGeo('happy');
    for (const sx of [-1, 1]) {
      const e = new THREE.Mesh(eyeHappy, toon); e.castShadow = true; e.position.set(sx * m.eyes[2], m.eyes[0], m.eyes[1]); e.scale.setScalar(m.eyes[3]); this.body.add(e); this.eyes.push(e);
    }
    this.root.add(this.body);
    this.height = m.top[0] + 0.6;
  }

  bump(v = 1): void { this.punch = Math.min(1.4, this.punch + v); }

  update(dt: number, o: { speed: number; steer: number; drift: number; air: boolean; ability: boolean; turbo: boolean; dizzy?: number; max?: number }): void {
    this.t += dt; const t = this.t;
    this.spin += (o.speed * dt) / 0.55;
    this.punch = Math.max(0, this.punch - dt * 4.5);
    const k = 1 - Math.exp(-9 * dt), run = Math.min(1, Math.abs(o.speed) / (o.max ?? 25));
    this.lean += (-o.steer * 0.13 * run - o.drift * 0.012 - this.lean) * k;
    this.pitch += ((o.turbo ? -0.1 : 0) + (o.air ? -0.14 : 0) - this.pitch) * k;
    this.stretch += ((o.turbo ? 1.1 : 1) - this.stretch) * k;
    this.body.rotation.z = this.lean; this.body.rotation.x = this.pitch;
    this.body.position.y = Math.abs(Math.sin(t * 13)) * 0.07 * run + Math.sin(t * 24) * 0.012;
    const sq = 1 + Math.sin(this.punch * 9) * this.punch * 0.13;
    this.body.scale.set(sq, 2 - sq, this.stretch * (2 - sq));
    for (const w of this.wheels) { w.m.rotation.x = this.spin * (0.55 / w.r) * 0.6; w.m.rotation.y = w.steer ? -o.steer * -0.45 : 0; }
    this.eyes.forEach((e, i) => { e.rotation.y = o.steer * 0.6 + (o.dizzy ? Math.sin(t * 9 + i * 2) : 0); e.rotation.x = Math.sin(t * 17 + i * 2.1) * 0.1 * run + (o.air ? -0.5 : 0); });
    for (const { a, m, y } of this.extras) switch (a) {
      case 'key': m.rotation.y += dt * (3 + Math.abs(o.speed) * 0.7); break;
      case 'flexL': case 'flexR': { const q = o.ability ? Math.sin(t * 18) * 0.5 : Math.sin(t * 5) * 0.14; m.rotation.z = a === 'flexL' ? q : -q; m.scale.setScalar(1 + (o.ability ? 0.3 : 0) + this.punch * 0.25); break; }
      case 'toast': m.position.y = y + (o.ability || this.punch > 0.3 ? Math.abs(Math.sin(t * 9)) * 1.1 : Math.sin(t * 2) * 0.08); break;
      case 'fish': m.position.set(Math.sin(t * 1.3) * 0.5, y + Math.sin(t * 2.1) * 0.3, Math.cos(t * 0.9) * 0.8 - o.speed * 0.01); m.rotation.y = Math.sin(t * 0.9) * 1.4; break;
      case 'legL': case 'legR': { const q = Math.sin(this.spin * 0.42 + (a === 'legL' ? 0 : Math.PI)); m.rotation.x = q * 0.75 * run; m.position.y = y + Math.max(0, Math.cos(this.spin * 0.42 + (a === 'legL' ? 0 : Math.PI))) * 0.35 * run; break; }
      case 'armL': case 'armR': m.rotation.x = o.ability ? t * 14 : -Math.sin(this.spin * 0.42 + (a === 'armL' ? 0 : Math.PI)) * 0.8 * run; m.rotation.z = (a === 'armL' ? -1 : 1) * (0.12 + this.punch * 0.4); break;
      case 'drum': m.rotation.z += dt * (o.ability ? 26 : 2 + Math.abs(o.speed) * 0.25); break;
      case 'steam': m.position.y = y + ((t * 0.9) % 1) * 0.8; m.scale.setScalar(1.2 - ((t * 0.9) % 1)); break;
      case 'roll': m.rotation.x += (o.speed * dt) / 2.6; m.rotation.y += dt * 0.2; break;
      case 'spin': m.rotation.y += dt * 1.6; break;
      case 'zzz': { const q = (t * 0.7) % 1; m.position.set(0.7 + q * 0.7, y + q * 1.3, 0.8); m.scale.setScalar(Math.sin(q * Math.PI)); m.rotation.z = Math.sin(t * 3) * 0.3; break; }
      case 'jaw': m.rotation.x = 0.12 + Math.abs(Math.sin(t * (o.ability ? 14 : 4))) * (o.ability ? 0.6 : 0.2) + this.punch * 0.4; break;
      case 'blade': m.position.y = y + this.punch * 0.35; break;
      default: break;
    }
  }
  dispose(): void { this.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.geometry !== eyeHappy) m.geometry.dispose(); }); this.root.removeFromParent(); }
}
