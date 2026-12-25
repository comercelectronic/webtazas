// Peces comunes dels dibuixos de les tasses: colors, traç, ombres i formes que es repeteixen.
// Cada dibuix és un SVG de 900 x 600 punts (davant) o 420 x 260 (darrere) fet només amb aquestes peces,
// perquè totes les tasses semblin de la mateixa mà. Els munta scripts/estampes/render.js.
const INK = '#1f2733';
const TERRA = '#b4583f';
// [color, ombra]
const C = {
  verm: ['#e0534b', '#b93b3c'], salm: ['#f5b9a3', '#e2927c'], groc: ['#f9d374', '#e6ae48'], verd: ['#98cda3', '#68aa7c'], verdf: ['#6fb183', '#4a8b63'],
  blau: ['#a5cff0', '#74abdb'], blauf: ['#6d9fd0', '#4a7cb0'], marr: ['#cf9b63', '#a87444'], fusta: ['#e3bd8b', '#c4945c'], cafe: ['#8a5634', '#673c22'],
  crema: ['#fbf1de', '#ead7b6'], gris: ['#e6e3dc', '#c8c2b6'], grisf: ['#aeb3ba', '#878e98'], blanc: ['#ffffff', '#e2e7ee'], tar: ['#f4a154', '#d97c2d'],
  nit: ['#3b475c', '#29334a'], pell: ['#f7c6a6', '#e5a07c'], lila: ['#cdbbe6', '#a78fcb'], rosa: ['#f6b3c4', '#e0869f'],
};
const W = 9;
let n = 0;

