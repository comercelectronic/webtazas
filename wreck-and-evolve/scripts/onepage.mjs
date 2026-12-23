// Turns dist/ into a handful of files, for hosts that limit file count. `npm run build && node scripts/onepage.mjs [out]`
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = process.argv[2] ?? 'dist-onepage'; rmSync(out, { recursive: true, force: true }); mkdirSync(out); cpSync('dist/assets', join(out, 'assets'), { recursive: true, filter: (f) => !f.endsWith('.woff') });
const files = readdirSync('dist/a', { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => join(d.parentPath, d.name)).sort(), parts = [[], []], sizes = [0, 0], index = [];
for (const f of files) { const b = readFileSync(f), k = sizes[0] <= sizes[1] ? 0 : 1; index.push([f.slice('dist/a/'.length), k, sizes[k], b.length]); parts[k].push(b); sizes[k] += b.length; }
parts.forEach((p, i) => writeFileSync(join(out, `assets/pack${i}.bin`), Buffer.concat(p)));
const total = sizes[0] + sizes[1], html = readFileSync('dist/index.html', 'utf8'), src = html.match(/<script type="module"[^>]*src="([^"]+)"><\/script>/);
const boot = `<script type="module">
const index = ${JSON.stringify(index)}, bar = document.querySelector('#boot b i'); let got = 0;
const pull = async (n) => { const r = await fetch('./assets/pack' + n + '.bin'); if (!r.ok) throw new Error('pack ' + r.status); const rd = r.body.getReader(), c = []; for (;;) { const { done, value } = await rd.read(); if (done) break; c.push(value); got += value.length; bar.style.transform = 'scaleX(' + got / ${total} * 0.9 + ')'; } return new Blob(c); };
try { const p = await Promise.all([pull(0), pull(1)]); globalThis.__pack = new Map(index.map(([f, k, o, n]) => { const blob = p[k].slice(o, o + n, f.endsWith('.webp') ? 'image/webp' : ''); return [f, { blob, url: URL.createObjectURL(blob) }]; })); await import('${src[1]}'); }
catch (e) { const m = document.createElement('p'); m.style.cssText = 'font:700 18px sans-serif;max-width:80vw'; m.textContent = 'Could not load: ' + e.message; document.getElementById('boot').append(m); }
</script>`;
writeFileSync(join(out, 'index.html'), html.replace(src[0], '').replace('</body>', () => boot + '\n</body>'));
console.log(sizes, readdirSync(join(out, 'assets')).join(' '));
