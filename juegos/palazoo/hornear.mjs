/* Precalcula las mallas de los animales: node hornear.mjs → animales.bin (así el móvil no tiene que modelarlos). */
import { gzipSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { sculpt, LOOK } from './src/animales.js';
const parts = [], head = {}; let off = 0; const add = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength); parts.push(b); const o = off; off += b.length; const pad = (4 - (off % 4)) % 4; if (pad) { parts.push(Buffer.alloc(pad)); off += pad; } return o; };
for (const k of Object.keys(LOOK)) {
  const { geo } = sculpt(k, .019), g = geo.attributes, n = g.position.count, ix = geo.index.array, d = new Int32Array(ix.length); let p = 0; for (let i = 0; i < ix.length; i++) { d[i] = ix[i] - p; p = ix[i]; }
  head[k] = { n, t: ix.length, p: add(Int16Array.from(g.position.array, (v) => Math.round(v * 12000))), m: add(Int8Array.from(g.normal.array, (v) => Math.round(v * 127))), c: add(Uint8Array.from(g.color.array, (v) => Math.round(Math.sqrt(Math.max(0, Math.min(1, v))) * 255))), b: add(Uint8Array.from(g.skinIndex.array)), w: add(Uint8Array.from(g.skinWeight.array, (v) => Math.round(v * 255))), i: add(d) };
}
const h = Buffer.from(JSON.stringify(head)), len = Buffer.alloc(4); len.writeUInt32LE(h.length + (4 - (h.length % 4)) % 4); const z = gzipSync(Buffer.concat([len, h, Buffer.alloc((4 - (h.length % 4)) % 4, 32), ...parts]), { level: 9 }); writeFileSync(new URL('./animales.bin', import.meta.url), z); console.log('animales.bin', (z.length / 1e6).toFixed(2), 'MB', Object.values(head).map((v) => v.n).join(' '));
