/* Precalcula las mallas de los animales → animales.json (así el móvil no tiene que modelarlos).
   Cada dato va por componentes y en diferencias, que comprimen mucho mejor. */
import { gzipSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { sculpt, LOOK } from './src/animales.js';
const parts = [], head = {}; let off = 0;
const add = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); parts.push(b); const o = off; off += b.length; const pad = (4 - (off % 4)) % 4; if (pad) { parts.push(Buffer.alloc(pad)); off += pad; } return o; };
const plane = (T, src, s, f) => { const n = src.length / s, o = new T(src.length); for (let k = 0; k < s; k++) { let p = 0; for (let i = 0; i < n; i++) { const v = f(src[i * s + k]); o[k * n + i] = v - p; p = v; } } return o; };
for (const k of Object.keys(LOOK)) {
  const { geo } = sculpt(k, .0215), g = geo.attributes, n = g.position.count, ix = geo.index.array;
  head[k] = { n, t: ix.length, p: add(plane(Int16Array, g.position.array, 3, (v) => Math.round(v * 8000))), m: add(plane(Int8Array, g.normal.array, 3, (v) => Math.round(v * 120))), c: add(plane(Uint8Array, g.color.array, 4, (v) => Math.round(Math.sqrt(Math.max(0, Math.min(1, v))) * 255))), b: add(plane(Uint8Array, g.skinIndex.array, 4, (v) => v)), w: add(plane(Uint8Array, g.skinWeight.array, 4, (v) => Math.round(v * 255))), a: add(plane(Uint8Array, g.mt.array, 4, (v) => Math.round(Math.max(0, Math.min(1, v)) * 100))), h: add(plane(Int8Array, g.cb.array, 3, (v) => Math.round(v * 60))), i: add(plane(Int32Array, ix, 1, (v) => v)) };
}
const z = gzipSync(Buffer.concat(parts), { level: 9 }), out = JSON.stringify({ head, gz: z.toString('base64') }), f = process.argv[2]; writeFileSync(f, out); console.log(f, (out.length / 1e6).toFixed(2), 'MB', Object.values(head).map((v) => v.n).join(' '));
