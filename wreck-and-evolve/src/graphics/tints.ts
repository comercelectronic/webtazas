import { objDef } from '../config/objects';

/** Nobody builds a town of forty identical red houses. The listed colour of each model is swapped per copy. */
const HOMES = [0xf2525e, 0x3f9cf0, 0xf5a13a, 0x5cc46a, 0xa06af0, 0xf07ab8, 0x2fb8b0], CARS = [0xf23b4b, 0x2f8dff, 0xffc21f, 0x3cc48a, 0xff7a2a, 0xf4f0ff, 0x8a5cf0], TOWERS = [0x5a8cf0, 0xf08a6a, 0x4cb8c8, 0xc88af0, 0xf0c05a, 0xe8788a, 0x7aa0b8], BOLD = [0xf2525e, 0x2f8dff, 0xffc21f, 0x4cc46a, 0xff8a1f, 0xa06af0];
export const TINTS: Record<string, { pal: number[]; on?: number }> = {
  house: { pal: HOMES, on: 0xf23b4b }, dollhouse: { pal: HOMES }, doghouse: { pal: HOMES }, birdhouse: { pal: BOLD }, car: { pal: CARS }, hovercar: { pal: CARS }, rv: { pal: [0xfff0d0, 0xbfe8ff, 0xffd0c0, 0xd8f0c0] }, office: { pal: TOWERS }, skyscraper: { pal: TOWERS }, container: { pal: BOLD }, crayon: { pal: BOLD }, sock: { pal: BOLD }, gnome: { pal: [0x2f8dff, 0x4cc46a, 0xa06af0, 0xffa01f], on: 0x2f8dff }, mailbox: { pal: BOLD }, mug: { pal: [0xffffff, 0xffe08a, 0xa8e8ff, 0xffb8d0], on: 0xffffff }, robot: { pal: [0x1fc7b6, 0xf2525e, 0xffc21f, 0xa06af0] }, arcade: { pal: BOLD }, vending: { pal: BOLD }, hut: { pal: [0xe0b060, 0xd09050, 0xe8c878] }, sled: { pal: BOLD }, tiki: { pal: [0xa8683a, 0x8a5030, 0xc08048] }, rover: { pal: CARS }, dome: { pal: [0x9fe8ff, 0xffc0e8, 0xc8ffb8] },
};
const cache = new Map<string, number | undefined>();
export const tintBase = (id: string): number | undefined => {
  if (!TINTS[id]) return undefined; if (cache.has(id)) return cache.get(id);
  let v = TINTS[id].on; if (v === undefined || !objDef(id).parts.some((p) => p.c === v)) { const vol = new Map<number, number>(); for (const p of objDef(id).parts) vol.set(p.c, (vol.get(p.c) ?? 0) + (p.k === 'b' ? p.s[0] * p.s[1] * p.s[2] : p.k === 'c' ? 3 * Math.max(p.s[0], p.s[1]) ** 2 * p.s[2] : p.k === 's' ? 4 * p.s[0] * p.s[1] * p.s[2] : 0)); v = [...vol].sort((a, e) => e[1] - a[1])[0][0]; }
  cache.set(id, v); return v;
};
export const tintOf = (id: string, i: number): number => { const p = TINTS[id].pal; return p[(i * 7 + (i >> 2) * 3) % p.length]; };
