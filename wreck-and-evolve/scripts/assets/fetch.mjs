// node scripts/assets/fetch.mjs [models|floors|surf|skies|leaves] : downloads CC0 sources into .cache-assets and writes public/a
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, flatten, join as joinMeshes, meshopt, prune, simplify, weld, textureCompress, getBounds, transformMesh } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import { FLOORS, MODELS, SKIES, SURF } from './list.mjs';
const C = '.cache-assets', OUT = 'public/a', what = process.argv[2] ?? 'models', only = process.argv.slice(3);
const get = async (url, f) => { if (existsSync(f) && statSync(f).size) return f; mkdirSync(dirname(f), { recursive: true }); for (let i = 0; i < 4; i++) { try { const r = await fetch(url, { headers: { 'user-agent': 'asset-fetch/1.0' } }); if (!r.ok) throw new Error(r.status); writeFileSync(f, Buffer.from(await r.arrayBuffer())); return f; } catch (e) { if (i === 3 || [403, 404].includes(+e.message)) throw new Error(url + ' ' + e.message); await new Promise((r) => setTimeout(r, 800 * (i + 1))); } } };
const files = async (id) => JSON.parse(readFileSync(await get(`https://api.polyhaven.com/files/${id}`, `${C}/f/${id}.json`)));
const pool = async (list, n, f) => { const q = [...list], bad = []; await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const x = q.shift(); try { await f(x); } catch (e) { bad.push(String(x) + ': ' + e.message); } } })); if (bad.length) console.log('FAILED\n' + bad.join('\n')); };
mkdirSync(OUT, { recursive: true });
if (what === 'models') {
  await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready]); mkdirSync(OUT + '/m', { recursive: true });
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
  const infoF = 'src/assets/scans.json', info = existsSync(infoF) ? JSON.parse(readFileSync(infoF)) : {};
  await pool(Object.entries(MODELS).filter(([k]) => !only.length || only.includes(k)), 5, async ([id, [src, tris, px, keep]]) => {
    const g = (await files(src)).gltf['1k'].gltf, dir = `${C}/m/${src}`, main = await get(g.url, `${dir}/x.gltf`); await Promise.all(Object.entries(g.include).map(([p, v]) => get(v.url, join(dir, p))));
    const doc = await io.read(main); if (keep) doc.getRoot().listNodes().forEach((n) => { if (n.getMesh() && !new RegExp(keep).test(n.getName())) n.dispose(); }); doc.getRoot().listAnimations().forEach((a) => a.dispose());
    await doc.transform(dedup(), flatten(), joinMeshes({ keepNamed: false }), weld(), prune());
    const count = () => doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).reduce((a, p) => a + (p.getIndices()?.getCount() ?? 0) / 3, 0), n0 = count();
    if (n0 > tris) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: tris / n0, error: 0.03, lockBorder: false })); if (count() > tris * 1.5) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: tris / count(), error: 0.2, lockBorder: false }));
    if (count() > tris * 1.9) for (const p of doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives())) { // shells of loose parts resist edge collapse
      const ix = p.getIndices(), pos = p.getAttribute('POSITION'), a = new Uint32Array(ix.getArray()), P = new Float32Array(pos.getCount() * 3), e = [0, 0, 0]; for (let i = 0; i < pos.getCount(); i++) { pos.getElement(i, e); P.set(e, i * 3); } if (a.length < 600) continue;
      const [out] = MeshoptSimplifier.simplifySloppy(a, P, 3, null, Math.floor((a.length / 3) * (tris / count())) * 3, 1); if (out.length > 90) ix.setArray(out);
    }
    // one unit tall, standing on the floor, centred
    const sc = doc.getRoot().listScenes()[0]; for (const n of sc.listChildren()) { if (!n.getMesh()) continue; transformMesh(n.getMesh(), n.getMatrix()); n.setMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
    const b = getBounds(sc), h = b.max[1] - b.min[1], k = 1 / h, cx = (b.max[0] + b.min[0]) / 2, cz = (b.max[2] + b.min[2]) / 2; for (const n of sc.listChildren()) if (n.getMesh()) transformMesh(n.getMesh(), [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, -cx * k, -b.min[1] * k, -cz * k, 1]);
    const pal = []; for (const mt of doc.getRoot().listMaterials()) { const t = mt.getBaseColorTexture(); if (t && pal.length < 6) { const { data } = await sharp(t.getImage()).removeAlpha().resize(3, 2, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true }); for (let i = 0; i < 6; i++) pal.push((data[i * 3] << 16) | (data[i * 3 + 1] << 8) | data[i * 3 + 2]); } }
    await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [px, px], quality: 78 }), prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
    const bin = await io.writeBinary(doc); writeFileSync(`${OUT}/m/${id}.glb`, bin);
    info[id] = { src, w: +((b.max[0] - b.min[0]) * k).toFixed(3), d: +((b.max[2] - b.min[2]) * k).toFixed(3), tris: Math.round(count()), prims: doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).length, kb: Math.round(bin.length / 1024), pal: pal.slice(0, 6) };
    writeFileSync(infoF, '{\n' + Object.keys(info).sort().map((q) => `  ${JSON.stringify(q)}: ${JSON.stringify(info[q])}`).join(',\n') + '\n}\n');
  });
  const v = Object.values(info); console.log(v.length, 'models', v.reduce((a, x) => a + x.kb, 0), 'KB');
}
const maps = async (id, res) => { const f = await files(id), p = (...ks) => { for (const k of ks) if (f[k]?.[res]?.jpg) return f[k][res].jpg.url; }; const o = {}; for (const [k, u] of [['c', p('Diffuse', 'diffuse')], ['n', p('nor_gl')], ['r', p('Rough', 'rough')], ['ao', p('AO', 'ao')]]) if (u) o[k] = await get(u, `${C}/t/${id}_${k}_${res}.jpg`); return o; };
// normal x, y and roughness in one image
const packNr = async (m, px) => { const n = await sharp(m.n).resize(px, px).removeAlpha().raw().toBuffer(), r = m.r ? await sharp(m.r).resize(px, px).greyscale().raw().toBuffer() : Buffer.alloc(px * px, 200), o = Buffer.alloc(px * px * 3); for (let i = 0; i < px * px; i++) { o[i * 3] = n[i * 3]; o[i * 3 + 1] = n[i * 3 + 1]; o[i * 3 + 2] = r[i]; } return o; };
if (what === 'floors') { mkdirSync(OUT + '/f', { recursive: true }); await pool(Object.values(FLOORS).flat().filter((v, i, a) => a.indexOf(v) === i), 4, async (id) => { const m = await maps(id, '1k'), c = sharp(m.c).resize(1024, 1024); await c.webp({ quality: 74 }).toFile(`${OUT}/f/${id}_c.webp`); await sharp(await packNr(m, 1024), { raw: { width: 1024, height: 1024, channels: 3 } }).webp({ quality: 74 }).toFile(`${OUT}/f/${id}_n.webp`); }); }
if (what === 'surf') { const P = 512, L = SURF.length, C0 = Buffer.alloc(P * P * L * 3), N0 = Buffer.alloc(P * P * L * 3); await pool(SURF.map((s, i) => [s, i]), 5, async ([id, i]) => { const m = await maps(id, '1k'); (await sharp(m.c).resize(P, P).removeAlpha().raw().toBuffer()).copy(C0, i * P * P * 3); (await packNr(m, P)).copy(N0, i * P * P * 3); }); for (const [n, b] of [['c', C0], ['n', N0]]) await sharp(b, { raw: { width: P, height: P * L, channels: 3 } }).webp({ quality: 74 }).toFile(`${OUT}/surf_${n}.webp`); }
if (what === 'skies') { mkdirSync(OUT + '/s', { recursive: true }); await pool(Object.entries(SKIES), 4, async ([w, id]) => { const f = await files(id); await get(f.hdri['1k'].hdr.url, `${C}/s/${id}.hdr`); const j = await get(f.tonemapped.url, `${C}/s/${id}.jpg`); await sharp(j, { limitInputPixels: false }).resize(4096, 2048).webp({ quality: 66 }).toFile(`${OUT}/s/${w}.webp`); execFileSync('python3', ['scripts/assets/env.py', `${C}/s/${id}.hdr`, `${OUT}/s/${w}.bin`, 'src/assets/suns.json', w]); }); }
