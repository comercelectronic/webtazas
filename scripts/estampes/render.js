// Munta els estampats de les tasses de paraules: dibuix (davant.js, darrere.js) i text de data/catalog.json.
//
//   node scripts/estampes/render.js            totes, a images/estampes/<tassa>-a.webp i -b.webp (10 x 9 cm, 1400 x 1260)
//   node scripts/estampes/render.js niu caliu  només aquestes
//   IMPREMTA=<carpeta> node scripts/estampes/render.js   a més, PNG transparents al doble de mida (710 ppp) per imprimir
//
// Les frases fetes (personatges) no surten d'aquí: són il·lustracions a part.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
const ROOT = path.join(__dirname, '../..');
const { INK, TERRA, C } = require('./base');
const DAVANT = require('./davant').D;
const DARRERE = fs.existsSync(path.join(__dirname, 'darrere.js')) ? require('./darrere').D : {};
const CAT = require('../../data/catalog.json');
const OUT = process.env.SORTIDA || path.join(ROOT, 'images/estampes');
const b64 = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'assets/fonts', f)).toString('base64')}`;
const CSS = `@font-face{font-family:Lora;src:url(${b64('lora.woff2')});font-weight:400 700}@font-face{font-family:Lora;font-style:italic;src:url(${b64('lora-italic.woff2')});font-weight:400 700}
@font-face{font-family:LoraX;src:url(${b64('lora-ext.woff2')});font-weight:400 700}@font-face{font-family:Inter;src:url(${b64('inter.woff2')});font-weight:100 900}
@font-face{font-family:AFI;src:local('Inter'),local('Inter Regular'),local('Noto Sans'),local('DejaVu Sans')}
html,body{margin:0;background:transparent}svg{display:block;font-family:Lora,LoraX}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const minus = (p) => (p.slug === 'dr-lactasa' ? p.name : p.name[0].toLowerCase() + p.name.slice(1));
const T = (s, x, y, m, o = {}) => `<text x="${x}" y="${y}" font-size="${m}" text-anchor="${o.anc || 'middle'}" fill="${o.c || INK}"${o.i ? ' font-style="italic"' : ''}${o.fam ? ` font-family="${o.fam}"` : ''}${o.b ? ` font-weight="${o.b}"` : ''}${o.max ? ` data-max="${o.max}"` : ''}${o.id ? ` data-id="${o.id}"` : ''}>${esc(s)}</text>`;

/** Davant: dibuix, entrada en cursiva, paraula gran i peu. */
const TEXT = require('./textos');
function davant(p) {
  const t = TEXT.davant(p, minus); const dib = `<g fill="none" stroke-linecap="round" stroke-linejoin="round" color="#fff" transform="translate(${t.dib || '250 14'})${t.esc ? ` scale(${t.esc})` : ''}">${DAVANT[p.slug]()}</g>`;
  return dib + t.linies.map((x) => T(...x)).join('');
}
function darrere(p) {
  const t = TEXT.darrere(p, minus);
  const c = { vermell: 'verm', taronja: 'tar', groc: 'groc', 'verd-llima': 'verd', verd: 'verd', 'blau-cel': 'blau', blau: 'blauf', rosa: 'rosa', negre: 'grisf' }[p.defaultColor];
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round" color="#fff" transform="translate(427 -40) scale(1.3)">${DARRERE[p.slug]()}</g>` + `<g data-entrada="${esc(JSON.stringify({ ...t, color: C[c][1] })).replace(/"/g, '&quot;')}"></g>`;
}

