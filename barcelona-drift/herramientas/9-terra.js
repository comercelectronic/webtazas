// Pinta una vez la ciudad entera (suelo lejano y mapa) y la guarda en img/: así el juego no tiene que hacerlo al arrancar.
// Uso, con el juego servido en local y la calidad alta: node herramientas/9-terra.js http://localhost:8123/index.html
// Hay que repetirlo si cambian datos/ciudad.bin, js/ciudad.js (paint) o js/port.js.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 480, height: 270 } });
  await p.goto(process.argv[2] + '?q=0'); await p.waitForFunction('window.__bcn', null, { timeout: 90000 });
  await p.evaluate(async () => { window.requestAnimationFrame = () => 0; const C = __bcn.C, { dades } = await import('/js/dades.js'); await Promise.all(C.Z.filter(z => z.st < 2).map(async z => { z.st = 1; C.addZone(z.id, await dades('z' + z.id)); })); });
  // [archivo, tamaño, calidad, mapa]
  for (const [f, w, q, m] of [['terra4', 4096, .62, 0], ['terra2', 2048, .7, 0], ['terra', 1024, .55, 0], ['mapa', 2048, .6, 1]]) {
    const s = await p.evaluate(([w, q, m]) => { const { C, port } = __bcn, g = window.__gran ||= C.bake(4096), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = w; x.imageSmoothingQuality = 'high'; if (m) { x.drawImage(C.bake(w, true), 0, 0); port.pinta(c); } else x.drawImage(g, 0, 0, w, w); return c.toDataURL('image/webp', q); }, [w, q, m]);
    const u = Buffer.from(s.split(',')[1], 'base64'); fs.writeFileSync(path.join(__dirname, '../img', f + '.webp'), u); console.log(f, w, u.length);
  } await b.close();
})();
