// Fotos de las tazas sobre la mesa. `npm run fotos` las hace todas; `npm run fotos -- queso delfin`, solo esas.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const W = path.join(__dirname, '../web'), lee = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '../datos', f))), tazas = lee('tazas.json'), pide = process.argv.slice(2);
const b64 = (f) => `data:image/webp;base64,${fs.readFileSync(path.join(W, 'img', f)).toString('base64')}`;
const trabajos = [...tazas.flatMap((t) => [
  { n: `${t.slug}`, t, w: 1000, h: 1000, o: { sitio: { x: .5, y: .5, ancho: .84, alto: .86 } } },
  { n: `${t.slug}-detras`, t, w: 1000, h: 1000, o: { u: .68, sitio: { x: .5, y: .5, ancho: .84, alto: .86 } } },
  { n: `${t.slug}-red`, t, w: 1200, h: 630, o: { sitio: { x: .5, y: .51, ancho: .6, alto: .9 } } }])].filter((j) => !pide.length || pide.includes(j.t.slug));
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), N = Math.min(4, trabajos.length);
  await Promise.all([...Array(N)].map(async (_, k) => {
    const p = await b.newPage(); await p.setContent('<canvas id=c></canvas>'); await p.addScriptTag({ path: path.join(W, 'assets/mesa.js') });
    for (const j of trabajos.filter((_, i) => i % N === k)) {
      const pv = j.t.posavasos, q = /-red$/.test(j.n) ? .86 : .84;
      const u = await p.evaluate(async ([d, pi, pn, col, w, h, o, q]) => {
        const c = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; }); window.m ??= Mesa(document.getElementById('c'), { fijo: true });
        m.taza(await c(d), col, true); m.posavasos(await c(pi), pn, true); const im = await c(m.foto(w * 1.5, h * 1.5, o)), k = document.createElement('canvas'); k.width = w; k.height = h; const x = k.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h); const u = [k.toDataURL(o.jpg ? 'image/jpeg' : 'image/webp', q)]; if (!o.jpg) { k.width = k.height = 560; x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 560, 560); u.push(k.toDataURL('image/webp', q)); } return u;
      }, [b64(`disenos/${j.t.slug}.webp`), b64(`ganchillo/${pv}.webp`), pv, j.t.mantel, j.w, j.h, { ...j.o, jpg: /-red$/.test(j.n) }, q]);
      u.forEach((x, i) => fs.writeFileSync(path.join(W, 'img/tazas', j.n + (i ? '-m' : '') + (/-red$/.test(j.n) ? '.jpg' : '.webp')), Buffer.from(x.split(',')[1], 'base64')));
    }
  }));
  await b.close(); console.log(trabajos.length, 'fotos');
})();