const ell = (x, y, rx, ry = rx) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`;
const rec = (x, y, w, h, r = 0) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const pol = (...p) => 'M' + p.map((q) => q.join(' ')).join('L') + 'z';
const cord = (x, y, s) => { const p = (a, b) => `${(x + a * s).toFixed(1)} ${(y + b * s).toFixed(1)}`; return `M${p(0, .95)}C${p(-1.5, .05)} ${p(-1.08, -.88)} ${p(-.52, -.88)}C${p(-.24, -.88)} ${p(-.07, -.7)} ${p(0, -.48)}C${p(.07, -.7)} ${p(.24, -.88)} ${p(.52, -.88)}C${p(1.08, -.88)} ${p(1.5, .05)} ${p(0, .95)}z`; };
const nuv = (x, y, s) => `M${x - 1.5 * s} ${y + .8 * s}c${-.75 * s} 0 ${-.95 * s} ${-1.15 * s} ${-.1 * s} ${-1.25 * s}c${-.05 * s} ${-.95 * s} ${1.15 * s} ${-1.25 * s} ${1.5 * s} ${-.55 * s}c${.5 * s} ${-1 * s} ${2 * s} ${-.6 * s} ${1.75 * s} ${.5 * s}c${1 * s} ${-.05 * s} ${1 * s} ${1.3 * s} ${.1 * s} ${1.3 * s}z`;

/** Forma amb color, ombra a baix a la dreta i traç. `dins` va retallat a dins de la forma. */
function f(d, c, { dx = -14, dy = -12, w = W, dins = '', t = '', s = INK } = {}) {
  const [b, k] = C[c]; const i = `k${++n}`;
  return `<g${t ? ` transform="${t}"` : ''}><clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})"><path d="${d}" fill="${k}"/><path d="${d}" fill="${b}" transform="translate(${dx} ${dy})"/>${dins}</g>${w ? `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>` : ''}</g>`;
}
/** Línia. */
const l = (d, { c = INK, w = W, dash = '', o = 1 } = {}) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}${o < 1 ? ` opacity="${o}"` : ''}/>`;
/** Taca de color sense traç. */
const p = (d, c, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
const g = (t, ...x) => `<g transform="${t}">${x.join('')}</g>`;
const llum = (d, w = 8, o = .8) => l(d, { c: '#fff', w, o });
const terra = (x, y, rx, ry = rx * .09) => p(ell(x, y, rx, ry), '#e9dfd2');
const txt = (s, x, y, m, { c = INK, b = 0, i = 0, anc = 'middle', fam = 'Lora' } = {}) => `<text x="${x}" y="${y}" font-size="${m}" text-anchor="${anc}" fill="${c}" font-family="${fam}" font-weight="${b ? 600 : 400}"${i ? ' font-style="italic"' : ''}>${s}</text>`;

const cor = (x, y, s, { c = 'verm', w = W, t = '' } = {}) => (t ? `<g transform="${t}">` : '') + f(cord(x, y, s), c, { dx: -s * .2, dy: -s * .16, w }) + llum(`M${x - .72 * s} ${y - .12 * s}c${-.06 * s} ${-.28 * s} ${.06 * s} ${-.42 * s} ${.24 * s} ${-.46 * s}`, Math.max(4, s * .13)) + (t ? '</g>' : '');
const esp = (x, y, s, c = '#f6c453', w = 5) => { const q = .13 * s, r = .66 * s; return `<path d="M${x} ${y - s}Q${x + q} ${y - q} ${x + r} ${y}Q${x + q} ${y + q} ${x} ${y + s}Q${x - q} ${y + q} ${x - r} ${y}Q${x - q} ${y - q} ${x} ${y - s}z" fill="${c}" stroke="${INK}" stroke-width="${w}"/>`; };
const vapor = (x, y, h, c = '#b9b4aa', w = 8) => l(`M${x} ${y}c${-.28 * h} ${-.25 * h} ${.28 * h} ${-.5 * h} 0 ${-.75 * h}c${-.12 * h} ${-.12 * h} ${-.06 * h} ${-.2 * h} 0 ${-.25 * h}`, { c, w });
const raigs = (x, y, r1, r2, k = 12, { c = '#eda93f', w = 9, a0 = 0, a1 = 360 } = {}) => l(Array.from({ length: k }, (_, i) => { const a = (a0 + (a1 - a0) * i / (a1 - a0 === 360 ? k : k - 1)) * Math.PI / 180, R = i % 2 ? r2 : r1 + (r2 - r1) * .72; return `M${(x + r1 * Math.cos(a)).toFixed(1)} ${(y + r1 * Math.sin(a)).toFixed(1)}L${(x + R * Math.cos(a)).toFixed(1)} ${(y + R * Math.sin(a)).toFixed(1)}`; }).join(''), { c, w });
const sol = (x, y, r, o = {}) => (o.raigs === false ? '' : raigs(x, y, r * 1.28, r * 1.75, o.k || 12, { w: Math.max(6, r * .13), ...o })) + f(ell(x, y, r), 'groc', { dx: -r * .16, dy: -r * .14, w: o.w2 || W }) + llum(`M${x - .66 * r} ${y - .1 * r}a${.68 * r} ${.68 * r} 0 0 1 ${.42 * r} ${-.52 * r}`, r * .12);
const nuvol = (x, y, s, c = 'blanc', o = {}) => f(nuv(x, y, s), c, { dx: -s * .1, dy: -s * .2, ...o });
const ocell = (x, y, s, w = 6) => l(`M${x - s} ${y - .35 * s}q${.6 * s} ${-.35 * s} ${s} ${.35 * s}q${.4 * s} ${-.7 * s} ${s} ${-.35 * s}`, { w });
const gota = (x, y, s, c = 'blau', w = W) => f(`M${x} ${y - 1.35 * s}C${x + .5 * s} ${y - .6 * s} ${x + .9 * s} ${y - .2 * s} ${x + .9 * s} ${y + .25 * s}a${.9 * s} ${.9 * s} 0 0 1 ${-1.8 * s} 0C${x - .9 * s} ${y - .2 * s} ${x - .5 * s} ${y - .6 * s} ${x} ${y - 1.35 * s}z`, c, { dx: -s * .2, dy: -s * .16, w }) + llum(`M${x - .5 * s} ${y + .2 * s}a${.5 * s} ${.5 * s} 0 0 0 ${.28 * s} ${.48 * s}`, Math.max(3, s * .15));
const pluja = (L, s = 11) => L.map(([x, y, k = 1]) => p(`M${x + 6 * k} ${y - 2.2 * s * k}Q${x + s * k * 1.1} ${y - .1 * s * k} ${x} ${y + s * k}Q${x - s * k * 1.2} ${y + .3 * s * k} ${x + 6 * k} ${y - 2.2 * s * k}z`, '#7fb3e0')).join('');
/** Fulla de (x,y) cap a l'angle a. */
const fulla = (x, y, L, a, c = 'verd', w = 8) => g(`translate(${x} ${y}) rotate(${a})`, f(`M0 0C${.2 * L} ${-.42 * L} ${.75 * L} ${-.38 * L} ${L} 0C${.75 * L} ${.38 * L} ${.2 * L} ${.42 * L} 0 0z`, c, { dx: 0, dy: -L * .16, w }), l(`M${.1 * L} 0H${.72 * L}`, { w: w * .55 }));

// ---------- Cares ----------
const ull = (x, y, r) => p(ell(x, y, r, r * 1.12), INK) + p(ell(x - r * .3, y - r * .4, r * .34), '#fff');
const galtes = (x, y, d, r = 16) => p(ell(x - d, y, r, r * .72), '#ef8f7c', .6) + p(ell(x + d, y, r, r * .72), '#ef8f7c', .6);
const arc = (x, y, r, k = 1) => `M${x - r} ${y}q${r} ${k * r * 1.25} ${2 * r} 0`;
/** Cara: ulls ('punts','feliç','dorm','enfadat','mandra','girats'), boca ('somriu','riu','trista','o','plana','torta'). */
function cara(x, y, s, { ulls = 'punts', boca = 'somriu', g: ga = true, w = 8, sep = 1 } = {}) {
  const d = s * .5 * sep; let o = '';
  if (ulls === 'punts') o += ull(x - d, y, s * .12) + ull(x + d, y, s * .12);
  if (ulls === 'feliç') o += l(arc(x - d, y + s * .05, s * .16, -1) + arc(x + d, y + s * .05, s * .16, -1), { w });
  if (ulls === 'dorm') o += l(arc(x - d, y - s * .02, s * .17) + arc(x + d, y - s * .02, s * .17), { w });
  if (ulls === 'enfadat') o += ull(x - d, y + s * .04, s * .12) + ull(x + d, y + s * .04, s * .12) + l(`M${x - d - s * .24} ${y - s * .3}l${s * .42} ${s * .2}M${x + d + s * .24} ${y - s * .3}l${-s * .42} ${s * .2}`, { w: w * 1.25 });
  if (ulls === 'mandra') for (const k of [-1, 1]) o += p(ell(x + k * d, y, s * .2), '#fff') + p(ell(x + k * d, y + s * .06, s * .1), INK) + p(`M${x + k * d - s * .24} ${y - s * .24}h${s * .48}v${s * .22}h${-s * .48}z`, 'currentColor') + l(ell(x + k * d, y, s * .2) + `M${x + k * d - s * .2} ${y - s * .02}h${s * .4}`, { w: w * .8 });
  if (ulls === 'girats') o += p(ell(x - d, y, s * .27), '#fff') + p(ell(x + d, y, s * .22), '#fff') + l(ell(x - d, y, s * .27) + ell(x + d, y, s * .22), { w: w * .85 }) + p(ell(x - d + s * .08, y - s * .06, s * .1), INK) + p(ell(x + d - s * .06, y + s * .07, s * .09), INK);
  const by = y + s * .36;
  if (boca === 'somriu') o += l(arc(x, by, s * .2), { w });
  if (boca === 'riu') o += f(`M${x - s * .26} ${by - s * .04}h${s * .52}q${-s * .03} ${s * .34} ${-s * .26} ${s * .34}q${-s * .23} 0 ${-s * .26} ${-s * .34}z`, 'verm', { dx: 0, dy: s * .16, w: w * .9 });
  if (boca === 'trista') o += l(arc(x, by + s * .16, s * .2, -1), { w });
  if (boca === 'o') o += p(ell(x, by + s * .08, s * .11, s * .14), INK);
  if (boca === 'plana') o += l(`M${x - s * .17} ${by + s * .06}h${s * .34}`, { w });
  if (boca === 'torta') o += l(`M${x - s * .2} ${by + s * .1}q${s * .12} ${-s * .12} ${s * .2} 0t${s * .2} ${-s * .04}`, { w });
  if (ga) o += galtes(x, y + s * .24, s * .82, s * .15);
  return o;
}

// ---------- Objectes que surten a més d'una tassa ----------
/** Tassa vista de front amb la boca ovalada; (x, y) és el centre de la boca. */
function tassa(x, y, w, h, c = 'blanc', { nansa = 1, liquid = 'cafe', dins = '' } = {}) {
  const r = w / 2, e = r * .2, nx = x + nansa * r * .93;
  return l(`M${nx} ${y + h * .24}c${nansa * w * .42} ${-h * .1} ${nansa * w * .44} ${h * .58} ${-nansa * w * .03} ${h * .5}`, { w: w * .17 + 14 }) + l(`M${nx} ${y + h * .24}c${nansa * w * .42} ${-h * .1} ${nansa * w * .44} ${h * .58} ${-nansa * w * .03} ${h * .5}`, { w: w * .17 - 4, c: C[c][0] }) +
    f(`M${x - r} ${y}L${x - r * .9} ${y + h - 26}q${r * .04} ${26 + e * .7} ${r * .9} ${26 + e * .7}t${r * .9} ${-26 - e * .7}L${x + r} ${y}z`, c, { dx: -w * .12, dy: 0, dins }) + f(ell(x, y, r, e), c, { dx: 0, dy: 0 }) +
    (liquid ? f(ell(x, y + e * .22, r * .82, e * .66), liquid, { dx: 0, dy: e * .35, w: 6 }) : '') + llum(`M${x - r * .76} ${y + h * .28}l${r * .05} ${h * .34}`, w * .05);
}
/** Bafarada amb la punta cap a (px, py). */
const bafarada = (x, y, w, h, px, py, c = 'crema', r = 34) => { const b = x + Math.min(Math.max(px - x, r + 8), w - r - 58); const dalt = py < y; const yy = dalt ? y : y + h;
  const d = dalt ? `M${x + r} ${y}H${b}L${px} ${py}L${b + 50} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}H${x + r}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`
    : `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}H${b + 50}L${px} ${py}L${b} ${yy}H${x + r}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`; return f(d, c, { dx: -8, dy: -9 }); };
const corona = (x, y, s, t = '') => (t ? `<g transform="${t}">` : '') + f(`M${x - s} ${y}L${x - 1.12 * s} ${y - .95 * s}L${x - .5 * s} ${y - .42 * s}L${x} ${y - 1.2 * s}L${x + .5 * s} ${y - .42 * s}L${x + 1.12 * s} ${y - .95 * s}L${x + s} ${y}z`, 'groc', { dx: -s * .1, dy: -s * .14 }) + [[-1.12, -1], [0, -1.25], [1.12, -1]].map(([a, b]) => f(ell(x + a * s, y + b * s, s * .13), 'verm', { dx: -3, dy: -3, w: 7 })).join('') + f(rec(x - 1.03 * s, y - .06 * s, 2.06 * s, .3 * s, s * .06), 'tar', { dx: 0, dy: -s * .1 }) + (t ? '</g>' : '');
const ullOmbra = (x, y, s) => f(`M${x - s} ${y - .3 * s}h${2 * s}c${.02 * s} ${.55 * s} ${-.16 * s} ${.78 * s} ${-.46 * s} ${.78 * s}c${-.3 * s} 0 ${-.42 * s} ${-.26 * s} ${-.47 * s} ${-.58 * s}h${-.14 * s}c${-.05 * s} ${.32 * s} ${-.17 * s} ${.58 * s} ${-.47 * s} ${.58 * s}c${-.3 * s} 0 ${-.48 * s} ${-.23 * s} ${-.46 * s} ${-.78 * s}z`, 'nit', { dx: 0, dy: -s * .12 }) + llum(`M${x - .72 * s} ${y - .06 * s}l${.18 * s} ${.22 * s}M${x + .32 * s} ${y - .06 * s}l${.18 * s} ${.22 * s}`, s * .07, .7);
const moneda = (x, y, r, t = '€') => f(ell(x, y, r), 'groc', { dx: -r * .16, dy: -r * .14 }) + l(ell(x, y, r * .72), { w: 5, c: '#c98f2c' }) + txt(t, x, y + r * .34, r, { b: 1, c: '#a56f1c' });

module.exports = { INK, TERRA, C, W, ell, rec, pol, cord, nuv, f, l, p, g, llum, terra, txt, cor, esp, vapor, raigs, sol, nuvol, ocell, gota, pluja, fulla, ull, galtes, arc, cara, tassa, bafarada, corona, ullOmbra, moneda };
