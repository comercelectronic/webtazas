// Abre un navegador con las tipografías cargadas y monta el arte completo (200 × 90 mm) de cada taza.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const DIR = path.join(__dirname, 'fuentes');
const css = fs.readdirSync(DIR).filter((f) => f.endsWith('.ttf')).map((f) => `@font-face{font-family:${f.slice(0, -4)};src:url(data:font/ttf;base64,${fs.readFileSync(path.join(DIR, f)).toString('base64')});font-weight:100 900}`).join('');
function svgTaza(d, a = '') { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 900" ${a} style="background:${d.fondo || '#fff'}">${d.fondo ? `<rect width="2000" height="900" fill="${d.fondo}"/>` : ''}${d.todo ? d.todo() : ''}<g transform="translate(1100 0)">${d.del()}</g><g>${d.det()}</g></svg>`; }
async function abrir(viewport, dsf = 1) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport, deviceScaleFactor: dsf }); pg.on('pageerror', (e) => console.log('ERROR', e.message)); pg.on('console', (m) => m.type() === 'error' && console.log('CONSOLA', m.text()));
  await pg.setContent(`<style>${css}body{margin:0}svg{display:block;width:100%}</style><script>
  function ajustar(){for(const e of document.querySelectorAll('[data-fit],[data-max]')){const w=e.getComputedTextLength(),z=+e.getAttribute('font-size'),k=+(e.dataset.fit||e.dataset.max)/w;if(e.dataset.fit||k<1)e.setAttribute('font-size',z*k)}}</script>`);
  await pg.evaluate(async () => { await Promise.all([...document.fonts].map((f) => f.load())); });
  return { b, pg };
}
module.exports = { abrir, svgTaza };
