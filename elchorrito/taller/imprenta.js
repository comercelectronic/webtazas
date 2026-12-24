// Archivos para imprimir: PNG transparente de 200 × 90 mm a 300 ppp por taza, en ../imprenta (no se sube al repositorio).
// Uso: npm run imprenta [-- slug,slug]   · Para sublimación, activa «modo espejo» en la impresora.
const fs = require('fs'), path = require('path'); const { abrir, svgTaza } = require('./render');
const [parte, partes] = (process.env.PARTE || '1/1').split('/').map(Number), only = process.argv[2] && process.argv[2].split(',');
(async () => { const O = path.join(__dirname, '../imprenta'); fs.mkdirSync(O, { recursive: true }); const { b, pg } = await abrir({ width: 2000, height: 900 }, 1.181);
  for (const [i, d] of require('./disenos').entries()) { if (only ? !only.includes(d.slug) : i % partes !== parte - 1) continue; await pg.evaluate((h) => { document.body.style.background = 'transparent'; document.body.innerHTML = h; ajustar(); }, svgTaza(d).replace('style="background:#fff"', '')); await pg.screenshot({ path: path.join(O, `${d.slug}.png`), omitBackground: true, clip: { x: 0, y: 0, width: 2000, height: 900 } }); }
  await b.close(); })();
