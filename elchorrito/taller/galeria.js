// Hoja de contactos para revisar los diseños: node galeria.js salida.png [slug,slug]
const { abrir, svgTaza } = require('./render');
(async () => { const [, , out, only] = process.argv; let L = require('./disenos'); if (only) L = L.filter((d) => only.split(',').includes(d.slug));
  const { b, pg } = await abrir({ width: 1800, height: 900 });
  await pg.evaluate((h) => { document.body.innerHTML = h; ajustar(); }, `<div style="display:grid;grid-template-columns:repeat(${only ? 2 : 4},1fr);gap:8px;background:#bbb">${L.map((d) => `<div>${svgTaza(d)}<div style="font:12px sans-serif">${d.slug}</div></div>`).join('')}</div>`);
  await pg.screenshot({ path: out, fullPage: true }); await b.close(); })();
