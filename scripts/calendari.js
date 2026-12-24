// Imatges (1080 × 1350) del calendari d'Instagram: para-muse/elglopet/<data>_<hora>_<tema>/N.jpg.
// Execució: node scripts/calendari.js [part/parts] [data]. Les tasses retallades són a TASSES (scripts/3d/fotos.py amb RETALL=1).
const fs = require('fs'), path = require('path');
const CAL = require('../data/calendari'), CAT = Object.fromEntries(require('../data/catalog.json').map((p) => [p.slug, p])), site = require('../data/site.json');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'para-muse/elglopet');
const net = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const nom = (p) => net(p.tipus === 'endevina' ? p.paraula : p.tipus === 'llista' ? p.titol.split(' ').slice(0, 5).join(' ') : p.tassa || p.portada);
const carpeta = (p) => path.join(OUT, `${p.data}_${p.hora.replace(':', '')}_${p.tipus}-${nom(p)}`);
module.exports = { CAL, CAT, carpeta };
if (require.main !== module) return;

const { chromium } = require('playwright');
const TASSES = process.env.TASSES || path.join(ROOT, 'para-muse/.tasses');
const uri = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`;
const font = (n) => uri(path.join(ROOT, `assets/fonts/${n}.woff2`), 'font/woff2');
const tassa = (slug, cara = 'front') => uri(path.join(TASSES, `${slug}/${CAT[slug].defaultColor}-${cara}.webp`), 'image/webp');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const LOGO = uri(path.join(ROOT, 'assets/brand/el-glopet-logo.svg'), 'image/svg+xml'), LOGO_CLAR = uri(path.join(ROOT, 'assets/brand/el-glopet-logo-light.svg'), 'image/svg+xml');
// fons, text, accent, logo
const P = { crema: ['#F4EFE6', '#292823', '#9C5640', LOGO], terra: ['#B66F54', '#FFFEFC', '#F9E4D6', LOGO_CLAR], sage: ['#C5CDB8', '#292823', '#7A3B26', LOGO], tinta: ['#292823', '#FFFEFC', '#E3A58B', LOGO_CLAR], rosat: ['#F3E2D9', '#292823', '#9C5640', LOGO] };
const RONDA = ['terra', 'crema', 'sage', 'tinta', 'rosat'];
const CSS = `
@font-face{font-family:Lora;src:url(${font('lora')});font-weight:400 700}
@font-face{font-family:Lora;src:url(${font('lora-ext')});font-weight:400 700;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF}
@font-face{font-family:Lora;src:url(${font('lora-italic')});font-style:italic;font-weight:400 700}
@font-face{font-family:Inter;src:url(${font('inter')});font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1350px;overflow:hidden}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;background:var(--f);color:var(--t);font:400 42px/1.45 Inter;padding:96px 88px}
.g{font-family:Lora;font-weight:500;letter-spacing:-.015em;line-height:1.12;text-wrap:balance}.g i,.g em{color:var(--a)}
.logo{position:absolute;left:88px;bottom:72px;height:54px}.dir{position:absolute;right:88px;bottom:76px;font:500 34px/1.3 Inter}
.t{position:absolute}.def{margin-top:56px;border-top:3px solid var(--t);padding-top:44px}.def p{display:grid;grid-template-columns:64px 1fr;margin-bottom:34px;font-size:46px;line-height:1.4}.def b{font:500 52px/1.2 Lora;color:var(--a)}
.op{display:grid;gap:24px;margin-top:64px}.op div{display:grid;grid-template-columns:104px 1fr;align-items:center;background:#FFFEFC;color:#292823;border-radius:28px;padding:30px 36px 30px 16px;font-size:46px;line-height:1.25}.op b{font:500 68px/1 Lora;color:#9C5640;text-align:center}.op .no{opacity:.42}.op .si{outline:6px solid #9C5640}
s{text-decoration-thickness:5px;text-decoration-color:var(--a);opacity:.6}
`;
const full = (k, h) => `<div class="s" style="--f:${P[k][0]};--t:${P[k][1]};--a:${P[k][2]}">${h}</div>`;
const logo = (k) => `<img class="logo" src="${P[k][3]}">`;
const img = (src, x, y, w) => `<img class="t" src="${src}" style="left:${x}px;top:${y}px;width:${w}px">`;
const cos = (s, max, min, w) => `<p class="g" data-cap="${w || 904}" data-max="${max}" data-min="${min}">${s}</p>`; // la mida s'ajusta al navegador
const { offers } = require('../data/site.json'); let preu; // les tasses en oferta no diuen el preu

function pagines(p, i) {
  const k = RONDA[i % RONDA.length], k2 = RONDA[(i + 1) % RONDA.length], c = CAT[p.tassa]; preu = offers.items[p.tassa] ? 'elglopet.com' : 'elglopet.com · 11,95 €';
  const foto = (kk, titol = '') => full(kk, `${titol ? `<div data-alt="250">${cos(titol, 84, 56)}</div>` : ''}${img(tassa(p.tassa), titol ? 60 : 0, titol ? 250 : 90, titol ? 1000 : 1110)}${logo(kk)}<p class="dir">${preu}</p>`);
  if (p.tipus === 'paraula') {
    const def = c.def1 ? [c.def1, c.def2] : null;
    return [
      full(k, `<div data-alt="900">${cos(p.ganxo.replace('una paraula catalana', '<em>una paraula catalana</em>').replace('una expressió catalana', '<em>una expressió catalana</em>'), 116, 80)}</div>${logo(k)}<p class="dir">Llisca →</p>`),
      full('crema', `<div data-alt="250">${cos(esc(c.name.toLowerCase()), 190, 90)}</div><p style="font-size:44px;color:var(--a);margin-top:14px">${esc(c.phonetic || '')}</p><div class="def">${def.map((d, n) => `<p><b>${n + 1}</b><span>${esc(d)}</span></p>`).join('')}</div>${logo('crema')}`),
      foto(k === 'rosat' ? 'sage' : 'rosat'),
      full(k, `<div data-alt="420">${cos(esc(p.final), 132, 84)}</div>${img(tassa(p.tassa, 'back'), 250, 440, 900)}${logo(k)}`),
    ];
  }
  if (p.tipus === 'frase') return [
    full(k, `<div data-alt="560">${cos(esc(p.frase), 92, 62)}<div style="height:26px"></div>${cos(`<em>${esc(p.cop)}</em>`, 124, 76)}</div>${img(tassa(p.tassa), 50, 640, 1010)}`),
    full(k2, `<div data-alt="240">${cos(esc(c.intro ? `${c.intro} ${c.name.toLowerCase()}` : c.name), 100, 60)}</div>${img(tassa(p.tassa, c.images.back ? 'back' : 'front'), 40, 270, 980)}${logo(k2)}<p class="dir">${preu}</p>`),
  ];
  if (p.tipus === 'llista') return [
    full(k, `<div data-alt="520">${cos(esc(p.titol), 124, 84)}</div>${img(tassa(p.tassa), 60, 590, 1010)}`),
    ...p.elements.map(([a, b], n) => { const kk = n % 2 ? k2 : 'crema'; return full(kk, p.compara
      ? `<div style="display:grid;height:100%;align-content:center;gap:40px;padding-bottom:90px"><p style="font-size:44px">En lloc de</p><div data-alt="300">${cos(`<s>${esc(a)}</s>`, 92, 60)}</div><p style="font-size:44px;margin-top:30px">digues</p><div data-alt="420">${cos(`<em>${esc(b)}</em>`, 140, 84)}</div></div>${logo(kk)}<p class="dir">${n + 1} de ${p.elements.length}</p>`
      : `<div style="display:grid;height:100%;align-content:center;gap:48px;padding-bottom:90px"><div data-alt="620">${cos(esc(a), 150, 92)}</div><p style="font-size:50px;line-height:1.4;max-width:20em">${esc(b)}</p></div>${logo(kk)}<p class="dir">${n + 1} de ${p.elements.length}</p>`); }),
    full(k, `<div data-alt="400">${cos(esc(p.final), 124, 80)}</div>${img(tassa(p.tassa, CAT[p.tassa].images.back ? 'back' : 'front'), 240, 460, 900)}${logo(k)}`),
  ];
  if (p.tipus === 'endevina') { const op = (r) => `<div class="op">${p.opcions.map((o, n) => `<div${r ? ` class="${n === p.bona ? 'si' : 'no'}"` : ''}><b>${'ABC'[n]}</b><span>${esc(o)}</span></div>`).join('')}</div>`; return [
    full(k, `<p style="font-size:50px">Què vol dir…</p><div data-alt="260" style="margin-top:20px">${cos(`${esc(p.paraula)}?`, 170, 90)}</div>${op()}${logo(k)}<p class="dir">Respon i llisca →</p>`),
    full(k, `<div data-alt="220">${cos(esc(p.paraula), 150, 90)}</div>${op(1)}<p style="font-size:44px;margin-top:56px">${esc(p.explica)}</p>${logo(k)}`),
    full('crema', `<div style="display:grid;height:100%;align-content:center;gap:48px;padding-bottom:90px"><div data-alt="560">${cos(esc(p.final), 160, 96)}</div><p style="font-size:48px;max-width:19em">28 paraules catalanes que es perden, amb el que volen dir, a elglopet.com</p></div>${logo('crema')}`),
  ]; }
}

(async () => {
  const [de, cada] = (process.argv[2] || '0/1').split('/').map(Number), sola = process.argv[3];
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await pg.setContent(`<style>${CSS}</style><div id="x"></div>`); await pg.evaluate(() => Promise.all(['500 20px Lora', 'italic 500 20px Lora', '400 20px Inter', '500 20px Inter'].map((f) => document.fonts.load(f, 'aàçl·ə'))));
  const L = CAL.map((p, i) => [p, i]).filter(([p]) => p.tipus !== 'reel' && (!sola || p.data === sola)).filter((_, i) => i % cada === de);
  for (const [p, i] of L) { const D = carpeta(p); fs.mkdirSync(D, { recursive: true }); const H = pagines(p, i);
    for (const [n, h] of H.entries()) {
      await pg.evaluate(async (h) => { const x = document.querySelector('#x'); x.innerHTML = h; await Promise.all([...x.querySelectorAll('img')].map((i) => i.decode()));
        // Cada bloc de text creix fins a omplir l'espai que té (data-alt), sense passar de data-max
        for (const d of x.querySelectorAll('[data-alt]')) { const T = [...d.querySelectorAll('[data-max]')]; for (let f = 1; f > .5; f -= .02) { T.forEach((e) => { e.style.fontSize = `${Math.max(+e.dataset.max * f, 40)}px`; }); if (d.scrollHeight <= +d.dataset.alt && T.every((e) => e.scrollWidth <= e.clientWidth + 1)) break; } } }, h);
      await pg.screenshot({ path: path.join(D, `${n + 1}.jpg`), quality: 90, type: 'jpeg' });
    } }
  await b.close(); console.log(L.length, 'publicacions');
})();
