import { b, c, on, s, type Part } from '../config/objects';
import { trackParts, type Put } from './vehicles';

/** Everybody else on the payroll. Office furniture with orders. */
const W = 0xffffff, K = 0x121315, GOLD = 0xe0a840;
export interface Cast { puts: Put[]; parts?: Part[]; tyres?: [x: number, z: number, r: number, w: number][]; h: number; beacon: [y: number, z: number, k: number]; spin?: boolean }
const castors = (x: number, z: number, r: number): Part[] => [[-x, z], [x, z], [-x, -z], [x, -z]].flatMap(([a, d]) => [...on('rubber', c(K, r, r, r * 0.7, a, r, d, 0, 0, 1.5708, 18)), ...on('chrome', b(0x8a8e94, r * 1, r * 0.3, r * 1, a, r * 2.05, d), c(0xa0a4a8, r * 0.4, r * 0.4, r * 0.78, a, r, d, 0, 0, 1.5708, 12))]);
const four = (x: number, z: number, r: number, w: number): [number, number, number, number][] => [[-x, z, r, w], [x, z, r, w], [-x, -z, r, w], [x, -z, r, w]];

export const ENEMY_CAST: Record<string, Cast> = {
  chaser: { puts: [['x_toolbox', 1.5, 0, 0.42, 0]], parts: [...castors(0.75, 0.5, 0.2), ...on('plate', b(0x3a3d42, 1.9, 0.08, 1.3, 0, 0.42))], h: 2, beacon: [1.98, -0.2, 0.8] },
  collector: { puts: [['x_cart', 1.9, 0, 0, 0, 1.5708]], h: 2, beacon: [2.05, 0, 0.8] },
  rammer: { puts: [['x_desk', 1.35, 0, 0.36, 0]], parts: [...castors(1.3, 0.55, 0.18), ...on('rust', b(W, 3.4, 0.5, 0.16, 0, 0.62, 1.12), ...[-1.4, -0.7, 0, 0.7, 1.4].map((x) => c(W, 0.01, 0.13, 0.6, x, 0.62, 1.45, 1.5708)))], h: 1.9, beacon: [1.85, 0, 0.9] },
  defender: { puts: [['fridge', 1.9, 0, 0.38, -0.2]], parts: [...castors(0.75, 0.45, 0.18), ...on('plate', b(W, 2.6, 2.1, 0.12, 0, 1.4, 1.15)), ...on('paint', b(0xc89a18, 2.62, 0.16, 0.14, 0, 0.55, 1.15), b(0xc89a18, 2.62, 0.16, 0.14, 0, 2.25, 1.15)), ...on('flat', b(K, 1.2, 0.22, 0.14, 0, 1.85, 1.16))], h: 2.6, beacon: [2.3, -0.4, 0.8] },
  drone: { puts: [['x_fan', 0.95, 0, -0.1, 0]], h: 1.4, beacon: [-0.2, 0, 0.8], spin: true },
  guardian: { puts: [['mailbox', 4.2, 0, 0.7, 0]], parts: [...trackParts(1.15, 3, 0.45, 0.55), ...on('plate', b(0x3a3d42, 1.9, 0.3, 2.4, 0, 0.7)), ...on('rust', b(W, 2.6, 0.7, 0.2, 0, 0.9, 1.6), c(W, 0.2, 0.2, 1.8, -1.2, 2.8, 0.9, 1.5708), c(W, 0.2, 0.2, 1.8, 1.2, 2.8, 0.9, 1.5708))], h: 5, beacon: [5, 0, 1.3] },
};
/** Bosses are authored for a radius of 4 and scaled. */
export const BOSS_CAST: Record<string, Cast> = {
  vacuum: { puts: [['rv', 7, 0, 0.2, 0, 3.1416]], parts: [...on('chrome', c(0x9a9ea4, 0.5, 1.5, 2.4, 0, 2.6, 5.6, 1.2, 0, 0, 30)), ...on('flat', c(K, 1.38, 1.38, 0.1, 0, 2.2, 6.72, 1.2, 0, 0, 30))], h: 7.6, beacon: [7.2, -1, 2] },
  digger: { puts: [['b_drill', 11, 0, 1.4, 0]], parts: [...trackParts(3, 8, 1.1, 1.4), ...on('greenmetal', b(W, 5, 1.1, 6.4, 0, 1.5))], h: 12.6, beacon: [12.5, 0, 2] },
  shredder: { puts: [['b_welder', 9.5, 0, 0.2, 0, 3.1416]], parts: on('rust', b(W, 6, 1.4, 0.3, 0, 1, 3.2, -0.3), ...[-2.4, -1.2, 0, 1.2, 2.4].map((x) => c(W, 0.02, 0.32, 1.5, x, 1, 4, 1.5708))), tyres: four(2.6, 1.6, 1, 0.8), h: 10, beacon: [9.4, 0, 2] },
  fortress: { puts: [['b_chair', 10, 0, 0.8, 0]], parts: [...trackParts(3.4, 8.4, 1, 1.4), ...on('plate', b(0x6a6e74, 5.6, 0.8, 6.6, 0, 1.1)), ...on('chrome', ...[-1, 1].flatMap((k) => [c(0x4a4d52, 0.42, 0.5, 4.4, k * 3.4, 4.4, 2, 1.5, 0, 0, 24), c(0x4a4d52, 0.58, 0.58, 0.6, k * 3.4, 4.5, 4.1, 1.5, 0, 0, 24)]))], h: 11, beacon: [10.9, -0.8, 2] },
  hrbot: { puts: [['b_clock', 13, 0, 1.2, 0]], parts: [...on('darkwood', b(W, 5, 1, 4.4, 0, 1)), ...on('chrome', ...[-1, 1].flatMap((k) => [c(0xa0a4a8, 0.22, 0.22, 4, k * 2.8, 7, 0.8, 0.5, 0, k * 0.9), s(0xc0c4c8, 0.9, 0.9, 0.9, k * 4.3, 5.6, 1.8)]))], tyres: four(2.4, 1.7, 0.95, 0.7), h: 14.4, beacon: [14.2, 0, 2] },
  cactusking: { puts: [['bigcactus', 13, 0, 0.8, 0]], parts: [...on('plank', c(W, 2.6, 2.1, 2.6, 0, 2, 0, 0, 0, 0, 28)), ...on('rust', c(W, 2.66, 2.62, 0.24, 0, 2.9, 0, 0, 0, 0, 28), c(W, 2.3, 2.26, 0.24, 0, 1.3, 0, 0, 0, 0, 28)), ...on('chrome', c(GOLD, 1.5, 1.4, 0.8, 0, 13.6, 0, 0, 0, 0, 28), ...[0, 1.047, 2.094, 3.142, 4.189, 5.236].map((a) => c(GOLD, 0.02, 0.4, 1.1, Math.sin(a) * 1.36, 14.5, Math.cos(a) * 1.36)))], tyres: four(2.5, 1.9, 0.95, 0.8), h: 14, beacon: [3.4, 2.2, 2] },
  djball: { puts: [['hotdog', 3.6, 0, 1, 0]], parts: [...on('ice', s(0xf4f8ff, 3.1, 3.1, 3.1, 0, 7.2)), ...on('chrome', c(0x9a9ea4, 0.4, 0.7, 1.2, 0, 4.2, 0, 0, 0, 0, 20)), ...on('plate', b(0x3a3d42, 5.8, 0.4, 3, 0, 1))], tyres: four(2.6, 1.3, 0.95, 0.8), h: 10.4, beacon: [10.4, 0, 2] },
  penguin: { puts: [['skull', 9.4, 0, 1.1, -0.4]], parts: [...on('plank', b(W, 5.4, 0.3, 7.6, 0, 1)), ...on('chrome', ...[-2.3, 2.3].flatMap((x) => [b(0xa8acb0, 0.24, 0.24, 9, x, 0.14), c(0xa8acb0, 0.14, 0.14, 1.6, x, 0.8, 4.9, 0.7), ...[-2.5, 0, 2.5].map((z) => c(0xa8acb0, 0.14, 0.14, 0.9, x, 0.55, z))])), ...on('rust', b(W, 7, 1.8, 0.3, 0, 1.1, 5.2, -0.25))], h: 10.5, beacon: [10.5, -0.4, 2] },
  volcanolegs: { puts: [['b_stove', 8.6, 0, 1.6, 0]], parts: [...on('lamp', c(0xff5a14, 2.5, 2.5, 0.2, 0, 9.7, 0, 0, 0, 0, 28)), ...on('rock', ...[0, 1, 2, 3, 4, 5].map((i) => s(0x4a4440, 0.8, 0.6, 0.8, Math.cos(i * 1.047) * 1.5, 9.9, Math.sin(i * 1.047) * 1.5))), ...on('rust', ...[[-1, 1], [1, 1], [-1, -1], [1, -1]].flatMap(([x, z]) => [c(W, 0.3, 0.3, 3, x * 3, 2.4, z * 2.4, z * -0.5, 0, x * 0.7), c(W, 0.24, 0.4, 2, x * 4, 1, z * 3.1)]))], h: 10.6, beacon: [6, 3.2, 2] },
  machine: { puts: [['newsstand', 10, 0, 1.8, 0], ['cabinet', 3, 0, 11.8, -0.6]], parts: [...trackParts(4, 10, 1.2, 1.7), ...on('marble', b(W, 7, 1.2, 8.4, 0, 1.6)), ...on('chrome', ...[-1, 1].flatMap((k) => [c(GOLD, 0.3, 0.3, 5, k * 4.8, 7, 1, 0.6, 0, k * 0.5), s(GOLD, 1.1, 1.1, 1.1, k * 5.8, 5, 2.2)]))], h: 15, beacon: [14.9, -0.6, 2.4] },
};
export const castScans = (c0: Cast): string[] => [...new Set([...c0.puts.map((p) => p[0]), ...(c0.tyres ? ['pipes', 'ufo'] : [])])];
/** The scales the goat works from. */
export const GOAT_PAD: Part[] = [...on('plate', c(0x8a8d92, 4, 4.1, 0.3, 0, 0.15, 0, 0, 0, 0, 40)), ...on('paint', c(0xc89a18, 4.12, 4.2, 0.12, 0, 0.08, 0, 0, 0, 0, 40)), ...on('rust', ...[-2.2, -1.1, 0, 1.1, 2.2].map((x) => b(W, 0.08, 0.04, 6.4 - Math.abs(x) * 1, x, 0.31)))];