// Al navegador: encaixa cada línia a l'amplada i reparteix el text de les definicions.
function compon() {
  const NS = 'http://www.w3.org/2000/svg';
  let puja = 0;   // quan una línia s'encongeix, la resta puja perquè no hi quedi un forat
  document.querySelectorAll('text[data-max]').forEach((t) => { const w = t.getComputedTextLength(), m = +t.dataset.max, m0 = +t.getAttribute('font-size'); if (w > m) { t.setAttribute('font-size', (m0 * m / w).toFixed(1)); puja += m0 * (1 - m / w) * .72; } t.setAttribute('y', +t.getAttribute('y') - puja); });
  document.querySelectorAll('[data-entrada]').forEach((G) => {
    const e = JSON.parse(G.dataset.entrada), L = 80, R = 1320; const INK = '#1f2733', TERRA = '#b4583f';
    const txt = (s, x, y, m, o = {}) => { const t = document.createElementNS(NS, 'text'); t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', m); t.setAttribute('fill', o.c || INK); if (o.i) t.setAttribute('font-style', 'italic'); if (o.fam) t.setAttribute('font-family', o.fam); t.textContent = s; G.appendChild(t); return t; };
    let y = 440; let par = txt(e.word, L, y, 168); let wp = par.getComputedTextLength();
    const fon = e.ipa ? txt(e.ipa, 0, 0, 46, { fam: 'AFI', c: '#4b5361' }) : null, cat = txt(e.cat, 0, 0, 48, { i: 1, c: '#4b5361' });
    const wf = fon ? fon.getComputedTextLength() + 18 : 0, wc = cat.getComputedTextLength(); let xf = L + wp + 34;
    if (xf + wf + wc > R) { if (L + wp > R) { par.setAttribute('font-size', (168 * (R - L) / wp).toFixed(1)); } xf = L; y += /[gjpqyç]/.test(e.word) ? 100 : 80; }
    if (fon) { fon.setAttribute('x', xf); fon.setAttribute('y', y); } cat.setAttribute('x', xf + wf); cat.setAttribute('y', y);
    y += y > 440 ? 40 : /[gjpqyç]/.test(e.word) ? 62 : 48; const r = document.createElementNS(NS, 'path'); r.setAttribute('d', `M${L} ${y}H${R}`); r.setAttribute('stroke', e.color); r.setAttribute('stroke-width', 7); r.setAttribute('stroke-linecap', 'round'); G.appendChild(r); y += 92;
    const mida = txt('', 0, 0, 56, { fam: 'Inter' }), ampla = (t) => { mida.textContent = t; return mida.getComputedTextLength(); };
    const parteix = (d, max) => { const o = []; let li = ''; for (const w of d.split(' ')) { const t = li ? li + ' ' + w : w; if (li && ampla(t) > max) { o.push(li); li = w; } else li = t; } return o.concat(li); };
    [e.def1, e.def2].forEach((d, i) => {
      let max = R - L - 78, L1 = parteix(d, max); const N = L1.length;   // línies equilibrades: cap paraula sola a l'última
      while (N > 1 && max > 500) { const t = parteix(d, max - 20); if (t.length > N) break; max -= 20; L1 = t; }
      txt(`${i + 1}.`, L, y, 60, { c: TERRA }); L1.forEach((x, k) => { if (k) y += 74; txt(x, L + 78, y, 56, { fam: 'Inter' }); }); y += 104;
    }); mida.remove();
  });
  // Centra el conjunt en alçada (el dibuix i el text junts).
  document.querySelectorAll('svg').forEach((s) => { const g = s.firstElementChild, b = g.getBBox(); g.setAttribute('transform', `translate(0 ${((1260 - b.height) / 2 - b.y).toFixed(1)})`); s.dataset.caixa = [b.x, b.y, b.width, b.height].map(Math.round).join(' '); });
}

(async () => {
  const vol = process.argv.slice(2); const feines = [], fets = []; const TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'estampes-'));
  for (const p of CAT) { if (vol.length && !vol.includes(p.slug)) continue; if (DAVANT[p.slug]) feines.push([p, 'a']); if (DARRERE[p.slug]) feines.push([p, 'b']); }
  const b = await chromium.launch(); const k = process.env.IMPREMTA ? 2 : 1; if (k === 2) fs.mkdirSync(process.env.IMPREMTA, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
  await Promise.all([0, 1, 2].map(async () => {
    const ctx = await b.newContext({ viewport: { width: 1400, height: 1260 }, deviceScaleFactor: k }); const pg = await ctx.newPage(); pg.on('pageerror', (e) => console.error('ERR', e.message));
    await pg.setContent(`<style>${CSS}</style><div></div>`); await pg.evaluate(() => Promise.all(['400 40px Lora', 'italic 400 40px Lora', '600 40px Lora', '400 40px Inter', '400 40px LoraX', '400 40px AFI'].map((f) => document.fonts.load(f, 'aəʎ'))));
    for (let x; (x = feines.shift());) {
      const [p, cara] = x; const cos = cara === 'a' ? davant(p) : darrere(p);
      await pg.evaluate((h) => { document.querySelector('div').innerHTML = h; }, `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1260" viewBox="0 0 1400 1260"><g>${cos}</g></svg>`); await pg.evaluate(compon);
      const caixa = await pg.evaluate(() => document.querySelector('svg').dataset.caixa); const [bx, , bw, bh] = caixa.split(' ').map(Number); if (bx < 30 || bx + bw > 1370 || bh > 1230) console.log('surt', p.slug, cara, caixa);
      const nom = `${p.slug}-${cara}`; await pg.screenshot({ omitBackground: true, type: 'png', path: path.join(k === 2 ? process.env.IMPREMTA : TMP, `${nom}.png`) }); fets.push(nom);
    }
  })); await b.close();
  if (k === 1) { execFileSync(process.env.PY || 'python3', ['-c', `import sys
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
a,b=sys.argv[1:3]
list(ThreadPoolExecutor(3).map(lambda n:Image.open(f'{a}/{n}.png').save(f'{b}/{n}.webp',quality=92,method=5),sys.argv[3:]))`, TMP, OUT, ...fets]); fs.rmSync(TMP, { recursive: true }); }
  console.log(`✔ ${fets.length} estampats`);
})().catch((e) => { console.error(e); process.exit(1); });
