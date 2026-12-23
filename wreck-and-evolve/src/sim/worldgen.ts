import { BAL } from '../config/balance';
import { OBJECTS, OBJ_INDEX } from '../config/objects';
import { WORLDS } from '../config/worlds';
import { Rng } from '../core/rng';
import type { Obj, Pickup, RunConfig, Zone } from './types';

export const ROADS = [-64, 0, 64];
export const ROAD_HALF = 7;

export interface Generated { objs: Obj[]; zones: Zone[]; secrets: Pickup[]; goat: { x: number; z: number } }

/** Seeded layout: hand-made rules, random dice. */
export function generate(cfg: RunConfig): Generated {
  const w = WORLDS[cfg.world];
  const rng = new Rng(cfg.seed * 7919 + cfg.world * 131);
  const A = BAL.arena;
  const objs: Obj[] = [];
  const zones: Zone[] = [];
  const blockers: { x: number; z: number; r: number }[] = [{ x: 0, z: 0, r: 8 }];

  const make = (def: number, x: number, z: number, rot: number): Obj => ({
    def, x, y: 0, z, rot, sc: rng.range(0.93, 1.1), hp: 0, maxHp: 0, state: 'up', t: 0, dx: 0, dz: 0, vy: 0, spin: 0, shake: 0, cd: 0,
    heading: rot, think: rng.next() * 3, cell: -1,
  });
  const rad = (i: number): number => Math.max(OBJECTS[i].hx, OBJECTS[i].hz) * 1.1;
  const free = (x: number, z: number, r: number): boolean => {
    if (Math.abs(x) > A - r - 1 || Math.abs(z) > A - r - 1) return false;
    for (const q of blockers) if ((q.x - x) ** 2 + (q.z - z) ** 2 < (q.r + r) ** 2) return false;
    for (const q of objs) if ((q.x - x) ** 2 + (q.z - z) ** 2 < (rad(q.def) + r) ** 2) return false;
    return true;
  };
  const put = (id: string, x: number, z: number, rot = 0): boolean => {
    const i = OBJ_INDEX[id];
    if (!free(x, z, rad(i) + 0.15)) return false;
    objs.push(make(i, x, z, rot));
    return true;
  };
  const onRoad = (v: number, m = 0): boolean => w.layout === 'grid' && ROADS.some((r) => Math.abs(v - r) < ROAD_HALF + m);
  const spot = (r: number, minD = 0): [number, number] | null => {
    for (let i = 0; i < 40; i++) {
      const x = rng.range(-A + r + 2, A - r - 2), z = rng.range(-A + r + 2, A - r - 2);
      if (Math.hypot(x, z) >= minD && free(x, z, r) && !onRoad(x, r) && !onRoad(z, r)) return [x, z];
    }
    return null;
  };

  // The goat comes first: she is the only fixed point in a changing world.
  const goat = { x: w.layout === 'grid' ? 13 : -17, z: w.layout === 'grid' ? 13 : 13 };
  blockers.push({ ...goat, r: 6 });

  // Runway: something to smash dead ahead from the very first second.
  const t0 = Object.keys(w.mix).filter((k) => OBJECTS[OBJ_INDEX[k]].tier === 0 && !OBJECTS[OBJ_INDEX[k]].mob);
  const t1 = Object.keys(w.mix).filter((k) => OBJECTS[OBJ_INDEX[k]].tier === 1 && !OBJECTS[OBJ_INDEX[k]].mob);
  for (let i = 0; i < 7; i++) put(t0[i % t0.length], Math.sin(i * 1.1) * 1.4, 11 + i * 3.1, 0);
  for (let a = 0; a < 9; a++) put(t0[0], Math.sin((a / 9) * 6.283) * 3.4, 38 + Math.cos((a / 9) * 6.283) * 3.4, 0);
  put(t1[0], 0, 38, 0);

  // Mechanics
  const zspot = (r: number, minD: number): [number, number] => {
    const p = spot(r, minD) ?? [rng.range(-70, 70), rng.range(-70, 70)];
    blockers.push({ x: p[0], z: p[1], r });
    return p;
  };
  const ramps = w.mech === 'ramps' ? 9 : 5;
  for (let i = 0; i < ramps; i++) {
    const [x, z] = i === 0 ? [15, 24] : zspot(6, 16);
    if (i === 0) blockers.push({ x, z, r: 6 });
    zones.push({ t: 'ramp', x, z, dir: i === 0 ? 0 : (rng.int(0, 3) * Math.PI) / 2, hl: 4.6, hw: 2.8, h: 2.7 });
  }
  const disc = (t: 'spring' | 'geyser' | 'mud' | 'lava', n: number, r: number): void => {
    for (let i = 0; i < n; i++) { const [x, z] = zspot(r + 0.6, 18); zones.push({ t, x, z, r, cd: rng.range(0, 4) }); }
  };
  disc('spring', w.mech === 'ramps' ? 6 : 3, 1.9);
  if (w.mech === 'geysers') { disc('geyser', 9, 2.4); disc('mud', 7, 5); }
  if (w.mech === 'lava') disc('lava', 10, 5.5);
  if (w.mech === 'conveyor' || w.mech === 'boost') {
    const n = w.mech === 'boost' ? 12 : 9;
    for (let i = 0; i < n; i++) {
      let x: number, z: number, dir = (rng.int(0, 3) * Math.PI) / 2;
      if (w.mech === 'boost') {
        const road = rng.pick(ROADS), along = rng.range(-80, 80);
        const vert = rng.next() < 0.5;
        x = vert ? road : along; z = vert ? along : road;
        dir = (vert ? 0 : Math.PI / 2) + (rng.next() < 0.5 ? Math.PI : 0);
        if (Math.hypot(x, z) < 14) continue;
        blockers.push({ x, z, r: 4 });
      } else [x, z] = zspot(8, 20);
      zones.push({ t: w.mech, x, z, dir, hl: 7, hw: 2.6, cd: 0 });
    }
  }
  if (w.mech === 'tornado') for (let i = 0; i < 3; i++) zones.push({ t: 'tornado', x: rng.range(-60, 60), z: 30 + rng.range(0, 40) * (i % 2 ? -1.6 : 1), r: 5, a: rng.range(0, 6), cd: 0 });
  const [wx, wz] = zspot(4, 30), [vx, vz] = zspot(4, 55);
  const wi = zones.length;
  zones.push({ t: 'warp', x: wx, z: wz, r: 2.6, cd: 0, to: wi + 1 }, { t: 'warp', x: vx, z: vz, r: 2.6, cd: 0, to: wi });

  // Secrets sit in the corners, behind the biggest things around.
  const secrets: Pickup[] = [];
  for (let i = 0; i < 3; i++) {
    const cx = (i === 0 ? 1 : -1) * rng.range(76, 88), cz = (i === 2 ? 1 : -1) * rng.range(76, 88);
    blockers.push({ x: cx, z: cz, r: 3 });
    secrets.push({ x: cx, y: 1.6, z: cz, vx: 0, vy: 0, vz: 0, value: 1, t: 0, kind: 'secret', on: true, id: i });
  }

  // Big things first so they always find room; small things fill the gaps around them.
  const ids = Object.keys(w.mix).sort((a, b) => OBJECTS[OBJ_INDEX[b]].tier - OBJECTS[OBJ_INDEX[a]].tier);
  for (const id of ids) {
    const i = OBJ_INDEX[id], d = OBJECTS[i], n = w.mix[id], r = rad(i);
    let left = n;
    if (w.layout === 'grid') {
      if (d.mob) {
        for (let k = 0; k < 200 && left > 0; k++) {
          const road = rng.pick(ROADS), vert = rng.next() < 0.5, lane = rng.next() < 0.5 ? 3 : -3, along = rng.range(-88, 88);
          const x = vert ? road + lane : along, z = vert ? along : road + lane;
          if (Math.hypot(x, z) > 20 && put(id, x, z, (vert ? 0 : Math.PI / 2) + (lane > 0 ? 0 : Math.PI))) left--;
        }
        continue;
      }
      // line the kerbs: buildings behind, street furniture in front
      for (let k = 0; k < 500 && left > 0; k++) {
        const road = rng.pick(ROADS), vert = rng.next() < 0.5, side = rng.next() < 0.5 ? 1 : -1;
        const back = d.tier >= 3 ? ROAD_HALF + 5 + r + rng.pick([0, 0, r * 2 + 3]) : ROAD_HALF + rng.range(1, 3.2) + r * 0.5;
        const along = d.tier >= 3 ? rng.range(-88, 88) : Math.round(rng.range(-88, 88) / 3) * 3;
        const x = vert ? road + side * back : along, z = vert ? along : road + side * back;
        if (onRoad(vert ? z : x, r)) continue;
        if (put(id, x, z, vert ? (side > 0 ? -Math.PI / 2 : Math.PI / 2) : side > 0 ? Math.PI : 0)) left--;
      }
      continue;
    }
    // scatter: patterns are more fun to plough through than noise
    let guard = 0;
    while (left > 0 && guard++ < 160) {
      const p = spot(r + 0.3, d.tier >= 4 ? 34 : d.tier === 3 ? 22 : 10);
      if (!p) break;
      const [x, z] = p, style = d.tier <= 1 && !d.mob ? rng.int(0, 3) : 4, a = rng.range(0, 6.283);
      const step = r * 2.15 + 0.5;
      if (style === 0) for (let k = 0; k < 7 && left > 0; k++) left -= +put(id, x + Math.sin(a) * k * step, z + Math.cos(a) * k * step, a);
      else if (style === 1) for (let k = 0; k < 6 && left > 0; k++) left -= +put(id, x + Math.sin(k * 1.047) * step * 1.2, z + Math.cos(k * 1.047) * step * 1.2, k * 1.047);
      else if (style === 2) for (let k = 0; k < 9 && left > 0; k++) left -= +put(id, x + ((k % 3) - 1) * step, z + (Math.floor(k / 3) - 1) * step, 0);
      else if (style === 3) for (let k = 0; k < 5 && left > 0; k++) left -= +put(id, x + rng.range(-4, 4), z + rng.range(-4, 4), rng.range(0, 6));
      else left -= +put(id, x, z, d.tier >= 3 ? (rng.int(0, 3) * Math.PI) / 2 : a);
    }
  }
  return { objs, zones, secrets, goat };
}
