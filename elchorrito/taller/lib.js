// Utilidades de dibujo. Cada cara de la taza es un lienzo de 900 × 900 (90 × 90 mm).
let n = 0;
const F = { D: 'Dela', A: 'Anton', C: 'CaveatBrush', P: 'Pacifico', G: 'Alfa', B: 'Abril', X: 'Press', E: 'Elite', L: 'Limelight', S: 'Shrikhand', F: 'Fredoka', U: 'Bungee', M: 'SpaceMono', K: 'Chango', I: 'SerifI', J: 'Barlow', T: 'Titan', H: 'Figtree', R: 'Rye' };
// Texto centrado. o.fit = ancho exacto; o.max = ancho máximo; o.a = atributos extra.
const t = (s, x, y, z, f, c, o = {}) => `<text x="${x}" y="${y}" font-size="${z}" font-family="${F[f]}" fill="${c}" text-anchor="${o.an || 'middle'}"${o.fit ? ` data-fit="${o.fit}"` : ''}${o.max ? ` data-max="${o.max}"` : ''} ${o.a || ''}>${s}</text>`;
// Texto en arco: por arriba del círculo, o por abajo con o.down.
const arc = (s, cx, cy, r, z, f, c, o = {}) => { const id = `p${++n}`; return `<path id="${id}" fill="none" d="${o.down ? `M${cx - r} ${cy}A${r} ${r} 0 0 0 ${cx + r} ${cy}` : `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`}"/><text font-size="${z}" font-family="${F[f]}" fill="${c}" text-anchor="middle" ${o.a || ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
const p = (d, f = 'none', s = 'none', w = 0, a = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const c = (x, y, r, f = 'none', s = 'none', w = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const e = (x, y, rx, ry, f = 'none', s = 'none', w = 0, a = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}" ${a}/>`;
const r = (x, y, w, h, f = 'none', rx = 0, s = 'none', sw = 0, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${a}/>`;
const g = (tr, ...k) => `<g transform="${tr}">${k.join('')}</g>`;
const rep = (k, fn) => Array.from({ length: k }, (_, i) => fn(i)).join('');
const heart = (x, y, s, f, st = 'none', w = 0) => g(`translate(${x} ${y}) scale(${s})`, p('M0 30C-60 -10 -45 -50 -20 -50C-8 -50 0 -40 0 -32C0 -40 8 -50 20 -50C45 -50 60 -10 0 30Z', f, st, w / s));
const star = (x, y, R, f, k = 5, q = 0.42, st = 'none', w = 0) => p('M' + rep(k * 2, (i) => { const a = -Math.PI / 2 + i * Math.PI / k, q2 = i % 2 ? R * q : R; return `${i ? 'L' : ''}${(x + Math.cos(a) * q2).toFixed(1)} ${(y + Math.sin(a) * q2).toFixed(1)}`; }) + 'Z', f, st, w);
const rays = (x, y, r1, r2, k, w, col, off = 0) => rep(k, (i) => { const a = off + i * 2 * Math.PI / k; return p(`M${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}L${(x + Math.cos(a) * r2).toFixed(1)} ${(y + Math.sin(a) * r2).toFixed(1)}`, 'none', col, w); });
const steam = (x, y, s, col, w = 10) => g(`translate(${x} ${y}) scale(${s})`, p('M-40 0c-25-30 25-45 0-80M0 0c-25-35 25-55 0-100M40 0c-25-30 25-45 0-80', 'none', col, w));
// Taza dibujada (centro del borde superior en 0,0).
const cup = (x, y, s, f, st, w, liq = '#5a2a18') => g(`translate(${x} ${y}) scale(${s})`, p('M100 30C190 10 190 130 88 125', 'none', st, w * 2.6 + 10), p('M100 30C190 10 190 130 88 125', 'none', f, 12), p('M-110 0C-110 110-90 180-60 180L60 180C90 180 110 110 110 0Z', f, st, w), e(0, 0, 110, 24, liq, st, w));
module.exports = { t, arc, p, c, e, r, g, rep, heart, star, rays, steam, cup };
