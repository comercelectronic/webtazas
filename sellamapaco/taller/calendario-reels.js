// Reels (MP4 vertical 1080 × 1920, 30 fps, sin música): ../../para-muse/sellamapaco/<fecha>_…_reel-…/reel.mp4 y portada.jpg.
// El perro sale de su taza 3D (web/assets/taza.js), que da la vuelta y enseña la ficha.  Uso: node taller/calendario-reels.js [parte/partes] [fecha] [segundo]
// Con un segundo, solo guarda ese fotograma en la portada (para probar).
const fs = require('fs'), path = require('path'), { spawn } = require('child_process'), { chromium } = require('playwright'), { CAL, carpeta, por } = require('./calendario'), { uri, dibujo, sitio, W } = require('./lienzo'), { sexo } = require('../web/assets/pinta.js');
const [de, cada] = (process.argv[2] || '0/1').split('/').map(Number), sola = process.argv[3], seg = process.argv[4], FPS = 30, DUR = 10.5;
const CSS = `@font-face{font-family:PacoX;font-weight:800;src:url(${uri('assets/fuentes/poppins-extrabold.woff2', 'font/woff2')})}@font-face{font-family:PacoM;font-weight:500;src:url(${uri('assets/fuentes/poppins-medium.woff2', 'font/woff2')})}
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;color:var(--t);font:800 100px/.95 PacoX;letter-spacing:-.05em}canvas{position:absolute;inset:0;width:1080px;height:1920px}
.x{position:absolute;left:60px;right:60px;top:230px;text-align:center;transform-origin:50% 60%;opacity:0}.x p{white-space:nowrap}.x .b{color:var(--a)}.pie{position:absolute;left:0;right:0;top:1564px;text-align:center;font-size:60px;opacity:0}.pie small{display:block;font:500 40px/1.3 PacoM;letter-spacing:0;margin-top:14px}`;
(async () => {
  const L = CAL.filter((p) => p.tipo === 'reel' && (!sola || p.fecha === sola)).filter((_, i) => i % cada === de);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const p of L) {
    const t = por(p.perro), k = sitio.colores[t.color], D = carpeta(p), f = (s) => sexo(s, t.sexo); fs.mkdirSync(D, { recursive: true });
    const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on('pageerror', (e) => console.log('ERR', e.message));
    const bloque = (L) => `<div class="x">${L.map(([s, c]) => `<p class="${c || ''}">${s}</p>`).join('')}</div>`;
    await pg.setContent(`<style>${CSS}</style><body style="background:${k[0]};--t:${k[1]};--a:${k[2]}"><canvas></canvas>${bloque([[f(t.inicio)]])}${bloque([[f(t.inicio)], ...t.remate.map((s) => [f(s), 'b'])])}${bloque([['Se llama'], [`${t.nombre}.`, 'b']])}${bloque([[`¿Y ${t.sexo === 'h' ? 'la tuya' : 'el tuyo'},`], ['cómo se llama?', 'b']])}<div class="pie">Se llama Paco<small>Tazas con tu perro y su nombre</small></div></body>`);
    await pg.evaluate(() => { window.requestAnimationFrame = () => 0; }); await pg.addScriptTag({ path: path.join(W, 'assets/pinta.js') }); await pg.addScriptTag({ path: path.join(W, 'assets/taza.js') });
    await pg.evaluate(async ({ t, k, img, bu, DUR }) => {
      await Promise.all([document.fonts.load('800 20px PacoX', 'aáñ'), document.fonts.load('500 20px PacoM')]); const carga = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; }, pe = await carga(img), bb = await carga(bu);
      const T = [...document.querySelectorAll('.x')], Ps = T.map((e) => [...e.querySelectorAll('p')]); Ps.forEach((L, i) => L.forEach((p) => { const max = p.className ? 200 : i === 2 ? 150 : 118; p.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(p); p.style.fontSize = `${Math.min(max, 100 * 930 / r.getBoundingClientRect().width)}px`; if (p.className && p.previousElementSibling && !p.previousElementSibling.className) p.style.marginTop = '.08em'; }));
      const b2 = Ps[1].filter((p) => p.className), z = Math.min(...b2.map((p) => parseFloat(p.style.fontSize))); b2.forEach((p) => { p.style.fontSize = `${z}px`; }); // las líneas del remate, iguales
      const S = { x: .5, y: .543, alto: .53, ancho: .9 }, t3 = Taza3D(document.querySelector('canvas'), { sitio: () => S }); const c = (l) => PINTA.cara(document, l, t, k, pe, {}, 1500); t3.cambia(c('a'), c('b'), bb, t.m, () => {}); t3.avanza(1.4); t3.agacha(); t3.avanza(1.2);
      // La frase no pisa al perro: si es alto, la taza encoge un poco (con la base en el mismo sitio) y la letra también
      if (t3.cima() * 1920 < 640) { S.alto = .475; S.y = .568; t3.avanza(1); } const cima = t3.cima() * 1920;
      Ps.forEach((L, i) => { const r = (cima - (i === 3 ? 100 : 26) - 230) / T[i].offsetHeight; if (i && r < 1) L.forEach((p) => { p.style.fontSize = `${parseFloat(p.style.fontSize) * r}px`; }); }); Ps[0][0].style.fontSize = Ps[1][0].style.fontSize;
      const suave = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, bote = (x) => { x = Math.max(0, Math.min(1, x)); return 1 + .12 * Math.sin(x * Math.PI) * (1 - x); }, TR = [[0, 1.6], [1.6, 5], [5, 8], [8, DUR + 1]], M = [[1.6, () => { t3.sal(); t3.salta(); }], [4.8, () => t3.mira('b')], [7.9, () => t3.mira('a')], [8.7, () => t3.salta()]], ya = new Set();
      window.cuadro = (s) => { M.forEach((m, i) => { if (s >= m[0] && !ya.has(i)) { ya.add(i); m[1](); } }); T.forEach((e, i) => { const [a, z] = TR[i], en = i < 2 ? 1 : suave((s - a) / .2); e.style.opacity = s < a || s >= z ? 0 : en; e.style.transform = i ? `scale(${bote((s - a) / .35)})` : ''; });
        if (s >= 1.6 && s < 5) Ps[1].forEach((p) => { if (p.className) { const x = suave((s - 1.6) / .16); p.style.transform = `scale(${.7 + .3 * x})`; p.style.opacity = x; } }); document.querySelector('.pie').style.opacity = suave((s - 8.3) / .35); t3.avanza(1 / 30); };
    }, { t, k, img: dibujo(t.slug), bu: uri(`img/busto/${t.slug}.webp`, 'image/webp'), DUR });
    const T0 = Date.now(), foto = () => pg.screenshot({ type: 'jpeg', quality: 93 });
    if (seg) { for (let i = 0; i <= seg * FPS; i++) await pg.evaluate((s) => cuadro(s), i / FPS); fs.writeFileSync(path.join(D, 'portada.jpg'), await foto()); console.log(((Date.now() - T0) / (seg * FPS)).toFixed(), 'ms/fotograma'); await pg.close(); continue; }
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest', '-c:v', 'libx264', '-threads', '1', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', path.join(D, 'reel.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < DUR * FPS; i++) { await pg.evaluate((s) => cuadro(s), i / FPS); const j = await foto(); if (i === 4 * FPS) fs.writeFileSync(path.join(D, 'portada.jpg'), j); if (!ff.stdin.write(j)) await new Promise((r) => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await pg.close(); console.log(`${p.fecha} en ${((Date.now() - T0) / 1000).toFixed(0)} s`);
  }
  await b.close();
})();
