// Genera les imatges per compartir del test (/quina-paraula-ets/):
//   images/test/<paraula>-og.jpg     1200×630, vista prèvia dels enllaços
//   images/test/<paraula>-story.jpg  1080×1920, per a stories
//   images/test/portada-og.jpg       vista prèvia de la pàgina del test
//
// No forma part del build de Netlify: s'executa a mà (`npm run test-imatges`)
// quan canvien les paraules del test o la foto d'una tassa.
const fs = require('fs');
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const { BY_SLUG, esc } = require('./lib');
const { results } = require('../data/test.json');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'images/test');
const asset = (p) => 'file://' + path.join(ROOT, p);
const mug = (p) => asset(p.images.front.replace(/\.jpg$/, '@2x.webp'));

const CSS = `
@font-face { font-family: Lora; src: url("${asset('assets/fonts/lora.woff2')}"); font-weight: 400 700; }
@font-face { font-family: Lora; src: url("${asset('assets/fonts/lora-italic.woff2')}"); font-weight: 400 700; font-style: italic; }
@font-face { font-family: Inter; src: url("${asset('assets/fonts/inter.woff2')}"); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { background: #9C5640; color: #FFFEFC; font-family: Inter; overflow: hidden; }
.word { font-family: Lora; font-weight: 500; line-height: 1.04; letter-spacing: -.015em; white-space: nowrap; width: max-content; }
.def { font-family: Lora; font-style: italic; line-height: 1.35; }
img { display: block; background: #fff; object-fit: cover; }
.og { width: 1200px; height: 630px; display: grid; grid-template-columns: 1fr 470px; gap: 50px; align-items: center; padding: 0 60px 0 64px; }
.og > * { min-width: 0; }
.og img { width: 470px; height: 470px; border-radius: 36px; }
.og .top { font-size: 30px; margin-bottom: 14px; }
.og .def { font-size: 31px; margin-top: 22px; }
.og .ask { font-size: 30px; font-weight: 600; margin-top: 40px; }
.story { width: 1080px; height: 1920px; padding: 230px 90px 0; text-align: center; }
.story .top { font-size: 46px; margin-bottom: 18px; }
.story .word { margin: 0 auto; }
.story .def { font-size: 45px; margin: 34px auto 60px; max-width: 840px; }
.story img { width: 720px; height: 720px; border-radius: 56px; margin: 0 auto 64px; }
.story .ask { font-size: 50px; font-weight: 600; margin-bottom: 14px; }
.story .url { font-size: 38px; }
.cover { width: 1200px; height: 630px; padding: 70px 64px; }
.cover .word { font-size: 92px; white-space: normal; width: 780px; }
.cover .def { font-size: 38px; margin-top: 34px; width: 640px; }
.cover img { position: absolute; border-radius: 30px; }`;

// Redueix la paraula fins que hi càpiga d'amplada.
const fit = () => {
  const w = document.querySelector('[data-fit]');
  if (!w) return;
  let size = Number(w.dataset.fit);
  do { w.style.fontSize = size + 'px'; size -= 2; } while (w.getBoundingClientRect().width > Number(w.dataset.max) && size > 30);
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = path.join(OUT, '.tmp.html');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const shot = async (name, width, height, body) => {
    fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${CSS}</style>${body}`);
    await page.setViewportSize({ width, height });
    await page.goto('file://' + tmp);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(fit);
    await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 84 });
  };
  try {
    for (const slug of Object.keys(results)) {
      const p = BY_SLUG[slug];
      await shot(`${slug}-og`, 1200, 630, `<div class="og"><div><p class="top">${esc(p.intro)}</p><p class="word" data-fit="104" data-max="556">${esc(p.name.toLowerCase())}</p><p class="def">${esc(p.def1)}</p><p class="ask">I tu, quina paraula ets?</p></div><img src="${mug(p)}"></div>`);
      await shot(`${slug}-story`, 1080, 1920, `<div class="story"><p class="top">${esc(p.intro)}</p><p class="word" data-fit="170" data-max="900">${esc(p.name.toLowerCase())}</p><p class="def">${esc(p.def1)}</p><img src="${mug(p)}"><p class="ask">I tu, quina paraula ets?</p><p class="url">elglopet.com/quina-paraula-ets</p></div>`);
    }
    await shot('portada-og', 1200, 630, `<div class="cover"><p class="word">Quina paraula catalana ets?</p><p class="def">Fes el test i descobreix-ho</p>
      <img src="${mug(BY_SLUG.lletraferit)}" style="right:60px;top:50px;width:250px;height:250px"><img src="${mug(BY_SLUG.cagadubtes)}" style="right:60px;top:330px;width:250px;height:250px"></div>`);
  } finally {
    await browser.close();
    fs.rmSync(tmp, { force: true });
  }
  console.log(`✔ ${fs.readdirSync(OUT).length} imatges a images/test/`);
})();
