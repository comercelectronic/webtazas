#!/usr/bin/env node
// Fotografia les tasses del catàleg amb el motor 3D (assets/tassa3d.js) i les desa retallades a
// images/tasses3d/: <slug>-a (davant), <slug>-b (darrere) i blanc-<color>-a|b (per a les
// paraules pròpies sense WebGL). Desa també les mides a data/tassa3d.json i la forma de la boca al CSS.
// Cal Playwright. Execució: node scripts/3d/fotos.js [slug…]
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '../..'), OUT = path.join(ROOT, 'images/tasses3d'), COSTAT = 900;
const catalog = require('../../data/catalog.json'), site = require('../../data/site.json'), hex = Object.fromEntries(site.colors.map((c) => [c.id, c.hex]));
const nomes = process.argv.slice(2), url = (f) => 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, f)).toString('base64');
fs.mkdirSync(OUT, { recursive: true });
const feina = [];
for (const p of catalog) for (const c of ['a', 'b']) { const f = `images/estampes/${p.slug}-${c}.webp`; if (fs.existsSync(path.join(ROOT, f))) feina.push([`${p.slug}-${c}`, c, p.defaultColor, f]); }
for (const c of site.colors) for (const k of ['a', 'b']) feina.push([`blanc-${c.id}-${k}`, k, c.id, null]);
const L = feina.filter((f) => !nomes.length || nomes.some((n) => f[0].startsWith(n)));
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const obre = async () => {
    const p = await b.newPage({ viewport: { width: COSTAT, height: COSTAT }, reducedMotion: 'reduce' });
    await p.setContent(`<body style="margin:0"><canvas id="c" style="width:${COSTAT}px;height:${COSTAT}px;display:block"></canvas>`);
    await p.addScriptTag({ path: path.join(ROOT, 'assets/tassa3d.js') });
    return [p, await p.evaluate(() => {
      window.y = 0; const t = window.T3 = Tassa3D(document.getElementById('c'), { lloc: () => ({ x: 0.5, y: window.y, alt: 9, ample: 0.985 }), ombra: false }); t.dibuix(false); t.avanca(0.1);
      for (let i = 0; i < 6; i++) { window.y += 0.965 - t.punt(0, 0, 4.1)[1]; t.avanca(0.1); }
      const r = { a: t.geo() }, q = (x, z) => t.punt(x, 9.5, z), centre = q(0, 0), un = q(1, 0)[0] - centre[0]; t.mira('b'); t.avanca(0.1); r.b = t.geo(); t.mira('a'); t.avanca(0.1);
      const fons = q(0, 3.74)[1], vora = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; vora.push(q(Math.cos(a) * 3.74, Math.sin(a) * 3.74)); }
      return { ...r, unitat: un * 100, centre, fons, vora };
    })];
  };
  const pags = await Promise.all([obre(), obre()]), m = pags[0][1], ALT = 0.72, y = (v) => ((v + ALT) / (m.fons + ALT) * 100).toFixed(2) + '%', x = (v) => (v * 100).toFixed(2) + '%', rod = (a) => a.map((v) => +v.toFixed(5));
  fs.writeFileSync(path.join(ROOT, 'data/tassa3d.json'), JSON.stringify({ a: rod(m.a), b: rod(m.b), unitat: +m.unitat.toFixed(4) }) + '\n');
  const css = `--boca: polygon(0 0, 100% 0, 100% ${y(m.vora[0][1])}, ${m.vora.map((p) => `${x(p[0])} ${y(p[1])}`).join(', ')}, 0 ${y(m.vora[12][1])}); --boca-x: ${x(m.centre[0])}; --boca-y: ${((m.fons - m.centre[1]) / (m.fons + ALT) * 100).toFixed(2)}%; --boca-b: ${x(1 - m.fons)};`;
  const f = path.join(ROOT, 'assets/styles.css'), s = fs.readFileSync(f, 'utf8'); fs.writeFileSync(f, s.replace(/\/\* boca \*\/[\s\S]*?\/\* fi boca \*\//, `/* boca */ :root { ${css} } /* fi boca */`));
  await Promise.all(pags.map(async ([p]) => {
    for (let t; (t = L.shift());) {
      const [nom, cara, color, est] = t, d = await p.evaluate(async ([cara, h, e]) => {
        let im = null; if (e) { im = new Image(); im.src = e; await im.decode(); }
        T3.color(h, true); T3.pinta(cara === 'a' ? im : null, cara === 'b' ? im : null); T3.mira(cara); T3.avanca(0.05);
        return document.getElementById('c').toDataURL('image/webp', 0.88);
      }, [cara, hex[color], est && url(est)]);
      fs.writeFileSync(path.join(OUT, nom + '.webp'), Buffer.from(d.split(',')[1], 'base64'));
    }
  }));
  await b.close(); console.log('fet', JSON.stringify(rod(m.a)));
})();
