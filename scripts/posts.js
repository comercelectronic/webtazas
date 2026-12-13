// Genera les imatges de les publicacions d'Instagram (1080×1350) a instagram/posts/,
// amb el mateix estil que les primeres: targeta de diccionari, «endevina-la» i «etiqueta».
// Les tasses són les imatges de la web (images/tasses/...).
//
//   node scripts/posts.js            # totes
//   node scripts/posts.js 30-caliu   # només aquesta
//
// Després cal afegir (o revisar) l'entrada corresponent a data/instagram.json.
const fs = require('fs');
const os = require('os');
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const ROOT = path.join(__dirname, '..');
const catalog = require('../data/catalog.json');
const OUT = path.join(ROOT, 'instagram/posts');
const W = 1080;
const H = 1350;
const asset = (p) => 'file://' + path.join(ROOT, p);
const P = (slug) => {
  const p = catalog.find((x) => x.slug === slug);
  if (!p) throw new Error(`No existeix la tassa ${slug}`);
  return p;
};
const colorOf = (p) => p.defaultColor || p.images.front.split('/').pop().replace('-front.jpg', '');
const mugImg = (p, side = 'front') => asset(`images/tasses/${p.slug}/${colorOf(p)}-${side}@2x.webp`);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const C = { cream: '#F4EFE6', ink: '#292823', terra: '#B66F54', terraDark: '#8A4A33', sage: '#E3E5DC', soft: '#F3E2D9', white: '#FFFEFC' };

const CSS = `
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora.woff2')}'); font-weight: 400 700; }
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora-ext.woff2')}'); font-weight: 400 700; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF; }
@font-face { font-family: Lora; src: url('${asset('assets/fonts/lora-italic.woff2')}'); font-style: italic; font-weight: 400 700; }
@font-face { font-family: Inter; src: url('${asset('assets/fonts/inter.woff2')}'); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
body { font-family: Inter, sans-serif; color: ${C.ink}; position: relative; }
.serif { font-family: Lora, serif; }
.abs { position: absolute; }
.pill { display: inline-block; padding: 12px 26px; border-radius: 999px; font-weight: 700; font-size: 26px; letter-spacing: .08em; text-transform: uppercase; }
.logo { position: absolute; left: 72px; bottom: 64px; height: 58px; }
.mugcard { position: absolute; background: #fff; border-radius: 36px; box-shadow: 0 18px 50px rgba(60, 40, 20, .14); overflow: hidden; }
.mugcard img { position: absolute; inset: 24px; width: calc(100% - 48px); height: calc(100% - 48px); object-fit: contain; }
em { color: ${C.terraDark}; }
`;
const LOGO = `<img class="logo" src="${asset('assets/brand/el-glopet-logo.svg')}">`;

// Paraula de la setmana: targeta de diccionari + tassa.
function paraula(slug, label = 'Paraula de la setmana') {
  const p = P(slug);
  return `<body style="background:${C.cream}">
<div class="abs" style="left:72px;top:72px"><span class="pill" style="background:${C.soft};color:${C.terraDark}">${esc(label)}</span></div>
<div class="abs" style="left:72px;right:72px;top:180px;background:#fff;border-radius:40px;padding:64px 64px 70px;box-shadow:0 12px 40px rgba(60,40,20,.08)">
  <p><span class="serif" style="font-size:112px;font-weight:500;line-height:1">${esc(p.name.toLowerCase())}</span>
     <span class="serif" style="font-size:30px;opacity:.55;margin-left:10px;font-style:italic">${esc(p.phonetic || '')}</span></p>
  <ol style="margin:44px 0 0 34px;font-size:34px;line-height:1.42">
    <li style="padding-left:10px">${esc(p.def1)}</li>
    <li style="padding-left:10px;margin-top:18px" class="serif"><i>${esc(p.def2)}</i></li>
  </ol>
</div>
<div class="mugcard" style="right:72px;bottom:150px;width:500px;height:500px;transform:rotate(-2deg)"><img src="${mugImg(p)}"></div>
${LOGO}</body>`;
}

// Endevina-la: pregunta amb tres respostes.
function endevina(slug, options) {
  const p = P(slug);
  return `<body style="background:${C.sage}">
<div class="abs" style="left:72px;top:72px"><span class="pill" style="background:#fff;color:${C.ink}">Endevina-la</span></div>
<div class="abs" style="left:72px;right:72px;top:170px">
  <p class="serif" style="font-size:84px;line-height:1.08">Què vol dir<br><em>«${esc(p.category === 'frases' ? p.name : p.name.toLowerCase())}»</em>?</p>
  ${options.map((o, i) => `<div style="background:#fff;border-radius:22px;padding:26px 30px;margin-top:${i ? 20 : 54}px;width:600px;font-size:31px;line-height:1.3;font-weight:500"><b>${'ABC'[i]}.</b> ${esc(o)}</div>`).join('')}
  <p style="font-size:29px;margin-top:40px">Respon als comentaris 👇</p>
</div>
<div class="mugcard" style="right:-40px;bottom:120px;width:470px;height:470px;transform:rotate(-3deg)"><img src="${mugImg(p)}"></div>
${LOGO}</body>`;
}

// Etiqueta-la: tassa gran i titular.
function etiqueta(slug, title, sub, label) {
  const p = P(slug);
  return `<body style="background:#fff">
<img src="${mugImg(p)}" class="abs" style="left:40px;top:30px;width:1000px;height:${label ? 790 : 900}px;object-fit:contain">
<div class="abs" style="left:72px;right:72px;top:${label ? 830 : 930}px">
  ${label ? `<span class="pill" style="background:${C.soft};color:${C.terraDark};margin-bottom:26px">${esc(label)}</span>` : ''}
  <p class="serif" style="font-size:70px;line-height:1.08">${title}</p>
  ${sub ? `<p style="font-size:29px;line-height:1.4;margin-top:22px;opacity:.85">${esc(sub)}</p>` : ''}
</div>
${LOGO}</body>`;
}

