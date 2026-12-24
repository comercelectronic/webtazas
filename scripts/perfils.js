// Foto de perfil de Se llama Paco i portades de les històries destacades de les dues botigues: para-muse/<botiga>/perfil.
// Execució: node scripts/perfils.js
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'para-muse');
const b64 = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`, K = require('../sellamapaco/datos/sitio.json').colores, SVG = fs.readFileSync(path.join(ROOT, 'assets/drawings.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');
const perro = (s) => b64(`sellamapaco/web/img/perros/${s}.webp`, 'image/webp');
const PACO = [['como-va', 'frances', 'azul', 610, -50], ['perros', 'mestizo', 'amarillo', 640, -52], ['frases', 'chihuahua', 'rojo', 650, -52], ['nombres', 'teckel', 'turquesa', 640, -44], ['envios', 'labrador', 'verde', 590, -50]];
const GLOPET = [['tasses', 'tassa', '#B66F54'], ['paraules', 'llibre', '#C5CDB8'], ['a-mida', 'llapis', '#F3E2D9'], ['enviaments', 'regal', '#E9DFCB'], ['test', 'cara-picant-ullet', '#292823']];
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const foto = async (f, w, h, html) => { await pg.setViewportSize({ width: w, height: h }); await pg.setContent(`<style>*{margin:0}body{width:${w}px;height:${h}px;overflow:hidden;display:grid;place-items:center}</style>${html}`); await pg.evaluate(() => Promise.all([...document.images].map((i) => i.decode()))); fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); await pg.screenshot({ path: path.join(OUT, f), type: 'jpeg', quality: 93 }); };
  // El cercle que ensenya Instagram: en una portada, el centre de la imatge (uns 900 px); en el perfil, tota l'amplada.
  await foto('sellamapaco/perfil/perfil.jpg', 1080, 1080, `<body style="background:${K.azul[0]}"><img src="${perro('frances')}" style="width:800px;margin-top:200px">`);
  for (const [n, s, c, z, x] of PACO) await foto(`sellamapaco/perfil/destacada-${n}.jpg`, 1080, 1920, `<body style="background:${K[c][0]}"><div style="width:720px;height:720px;border-radius:50%;background:#fff;overflow:hidden;position:relative"><img src="${perro(s)}" style="position:absolute;height:${z}px;left:50%;bottom:0;transform:translateX(${x}%)"></div>`);
  for (const [n, d, c] of GLOPET) await foto(`elglopet/perfil/destacada-${n}.jpg`, 1080, 1920, `<body style="background:${c}"><div style="position:absolute;width:0;height:0;overflow:hidden">${SVG}</div><div style="width:720px;height:720px;border-radius:50%;background:#FFFEFC;display:grid;place-items:center"><svg width="480" height="480"><use href="#d-${d}"/></svg></div>`);
  await b.close(); console.log('fet');
})();
