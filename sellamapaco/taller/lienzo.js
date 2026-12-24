// Abre un navegador con las fuentes, los dibujos y pinta.js cargados.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const W = path.join(__dirname, '../web'), { sitio, creditos, razas, todas, pelajes } = require('./datos');
const uri = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(W, f)).toString('base64')}`;
const dibujo = (slug) => `data:image/webp;base64,${fs.readFileSync(path.join(__dirname, `dibujos/${slug}.webp`)).toString('base64')}`;
async function abrir(viewport = { width: 1080, height: 1350 }) {
  const b = await chromium.launch(), pg = await b.newPage({ viewport }); pg.on('pageerror', (e) => console.log('ERROR', e.message));
  await pg.setContent(`<style>@font-face{font-family:PacoX;font-weight:800;src:url(${uri('assets/fuentes/poppins-extrabold.woff2', 'font/woff2')})}@font-face{font-family:PacoM;font-weight:500;src:url(${uri('assets/fuentes/poppins-medium.woff2', 'font/woff2')})}body{margin:0}</style>`);
  await pg.addScriptTag({ path: path.join(W, 'assets/pinta.js') });
  await pg.evaluate(async ([a, b, ba, bb, K]) => { await Promise.all([document.fonts.load('800 20px PacoX'), document.fonts.load('500 20px PacoM')]); const carga = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; }; window.K = K; window.carga = carga; window.BASE = { a: await carga(a), b: await carga(b) }; window.BRILLO = { a: await carga(ba), b: await carga(bb) };
    window.lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x]; };
    window.taza = (t, img, l, W, o) => { const [c, x] = lienzo(W, W); PINTA.taza(x, BASE[l], PINTA.cara(document, l, t, K[t.color], img, o, 1800), l, W, BRILLO[l]); return c; }; }, [...['a', 'b', 'brillo-a', 'brillo-b'].map((n) => uri(`img/base/${n}.webp`, 'image/webp')), sitio.colores]);
  return { b, pg };
}
const guarda = (f, d) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); };
module.exports = { dibujo, abrir, guarda, uri, razas, todas, pelajes, creditos, sitio, W };