// Portada de carrusel per presentar una secció nova: títol i quatre tasses.
function novetat(label, title, sub, slugs) {
  return `<body style="background:${C.cream}">
<div class="abs" style="left:72px;top:72px"><span class="pill" style="background:${C.terraDark};color:#fff">${esc(label)}</span></div>
<div class="abs" style="left:72px;right:72px;top:160px">
  <p class="serif" style="font-size:104px;line-height:1.02">${title}</p>
  <p style="font-size:34px;line-height:1.35;margin-top:22px;opacity:.85">${esc(sub)}</p>
</div>
<div class="abs" style="left:56px;right:56px;top:560px;display:grid;grid-template-columns:1fr 1fr;gap:22px">
  ${slugs.map((sl, i) => `<div class="mugcard" style="position:relative;height:330px;transform:rotate(${[-2, 1.5, 1, -1.5][i % 4]}deg)"><img src="${mugImg(P(sl))}"></div>`).join('')}
</div>
<p class="abs" style="right:72px;bottom:74px;font-size:28px;font-weight:600;color:${C.terraDark}">Llisca ➜</p>
${LOGO}</body>`;
}

// Diapositiva d'una frase feta: tassa gran, la frase i què vol dir.
function frase(slug) {
  const p = P(slug);
  return `<body style="background:#fff">
<img src="${mugImg(p)}" class="abs" style="left:60px;top:20px;width:960px;height:830px;object-fit:contain">
<div class="abs" style="left:72px;right:72px;top:850px">
  <span class="pill" style="background:#DCEBEC;color:#2F5F65;margin-bottom:22px">Frase feta</span>
  <p class="serif" style="font-size:66px;line-height:1.06">«${esc(p.name)}»</p>
  <p style="font-size:30px;line-height:1.4;margin-top:18px;opacity:.85">${esc(p.summary)}</p>
</div>
${LOGO}</body>`;
}

const POSTS = [
  { file: '30-caliu', html: () => paraula('caliu') },
  { file: '31-cagadubtes', html: () => etiqueta('cagadubtes', 'Etiqueta el <em>cagadubtes</em><br>del teu grup.', 'Qui triga vint minuts a triar l\'entrepà i al final demana el de sempre.') },
  { file: '32-endevina-manefla', html: () => endevina('manefla', ['Persona que fa les coses amb les mans', 'Persona que es fica en els afers dels altres', 'Persona que sempre arriba tard']) },
  { file: '33-niu', html: () => paraula('niu', 'Paraula per Nadal') },
  { file: '34-escalfacadires', html: () => etiqueta('escalfacadires', 'L\'amic invisible de la feina,<br><em>resolt</em>.', 'Per al col·lega amb un talent especial per semblar molt ocupat.', 'Amic invisible') },
  { file: '35-endevina-corco', html: () => endevina('corco', ['Persona que insisteix fins que aconsegueix el que vol', 'Persona que ronca molt', 'Persona que no surt mai de casa']) },
  { file: '36-llostre', html: () => paraula('llostre', 'Paraula per a l\'any nou') },
  { file: '37-bufanuvols', html: () => etiqueta('bufanuvols', 'Tots en tenim un.<br><em>Etiqueta\'l (amb afecte).</em>', 'Qui comença totes les frases amb «doncs jo…».', 'Insults d\'autor') },
  { file: '40-frases-portada', html: () => novetat('Novetat', 'Frases fetes<br><em>en català</em>', '16 expressions de tota la vida, ara en tassa. Quina és la teva?', ['sha-acabat-el-broquil', 'deu-n-hi-do', 'qui-no-te-feina-el-gat-pentina', 'cap-de-suro']) },
  { file: '41-frase-sha-acabat-el-broquil', html: () => frase('sha-acabat-el-broquil') },
  { file: '42-frase-deu-n-hi-do', html: () => frase('deu-n-hi-do') },
  { file: '43-frase-qui-no-te-feina', html: () => frase('qui-no-te-feina-el-gat-pentina') },
  { file: '44-frase-cap-de-suro', html: () => frase('cap-de-suro') },
  { file: '45-frase-roda-el-mon', html: () => frase('roda-el-mon-i-torna-al-born') },
  { file: '46-endevina-a-cal-deu', html: () => endevina('a-cal-deu', ['A casa dels avis', 'Un lloc molt lluny o molt amagat', 'Un lloc on es menja molt bé']) },
  { file: '47-etiqueta-pensar-en-les-musaranyes', html: () => etiqueta('pensar-en-les-musaranyes', 'Etiqueta qui sempre està<br><em>pensant en les musaranyes</em>.', 'El que desconnecta a mitja conversa (i ho sap).') },
  { file: '38-endevina-pocatraca', html: () => endevina('pocatraca', ['Persona que parla poc', 'Persona que té poca habilitat amb les mans', 'Persona que menja molt a poc a poc']) },
];

(async () => {
  const only = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'posts-'));
  for (const post of POSTS) {
    if (only.length && !only.includes(post.file)) continue;
    const f = path.join(tmp, post.file + '.html');
    fs.writeFileSync(f, `<!doctype html><html lang="ca"><head><meta charset="utf-8"><style>${CSS}</style></head>${post.html()}</html>`);
    await page.goto('file://' + f, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(OUT, post.file + '.jpg'), type: 'jpeg', quality: 90 });
    console.log(`✔ instagram/posts/${post.file}.jpg`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
  await browser.close();
})();
