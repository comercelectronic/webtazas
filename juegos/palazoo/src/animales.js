/* Los ocho personajes: cuerpo, cara, ropa y esqueleto. Miran hacia +z; la pala va en la mano de -x. */
import * as THREE from 'three';
import { makePala } from './palas.js';
import { Clay, clayMat, furMesh } from './arcilla.js';

const two = (f) => { f(1, 'L'); f(-1, 'R'); }, INK = '#171826', WHITE = '#f4f5fa';
/** Esqueleto común y extremidades. */
function biped(C, o) {
  const { hip, hx, leg, legR, foot, sh, arm, armR, hand, chest, neck, col } = o;
  C.bone('hips', null, [0, hip, 0]).bone('chest', 'hips', [0, chest, 0]).bone('head', 'chest', [0, neck, o.nz || 0]);
  two((s, n) => {
    const S = [s * sh[0], sh[1], sh[2] || 0], d = [s * .5, -.866, 0], E = S.map((v, i) => v + d[i] * arm[0]), H = E.map((v, i) => v + d[i] * arm[1]), on = (P, q, l) => P.map((v, i) => v + d[i] * l * q);
    C.bone('ua' + n, 'chest', S).bone('fa' + n, 'ua' + n, E).bone('ha' + n, 'fa' + n, H);
    C.cap('ua' + n, col.arm, S, E, armR[0], armR[1], o.ak || .05, 'arm').cap('fa' + n, col.fore || col.arm, E, H, armR[1], armR[2], .025, 'fore');
    if (o.long) C.cap('fa' + n, col.arm, E, on(H, -.02, 1), armR[1] * 1.02, armR[2] * 1.42, .02, 'arm').cap('fa' + n, col.cuff || INK, on(H, -.035, 1), on(H, .012, 1), armR[2] * 1.2, armR[2] * 1.16, .006, 'cuff');
    if (o.band) C.cap('fa' + n, o.band, on(E, arm[1] * .5, 1), on(E, arm[1] * .86, 1), armR[2] * 1.22, armR[2] * 1.2, .006, 'band');
    { const P = H.map((v, i) => v + d[i] * hand * .5), N = [-s * .866, -.5, 0], hp = (u, v, z) => [P[0] + d[0] * hand * u + N[0] * hand * v, P[1] + d[1] * hand * u + N[1] * hand * v, P[2] + hand * z]; C.ell('ha' + n, col.hand, P, [hand * .9, hand * .9, hand * .98], .025, 'hand'); for (const q of [-1, 0, 1]) C.cap('ha' + n, col.fing || col.hand, hp(.62, -.42, q * .6), hp(.62, .42, q * .6), hand * .33, hand * .31, .012, 'fing'); C.cap('ha' + n, col.fing || col.hand, hp(-.1, .62, .55), hp(.42, .78, .3), hand * .32, hand * .27, .015, 'fing'); }
    const T = [s * hx, hip, 0], K = [s * hx, hip - leg[0], .012], A = [s * hx, hip - leg[0] - leg[1], 0]; C.bone('th' + n, 'hips', T).bone('sh' + n, 'th' + n, K).bone('ft' + n, 'sh' + n, A);
    C.cap('th' + n, col.leg, T, K, legR[0], legR[1], .045, 'leg'); const cut = o.shorts ? .1 : 1; C.cap('sh' + n, o.shorts ? col.shin : col.leg, K, A, legR[1] * (o.shorts ? .8 : 1), legR[2], .025, o.shorts ? 'shin' : 'leg'); if (cut < 1) C.cap('sh' + n, col.leg, [K[0], K[1] + .06, K[2]], [K[0], K[1] - cut * .5, K[2]], legR[1] * 1.02, legR[1] * 1.2, .01, 'leg');
    else { C.tor('sh' + n, col.leg, [A[0], A[1] + .07, A[2]], [legR[2] * .95, legR[2]], .024, .012, 'leg').tor('sh' + n, col.leg, [A[0], A[1] + .125, A[2] + .004], [legR[2] * 1.02, legR[2] * 1.02], .02, .012, 'leg', [.18, 0, s * .12]); }
    if (o.cargo) C.rbox('th' + n, col.leg, [T[0] + s * legR[0] * .92, hip - leg[0] * .72, 0], [.024, .075, .06], .014, .006, 'bolsa', [0, 0, s * -.05]).rbox('th' + n, col.leg, [T[0] + s * legR[0] * .98, hip - leg[0] * .55, 0], [.026, .022, .064], .012, .004, 'bolsa', [0, 0, s * -.05]);
    // Zapatilla: suela gruesa, caña, lengüeta y puntera
    const X = A[0] + s * .012, [fw, fh, fl] = foot, zf = fl * .36; C.rbox('ft' + n, col.sole || WHITE, [X, fh * .36, zf], [fw * 1.12, fh * .4, fl * 1.1], fh * .34, .004, 'sole').ell('ft' + n, col.foot, [X, fh * .82, zf + fl * .12], [fw, fh * .74, fl * .92], .012, 'foot').cap('ft' + n, col.foot, [A[0], fh * .9, 0], [A[0], A[1] + .06, -.012], fw * .86, legR[2] * 1.12, .03, 'foot').rbox('ft' + n, col.sole || WHITE, [X, fh * 1.5, zf * .75], [fw * .46, fh * .34, fl * .36], .02, .01, 'lace', [.45, 0, 0]); for (let i = 0; i < 4; i++) C.cap('ft' + n, INK, [X - fw * .5, fh * (1.98 - i * .17), zf * (.42 + i * .36)], [X + fw * .5, fh * (1.98 - i * .17), zf * (.42 + i * .36)], .0085, .0085, .002, 'cordon');
  });
  C.o = o; C.paint(o.toe || INK, (x, y, z, t) => (t === 'sole' ? y - foot[1] * .16 : t === 'foot' && y > foot[1] * .7 ? Math.max(Math.abs((z - foot[2] * .2) * .8 + (y - foot[1]) * .9) - .011, foot[0] * .72 - Math.abs(Math.abs(x) - hx)) : 1)).paint(o.toe || INK, (x, y, z, t) => (t === 'foot' ? Math.min(foot[2] * .98 - z, Math.abs(z - foot[2] * .02 + (y - .1) * .8) - .018) : 1), .004);
}
const eye = (C, x, y, z, r, o = {}) => C.extra.push({ t: 'eyes', x, y, z, r, ...o });
const nose = (C, c, r, col = '#14121a') => C.extra.push({ t: 'gloss', c, r, col });
/** Mechón: cuerno de pelo de a a b. */
const tuft = (C, col, a, b, r, k = .02, tag = 'hair', bone = 'head') => C.cap(bone, col, a, b, r, .006, k, tag);
/** Torso con sudadera: cintura, bolsillo, cordones y capucha caída. */
function hoodie(C, y0, y1, w, d, o = {}) {
  const c = o.col || 'T', m = (y0 + y1) / 2; C.ell('chest', c, [0, m + .07, 0], [w, (y1 - y0) * .58, d], .05, 'torso').rbox('chest', c, [0, y0 + .09, .003], [w * .86, .1, d * .9], .08, .05, 'torso').tor('hips', o.hem || INK, [0, y0 - .012, .004], [w * .74, d * .8], .03, .012, 'hem');
  if (!o.nopocket) { C.rbox('chest', c, [0, y0 + .1, d * .8], [w * .56, .062, .04], .026, .004, 'pocket', [-.06, 0, 0]); }
  C.tor('chest', c, [0, y1 + .012, -.03], [w * .56, d * .78], .052, .015, 'hood', [.34, 0, 0]).ell('chest', c, [0, y1 - .02, -d * 1.0], [w * .62, .1, .085], .04, 'hood'); two((q) => C.extra.push({ t: 'cord', a: [q * .052, y1 - .02], b: [q * .066, y1 - .2] }));
}
/** Raya del pantalón, por fuera y un poco hacia delante para que se vea de frente. */
const stripe = (C, col, hx, w = .012) => C.paint(col, (x, y, z, t) => (t === 'leg' ? Math.abs((Math.abs(x) - hx) * .62 - z * .78) - w + (Math.abs(x) < hx ? 1 : 0) : 1));
/** Dorsal en la espalda, con cifras cuadradas e inclinadas. */
const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
function dorsal(C, txt, y0, h, col = WHITE, tags = ['torso']) {
  const w = h * .58, t = h * .125, gap = h * .24, L = txt.length, X = (i) => (i - (L - 1) / 2) * (w + gap), R = (u, v, a, b, c, d) => Math.max(Math.abs(u - a) - c, Math.abs(v - b) - d), S = { a: [0, h / 2 - t / 2, w / 2, t / 1.6], g: [0, 0, w / 2, t / 1.6], d: [0, -h / 2 + t / 2, w / 2, t / 1.6], f: [-w / 2 + t / 2, h / 4, t / 1.6, h / 4], b: [w / 2 - t / 2, h / 4, t / 1.6, h / 4], e: [-w / 2 + t / 2, -h / 4, t / 1.6, h / 4], c: [w / 2 - t / 2, -h / 4, t / 1.6, h / 4] };
  C.paint(col, (x, y, z, k, n) => { if (z > -.03 || !tags.includes(k) || (n && n[2] > -.15)) return 1; const v = y - y0, u = -x - v * .16; let m = 1; for (let i = 0; i < L; i++) for (const q of SEG[+txt[i]]) m = Math.min(m, R(u - X(i), v, ...S[q])); return m; });
}
const sisa = (x, y, X, Y, a, b) => (Math.hypot((Math.abs(x) - X) / a, (y - Y) / b) - 1) * a;
const jogger = (C, hip, w, d, col) => C.ell('hips', col, [0, hip + .015, 0], [w, .125, d], .04, 'short');

export const LOOK = {
  zorro(C) {
    const f = '#f2641a', w = '#fff0dc', d = '#2b1712', p = '#1d1f33';
    biped(C, { hip: .84, hx: .098, leg: [.38, .37], legR: [.094, .072, .056], foot: [.076, .07, .15], sh: [.19, 1.33, -.005], arm: [.27, .25], armR: [.068, .058, .044], hand: .066, chest: 1.0, neck: 1.43, nz: .015, long: true, col: { arm: 'T', hand: d, fing: f, leg: p, foot: WHITE, cuff: INK, sole: WHITE }, toe: f });
    jogger(C, .84, .165, .125, p); hoodie(C, .93, 1.36, .195, .135); C.cap('head', w, [0, 1.36, .01], [0, 1.47, .03], .075, .08, .03, 'neck');
    C.ell('head', f, [0, 1.6, .02], [.158, .152, .165], .03, 'head').cap('head', f, [0, 1.6, .1], [0, 1.555, .275], .098, .046, .04, 'head').cap('head', w, [0, 1.525, .1], [0, 1.522, .262], .07, .036, .02, 'jaw'); two((s) => { C.rbox('head', f, [s * .07, 1.655, .14], [.06, .017, .04], .015, .025, 'brow', [.35, s * .25, s * .28]); tuft(C, w, [s * .1, 1.555, .05], [s * .235, 1.47, -.03], .062, .03, 'cheek'); tuft(C, w, [s * .1, 1.52, .04], [s * .18, 1.4, .0], .05, .03, 'cheek'); });
    two((s, n) => { C.bone('ear' + n, 'head', [s * .095, 1.71, -.01]).cap('ear' + n, f, [s * .092, 1.69, -.01], [s * .168, 1.95, -.045], .067, .01, .02, 'ear'); }); C.paint(d, (x, y, z, t) => (t === 'ear' ? 1.87 - y : 1)).paint(d, (x, y, z, t, n) => (t === 'ear' && n[2] > .5 && y < 1.86 && y > 1.73 ? Math.abs(Math.abs(x) - .1 - (y - 1.7) * .3) - .024 : 1));
    for (const [a, b, r] of [[[.0, 1.73, .06], [.12, 1.85, .13], .05], [[-.04, 1.73, .05], [.03, 1.89, .1], .052], [[.05, 1.72, .07], [.17, 1.77, .16], .044], [[-.05, 1.72, -.02], [-.04, 1.87, -.05], .05], [[0, 1.7, -.09], [0, 1.79, -.2], .055]]) tuft(C, '#ff8a2b', a, b, r, .018);
    C.paint(w, (x, y, z, t) => (t === 'head' && z > .1 ? y - 1.548 - Math.abs(x) * .55 : 1)); eye(C, .073, 1.61, .14, .042, { iris: '#22e08a', lid: '#c44a0e', tone: .46, tilt: .3 }); nose(C, [0, 1.575, .318], [.026, .02, .02]); C.extra.push({ t: 'mouth', y: 1.512, w: .058, skew: .009, fang: 1 }, { t: 'ring', on: 'earL', c: [.158, 1.8, -.012], r: .026, a: [0, .5, 0] });
    C.bone('tail1', 'hips', [0, .86, -.1]).bone('tail2', 'tail1', [0, .8, -.36]).bone('tail3', 'tail2', [0, .95, -.6]); C.chain(['tail1', 'tail2'], f, [[0, .86, -.09, .04], [0, .78, -.32, .1], [0, .92, -.56, .13]], .03, 'tail').cap('tail3', w, [0, .92, -.56], [0, 1.24, -.68], .124, .008, .03, 'tail');
    stripe(C, 'T', .1, .013); dorsal(C, '7', 1.11, .19);
  },
  lobo(C) {
    const f = '#5f6f92', l = '#e9eefb', d = '#2e3752', p = '#20222f';
    biped(C, { hip: .85, hx: .105, leg: [.385, .37], legR: [.1, .078, .066], foot: [.084, .08, .155], sh: [.225, 1.35, -.005], arm: [.28, .26], armR: [.076, .064, .054], hand: .073, chest: 1.0, neck: 1.46, nz: .015, long: true, cargo: true, col: { arm: p, hand: d, fing: f, leg: '#2b3148', foot: p, cuff: 'T', sole: '#ffffff' }, toe: '#5fd8ff' });
    jogger(C, .85, .18, .135, '#2b3148'); for (let i = 0; i < 5; i++) C.rbox('chest', 'T', [0, .972 + i * .087, .003], [[.2, .212, .222, .226, .19][i], .052, [.142, .152, .158, .154, .13][i]], .05, .006, 'vest'); C.paint(INK, (x, y, z, t) => (t === 'vest' && z > 0 ? Math.abs(x) - .011 : 1)); C.tor('chest', 'T', [0, 1.4, 0], [.125, .115], .05, .012, 'vest', [.16, 0, 0]); C.tor('hips', p, [0, .92, 0], [.17, .115], .026, .01, 'hem');
    C.ell('head', f, [0, 1.62, .015], [.168, .158, .172], .03, 'head').cap('head', f, [0, 1.63, .1], [0, 1.578, .3], .104, .052, .035, 'head').cap('head', l, [0, 1.54, .09], [0, 1.538, .285], .08, .043, .02, 'jaw'); two((s) => { C.rbox('head', d, [s * .074, 1.682, .145], [.066, .02, .042], .017, .02, 'brow', [.35, s * .25, s * .34]); tuft(C, l, [s * .11, 1.6, .03], [s * .27, 1.55, -.05], .068, .03, 'cheek'); tuft(C, f, [s * .1, 1.55, .0], [s * .24, 1.44, -.05], .062, .03, 'cheek'); tuft(C, l, [s * .07, 1.5, .04], [s * .13, 1.38, .06], .055, .03, 'cheek'); });
    two((s, n) => { C.bone('ear' + n, 'head', [s * .1, 1.73, -.01]).cap('ear' + n, f, [s * .096, 1.72, -.01], [s * .155, 1.94, -.05], .066, .01, .02, 'ear'); }); C.paint(d, (x, y, z, t, n) => (t === 'ear' && n[2] > .5 && y < 1.87 && y > 1.76 ? Math.abs(Math.abs(x) - .102 - (y - 1.73) * .27) - .025 : 1));
    for (const [a, b, r] of [[[0, 1.74, .05], [.0, 1.86, .06], .055], [[.03, 1.74, -.01], [.05, 1.88, -.06], .055], [[-.03, 1.74, -.02], [-.05, 1.87, -.09], .055], [[0, 1.7, -.1], [0, 1.8, -.24], .068], [[0, 1.62, -.13], [0, 1.65, -.3], .075], [[0, 1.52, -.11], [0, 1.47, -.27], .07]]) tuft(C, d, a, b, r, .02);
    C.paint(l, (x, y, z, t) => (t === 'head' && z > .08 ? y - 1.572 - Math.abs(x) * .62 : 1)).paint(l, (x, y, z, t) => (t === 'head' && z > .02 ? Math.hypot((x + .078) * 1.0 + (y - 1.62) * .3, 0) - .008 + (y > 1.73 || y < 1.545 ? 1 : 0) : 1)); eye(C, .076, 1.628, .145, .041, { iris: '#5fe6ff', lid: d, tone: .5, tilt: .36 }); nose(C, [0, 1.602, .35], [.03, .023, .021]); C.extra.push({ t: 'mouth', y: 1.528, w: .068, skew: -.02, fang: 1 });
    dorsal(C, '13', 1.15, .17, WHITE, ['vest']); C.bone('tail1', 'hips', [0, .88, -.12]).bone('tail2', 'tail1', [0, .78, -.32]).bone('tail3', 'tail2', [0, .7, -.52]); C.chain(['tail1', 'tail2'], f, [[0, .88, -.1, .05], [0, .76, -.3, .095], [0, .7, -.5, .1]], .03, 'tail').cap('tail3', l, [0, .7, -.5], [0, .82, -.78], .096, .008, .03, 'tail');
  },
  gorila(C) {
    const f = '#33394f', s = '#8c93a8', d = '#1d2133', p = '#16182a';
    biped(C, { hip: .74, hx: .15, leg: [.32, .33], legR: [.13, .1, .078], foot: [.1, .08, .17], sh: [.37, 1.36, -.01], arm: [.35, .34], armR: [.132, .118, .1], hand: .108, chest: .92, neck: 1.46, nz: .06, shorts: true, band: 'T', ak: .09, col: { arm: f, hand: s, leg: p, shin: f, foot: 'T', sole: WHITE }, toe: p });
    C.ell('hips', p, [0, .79, 0], [.24, .15, .18], .05, 'short').ell('chest', 'T', [0, 1.02, .01], [.265, .2, .195], .07, 'torso').ell('chest', 'T', [0, 1.25, .015], [.345, .185, .215], .08, 'torso').ell('chest', f, [0, 1.4, -.05], [.27, .13, .15], .07, 'neck'); two((q) => C.ell('chest', 'T', [q * .13, 1.29, .13], [.145, .1, .1], .05, 'torso'));
    C.paint(f, (x, y, z, t) => (t === 'torso' ? Math.min(sisa(x, y, .37, 1.35, .2, .23), 1.365 - y + Math.abs(x) * .25) : 1));
    C.ell('head', f, [0, 1.6, .03], [.165, .175, .175], .04, 'head').ell('head', d, [0, 1.735, -.02], [.125, .085, .15], .03, 'crest').rbox('head', d, [0, 1.79, .0], [.115, .035, .125], .03, .02, 'crest', [-.12, 0, 0]).ell('head', s, [0, 1.525, .15], [.14, .095, .1], .03, 'muz').ell('head', s, [0, 1.62, .165], [.12, .05, .05], .03, 'muz').rbox('head', f, [0, 1.676, .165], [.135, .028, .052], .025, .025, 'brow', [.25, 0, 0]).ell('head', f, [0, 1.45, .13], [.115, .055, .085], .03, 'chin');
    two((q) => C.ell('head', s, [q * .17, 1.6, .02], [.03, .05, .036], .01, 'ear')); eye(C, .062, 1.625, .2, .035, { iris: '#ffb01f', lid: d, tone: .5, tilt: .3 }); C.extra.push({ t: 'nostril', y: 1.565, x: .03, r: .013 }, { t: 'mouth', y: 1.5, w: .088, skew: .016, fang: 1 }, { t: 'ring', on: 'head', c: [.178, 1.55, .025], r: .022, a: [0, .4, 0] }, { t: 'chain', y: 1.36, w: .125, drop: .15 });
    stripe(C, 'T', .16, .02); dorsal(C, '99', 1.13, .22);
  },
  toro(C) {
    const f = '#4a2a22', s = '#d9b08c', d = '#24130f', p = '#1b1c2c', h = '#efe3cb';
    biped(C, { hip: .82, hx: .135, leg: [.36, .36], legR: [.125, .095, .07], foot: [.096, .078, .165], sh: [.315, 1.39, -.01], arm: [.31, .29], armR: [.108, .09, .074], hand: .09, chest: 1.0, neck: 1.5, nz: .05, shorts: true, band: INK, ak: .08, col: { arm: f, hand: f, fing: d, leg: 'T', shin: f, foot: p, sole: '#ff3b2f' }, toe: WHITE });
    C.ell('hips', 'T', [0, .86, 0], [.2, .14, .16], .05, 'short').ell('chest', 'T', [0, 1.07, .01], [.225, .2, .165], .06, 'torso').ell('chest', 'T', [0, 1.29, .01], [.295, .17, .19], .07, 'torso').ell('chest', f, [0, 1.43, -.05], [.23, .12, .14], .06, 'neck').cap('head', f, [0, 1.42, .0], [0, 1.55, .04], .13, .12, .05, 'neck');
    C.paint(f, (x, y, z, t) => (t === 'torso' ? Math.min(sisa(x, y, .33, 1.38, .19, .23), 1.36 - y + Math.abs(x) * .55) : 1)).paint(WHITE, (x, y, z, t) => (t === 'torso' ? Math.abs(y - 1.0) - .02 : 1)); stripe(C, WHITE, .14, .02); dorsal(C, '66', 1.19, .2);
    C.ell('head', f, [0, 1.65, .04], [.155, .165, .165], .04, 'head').cap('head', f, [0, 1.64, .12], [0, 1.56, .24], .115, .085, .05, 'head').ell('head', s, [0, 1.545, .265], [.102, .072, .075], .025, 'muz').ell('head', s, [0, 1.49, .2], [.075, .045, .085], .02, 'jaw').rbox('head', f, [0, 1.71, .17], [.12, .026, .05], .022, .025, 'brow', [.3, 0, 0]);
    two((q, n) => { C.chain('head', h, [[q * .11, 1.75, .0, .055], [q * .235, 1.775, .02, .048], [q * .325, 1.84, .07, .034], [q * .35, 1.945, .13, .008]], .015, 'horn'); C.bone('ear' + n, 'head', [q * .15, 1.68, -.02]).cap('ear' + n, f, [q * .14, 1.675, -.02], [q * .285, 1.625, -.05], .05, .012, .015, 'ear'); }); C.paint(d, (x, y, z, t) => (t === 'horn' ? 1.86 - y : 1));
    for (const [a, b, r] of [[[0, 1.8, .08], [.05, 1.75, .225], .05], [[-.04, 1.8, .07], [-.05, 1.77, .215], .046], [[.04, 1.8, .05], [.11, 1.81, .17], .045], [[0, 1.81, -.01], [0, 1.89, .06], .055], [[0, 1.78, -.08], [0, 1.83, -.18], .06], [[0, 1.68, -.12], [0, 1.67, -.25], .065]]) tuft(C, d, a, b, r, .02);
    eye(C, .079, 1.655, .175, .037, { iris: '#ff4a2a', lid: d, tone: .52, tilt: .36 }); C.extra.push({ t: 'nostril', y: 1.56, x: .046, r: .016 }, { t: 'mouth', y: 1.488, w: .06, skew: .016 }, { t: 'ring', on: 'head', c: [0, 1.505, .338], r: .034, a: [.25, 0, 0], w: .0085 });
    C.bone('tail1', 'hips', [0, .9, -.14]).bone('tail2', 'tail1', [0, .72, -.28]).chain(['tail1', 'tail2'], f, [[0, .9, -.13, .022], [0, .74, -.27, .017], [0, .56, -.3, .015]], .02, 'tail').cap('tail2', d, [0, .57, -.3], [0, .42, -.33], .04, .01, .01, 'tail');
  },
  rana(C) {
    const f = '#15182a', n1 = '#b6ff1a', d = '#0d0f1c', p = '#262a44';
    biped(C, { hip: .84, hx: .11, leg: [.38, .37], legR: [.09, .062, .046], foot: [.08, .06, .165], sh: [.2, 1.3, -.005], arm: [.28, .27], armR: [.06, .05, .042], hand: .07, chest: .98, neck: 1.41, nz: .015, shorts: true, band: WHITE, col: { arm: f, hand: f, fing: n1, leg: p, shin: f, foot: n1, sole: WHITE }, toe: INK });
    jogger(C, .85, .16, .125, p); hoodie(C, .95, 1.33, .19, .13, { hem: p }); C.cap('head', f, [0, 1.36, .0], [0, 1.45, .02], .07, .08, .03, 'neck');
    C.ell('head', f, [0, 1.555, .03], [.2, .115, .175], .03, 'head').ell('head', n1, [0, 1.5, .055], [.185, .065, .16], .02, 'jaw').ell('head', f, [0, 1.58, .13], [.13, .07, .1], .04, 'head'); two((q) => { C.ell('head', f, [q * .115, 1.665, .05], [.078, .072, .078], .03, 'socket'); C.rbox('head', n1, [q * .118, 1.722, .085], [.062, .014, .042], .013, .012, 'brow', [.25, q * .2, q * .3]); });
    eye(C, .118, 1.668, .074, .066, { iris: '#ff3b2f', lid: d, slit: true, sep: true, tone: .42, tilt: .32 }); C.extra.push({ t: 'nostril', y: 1.6, x: .03, r: .009 }, { t: 'mouth', y: 1.528, w: .15, skew: .02 });
    C.paint(n1, (x, y, z, t) => (t === 'head' || t === 'socket' ? Math.min(Math.abs(Math.sin(x * 17 + z * 9 + 1) * .04 + z + .06) - .02, Math.hypot(x, y - 1.66, z - .02) - .035, Math.hypot(Math.abs(x) - .16, z + .02) - .02) + (z > .14 ? 1 : 0) : t === 'arm' ? Math.abs(Math.sin(y * 34)) * .06 - .022 : t === 'shin' ? Math.abs(Math.sin(y * 26 + 1)) * .06 - .02 : t === 'fore' ? Math.abs(Math.sin(y * 30)) * .06 - .02 : 1), .006); stripe(C, 'T', .112, .014); dorsal(C, '04', 1.09, .16);
  },
  camaleon(C) {
    const f = '#0fae8c', b = '#c4f7a8', d = '#0a6b62', m = '#ff2f9a', k = '#15161f';
    biped(C, { hip: .85, hx: .1, leg: [.385, .37], legR: [.088, .062, .05], foot: [.08, .092, .15], sh: [.185, 1.33, -.005], arm: [.27, .25], armR: [.064, .055, .042], hand: .064, chest: 1.0, neck: 1.44, nz: .01, long: true, col: { arm: 'T', hand: k, fing: f, leg: '#2a1f3f', foot: k, cuff: k, sole: m }, toe: WHITE });
    jogger(C, .85, .165, .125, '#2a1f3f'); C.ell('chest', 'T', [0, 1.21, 0], [.195, .19, .135], .05, 'torso').ell('chest', k, [0, 1.02, 0], [.148, .13, .108], .03, 'belly').tor('chest', k, [0, 1.36, -.01], [.105, .095], .036, .015, 'neck', [.3, 0, 0]); two((s) => { for (let i = 0; i < 3; i++) C.cap('chest', '#e6e9f5', [s * (.125 + i * .036), 1.4 - i * .013, .0], [s * (.142 + i * .042), 1.455 - i * .016, .0], .015, .003, .002, 'stud'); }); C.tor('hips', '#e6e9f5', [0, .915, 0], [.145, .108], .016, .004, 'belt'); C.paint(k, (x, y, z, t) => (t === 'torso' && z > 0 ? Math.abs(x) - .022 - Math.max(0, y - 1.18) * .42 : 1));
    dorsal(C, '77', 1.21, .17); C.cap('head', f, [0, 1.38, .0], [0, 1.48, .02], .066, .075, .03, 'neck').ell('head', f, [0, 1.59, .02], [.145, .135, .165], .03, 'head').cap('head', f, [0, 1.58, .1], [0, 1.552, .235], .092, .052, .035, 'head').ell('head', b, [0, 1.5, .1], [.105, .045, .14], .02, 'jaw').cap('head', d, [0, 1.66, .0], [0, 1.77, -.2], .08, .06, .05, 'crest');
    for (const [y, z, Y, Z, r] of [[1.7, .1, 1.81, .15, .034], [1.73, .05, 1.89, .075, .038], [1.755, -.01, 1.95, -.01, .042], [1.78, -.07, 1.97, -.11, .042], [1.79, -.13, 1.94, -.21, .04], [1.77, -.19, 1.86, -.3, .036]]) C.cap('head', m, [0, y, z], [0, Y, Z], r, .008, .014, 'hair');
    two((q) => { C.ell('head', f, [q * .128, 1.625, .085], [.074, .074, .07], .025, 'socket'); }); eye(C, .157, 1.63, .11, .05, { iris: '#ffd21f', lid: d, sep: true, out: .6, tone: .5, tilt: .25 }); C.extra.push({ t: 'mouth', y: 1.518, w: .088, skew: .024 }, { t: 'nostril', y: 1.575, x: .024, r: .008 }, { t: 'ring', on: 'head', c: [-.03, 1.5, .238], r: .015, a: [0, .4, 0], w: .005 });
    C.bone('tail1', 'hips', [0, .86, -.1]).bone('tail2', 'tail1', [0, .76, -.34]).bone('tail3', 'tail2', [0, .84, -.58]); const sp = [[0, .86, -.08, .064], [0, .76, -.26, .054], [0, .73, -.44, .046]]; for (let i = 0; i < 9; i++) { const a = -1.2 + i * .75, r = .19 * (1 - i * .085); sp.push([0, .93 + Math.sin(a) * r, -.54 - Math.cos(a) * r * .9, .042 - i * .0028]); } C.chain(['tail1', 'tail2', 'tail3'], f, sp, .03, 'tail');
    C.paint(d, (x, y, z, t) => (t === 'tail' ? Math.sin(z * 42) * .02 + .008 : t === 'head' ? Math.sin((y * 1.2 - z) * 40) * .02 + .013 + (z > .06 ? 1 : 0) : 1), .01).paint(m, (x, y, z, t) => (t === 'head' && z > .06 ? Math.abs(Math.abs(x) - .066 - (1.6 - y) * .5) - .011 + (y > 1.59 ? 1 : 0) : 1));
  },
  pulpo(C) {
    const f = '#7a35d8', d = '#4a1a96', p = '#ff5fd0', k = '#17142b';
    biped(C, { hip: .85, hx: .1, leg: [.385, .37], legR: [.09, .062, .048], foot: [.078, .088, .148], sh: [.185, 1.33, -.005], arm: [.27, .25], armR: [.072, .064, .042], hand: .064, chest: 1.0, neck: 1.44, nz: .01, long: true, col: { arm: 'T', hand: k, fing: f, leg: k, foot: WHITE, cuff: k, sole: p }, toe: p });
    jogger(C, .85, .165, .125, k); C.ell('chest', 'T', [0, 1.23, 0], [.205, .18, .15], .05, 'torso').tor('chest', k, [0, 1.1, 0], [.15, .108], .032, .014, 'hem').ell('chest', f, [0, 1.0, 0], [.138, .13, .104], .02, 'belly').tor('chest', k, [0, 1.385, -.005], [.092, .085], .034, .012, 'collar', [.2, 0, 0]); C.paint(WHITE, (x, y, z, t) => (t === 'torso' && z > 0 ? Math.abs(x) - .008 : 1)).paint(k, (x, y, z, t) => (t === 'torso' && z > 0 ? Math.abs(y - 1.24) - .02 + (Math.abs(x) < .06 ? 1 : 0) : 1));
    dorsal(C, '8', 1.24, .17); C.cap('head', f, [0, 1.38, .0], [0, 1.48, .02], .062, .07, .03, 'neck').ell('head', f, [0, 1.6, .03], [.15, .155, .155], .03, 'head').ell('head', f, [0, 1.71, -.06], [.155, .13, .165], .06, 'head').ell('head', f, [0, 1.51, .06], [.098, .065, .1], .035, 'head'); two((q) => C.rbox('head', d, [q * .072, 1.69, .155], [.056, .013, .03], .012, .014, 'brow', [.3, q * .25, q * .32]));
    const T = [[.12, 1.7, .02, .21, 1.53, .06, .235, 1.33, .04], [-.12, 1.7, .02, -.21, 1.53, .06, -.235, 1.33, .04], [.115, 1.72, -.1, .23, 1.55, -.12, .25, 1.3, -.15], [-.115, 1.72, -.1, -.23, 1.55, -.12, -.25, 1.3, -.15], [.05, 1.72, -.17, .09, 1.52, -.23, .1, 1.24, -.24], [-.05, 1.72, -.17, -.09, 1.52, -.23, -.1, 1.24, -.24]];
    T.forEach((q, i) => { const n = 'te' + i, a = q.slice(0, 3), b = q.slice(3, 6), c = q.slice(6), s = Math.sign(a[0]); C.bone(n + 'a', 'head', a).bone(n + 'b', n + 'a', b).chain([n + 'a', n + 'b', n + 'b'], f, [[...a, .066], [...b, .056], [...c, .038], [c[0] + s * .045, c[1] - .085, c[2] + .03, .018]], .035, 'tent').tor(n + 'b', '#ffc93a', [(b[0] * .45 + c[0] * .55), b[1] * .45 + c[1] * .55, b[2] * .45 + c[2] * .55], [.044, .044], .01, .003, 'aro', [0, 0, s * -.12]); });
    C.paint(p, (x, y, z, t, n) => (t === 'tent' ? y - 1.33 : 1), .01).paint(d, (x, y, z, t) => (t === 'head' ? Math.min(Math.hypot(x - .07, y - 1.81, z + .02) - .03, Math.hypot(x + .06, y - 1.79, z - .02) - .024, Math.hypot(x + .01, y - 1.84, z + .09) - .034) : 1)).paint(k, (x, y, z, t) => (t === 'head' && z > .08 ? Math.max(Math.abs(y - 1.632 - (Math.abs(x) - .07) * .42) - .016, .108 - Math.abs(x), Math.abs(x) - .15) : 1));
    eye(C, .069, 1.63, .15, .046, { iris: '#ffd21f', lid: d, tone: .42, tilt: .32, slit: true }); C.extra.push({ t: 'mouth', y: 1.525, w: .052, skew: .018 }, { t: 'nostril', y: 1.575, x: .013, r: .006 });
  },
  elefante(C) {
    const f = '#66708a', d = '#454d66', s = '#c98f9d', p = '#1a1c2a', iv = '#f3ead6';
    biped(C, { hip: .78, hx: .17, leg: [.34, .34], legR: [.155, .13, .11], foot: [.12, .1, .185], sh: [.37, 1.4, -.01], arm: [.33, .31], armR: [.135, .12, .1], hand: .112, chest: .98, neck: 1.54, nz: .04, ak: .09, band: '#ffc93a', col: { arm: f, hand: f, leg: '#2c2f45', foot: p, sole: '#5a5f78' }, toe: 'T' });
    C.ell('hips', '#2c2f45', [0, .84, 0], [.28, .17, .22], .05, 'short').ell('chest', WHITE, [0, 1.1, .03], [.29, .25, .235], .06, 'tee').ell('chest', 'T', [0, 1.14, -.01], [.335, .25, .24], .05, 'torso').ell('chest', 'T', [0, 1.33, -.01], [.36, .16, .22], .06, 'torso').tor('chest', p, [0, 1.46, -.02], [.18, .15], .042, .02, 'collar', [.3, 0, 0]); C.tor('hips', p, [0, .93, 0], [.255, .2], .034, .012, 'hem');
    C.paint(WHITE, (x, y, z, t) => (t === 'torso' && z > 0 ? Math.abs(x) - .1 - Math.max(0, 1.42 - y) * .06 : 1)).paint(p, (x, y, z, t) => (t === 'torso' && z > 0 ? Math.abs(Math.abs(x) - .115 - Math.max(0, 1.42 - y) * .06) - .015 : 1));
    dorsal(C, '00', 1.2, .25); C.ell('head', f, [0, 1.74, .03], [.2, .195, .195], .05, 'head').ell('head', f, [0, 1.66, .13], [.145, .13, .13], .05, 'head').rbox('head', d, [0, 1.795, .195], [.15, .026, .045], .023, .03, 'brow', [.3, 0, 0]); for (const [y, z, Y, Z] of [[1.9, .12, 1.98, .17], [1.92, .05, 2.03, .07], [1.93, -.02, 2.05, -.04], [1.91, -.09, 2.02, -.15], [1.86, -.14, 1.94, -.24]]) C.cap('head', p, [0, y, z], [0, Y, Z], .045, .012, .014, 'hair');
    C.bone('tr1', 'head', [0, 1.66, .24]).bone('tr2', 'tr1', [0, 1.4, .37]); C.chain(['tr1', 'tr1', 'tr2', 'tr2'], f, [[0, 1.7, .19, .085], [0, 1.55, .32, .07], [0, 1.37, .37, .058], [0, 1.23, .42, .05], [0, 1.2, .5, .046]], .05, 'trunk');
    two((q, n) => { C.bone('ear' + n, 'head', [q * .18, 1.77, -.01]).ell('ear' + n, f, [q * .35, 1.71, -.04], [.18, .225, .042], .04, 'ear', [0, q * -.4, q * -.2]).ell('ear' + n, f, [q * .5, 1.6, .02], .045, 0, 'ear').cut(); C.chain('head', iv, [[q * .095, 1.6, .2, .036], [q * .135, 1.49, .32, .032], [q * .135, 1.5, .47, .024], [q * .115, 1.58, .57, .007]], .012, 'tusk'); C.tor('head', '#ffc93a', [q * .1365, 1.492, .37], [.034, .034], .011, .002, 'aro', [1.5, 0, 0]); });
    C.paint(s, (x, y, z, t, n) => (t === 'ear' && n[2] > .5 ? Math.hypot((Math.abs(x) - .36) / .12, (y - 1.7) / .16) * .12 - .12 : 1), .012).paint(d, (x, y, z, t) => (t === 'trunk' ? Math.sin((y * .9 - z * .6) * 75) * .02 + .012 : 1), .012);
    eye(C, .092, 1.745, .2, .038, { iris: '#ffb01f', lid: d, tone: .52, tilt: .34 }); C.extra.push({ t: 'ring', on: 'earL', c: [.41, 1.535, .06], r: .03, a: [0, .3, 0] }); C.bone('tail1', 'hips', [0, .9, -.2]).chain('tail1', d, [[0, .9, -.19, .026], [0, .72, -.32, .018], [0, .6, -.34, .028]], .02, 'tail');
  },
};

// ---------- De qué está hecha cada parte ----------
/** Colores del cuerpo de cada uno, y si son pelo (largo en metros) o piel; lo demás es ropa. */
const BODY = {
  zorro: { fur: ['#f2641a', '#fff0dc', '#2b1712', '#ff8a2b'], len: .03 }, lobo: { fur: ['#5f6f92', '#e9eefb', '#2e3752'], len: .034 }, gorila: { fur: ['#33394f', '#1d2133'], skin: ['#8c93a8'], len: .02 }, toro: { fur: ['#4a2a22', '#24130f'], skin: ['#d9b08c'], len: .016 },
  elefante: { skin: ['#66708a', '#454d66', '#c98f9d'] }, rana: { skin: ['#15182a', '#b6ff1a', '#0d0f1c'] }, camaleon: { skin: ['#0fae8c', '#c4f7a8', '#0a6b62'] }, pulpo: { skin: ['#7a35d8', '#4a1a96', '#ff5fd0'] },
};
const LONG = { cordon: 0, tail: 1.75, cheek: 1.5, hair: 1.25, crest: 1, head: .8, jaw: .8, ear: .6, brow: .45, neck: 1.1, arm: .85, fore: .85, shin: .8, torso: .8, hand: .3, fing: .22, muz: .4, chin: .7, socket: .3 }, SHOE = { foot: 1, lace: 1, cordon: 1 }, HARD = { horn: 1, tusk: 1, stud: 1, belt: 1, aro: 1 };
function dress(C, kind) {
  const B = BODY[kind], key = (h) => { const q = new THREE.Color(h); return [q.r, q.g, q.b].map((v) => v.toFixed(4)).join(); }, fur = new Set((B.fur || []).map(key)), skin = new Set((B.skin || []).map(key)), joints = C.bones.filter((b) => /^(fa|ua|sh|th|ft)[LR]$|^hips$/.test(b.name)).map((b) => b.pos), eyes = C.extra.filter((e) => e.t === 'eyes'), mouth = C.extra.find((e) => e.t === 'mouth'), noses = C.extra.filter((e) => e.t === 'gloss');
  const st = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  /** [pelo 0–1, arrugas 0–1, peinado x, y, z] en un punto de la superficie. */
  C.mat = (x, y, z, p, n) => {
    let l = LONG[p.tag] ?? .8; if (y > 1.35 && z > 0) { for (const e of eyes) l *= st(e.r * .95, e.r * .95 + .06, Math.hypot(Math.abs(x) - e.x, y - e.y, (z - e.z) * .4)); if (mouth) l *= st(.006, .05, Math.hypot(Math.max(0, Math.abs(x) - mouth.w), y - mouth.y)); for (const e of noses) l *= st(e.r[0], e.r[0] + .09, Math.hypot(x - e.c[0], y - e.c[1], z - e.c[2])); }
    const w = Math.max(0, ...joints.map((j) => Math.exp(-(((x - j[0]) ** 2 + (y - j[1]) ** 2 + (z - j[2]) ** 2) / .017)))); let a = p.ax && p.tag !== 'neck' ? p.ax : /head|jaw|crest|brow|chin|muz|neck/.test(p.tag) ? [0, -.55, -1] : [0, -1, -.1]; if (p.tag === 'head' && p.ax) a = p.ax.map((v) => -v); if (/arm|fore|shin/.test(p.tag)) a = [a[0], a[1] - .1, a[2]];
    const d = a[0] * n[0] + a[1] * n[1] + a[2] * n[2], t = a.map((v, i) => v - n[i] * d), q = Math.hypot(...t) || 1; return [l / 1.8, w, ...t.map((v) => v / q)];
  };
  /** Pesos de material [pelo, tela, piel, duro] y peinado, según el color que ha tocado y la parte del cuerpo. */
  C.kindOf = (c, v) => { const k = C.pal[c].slice(0, 3).map((q) => q.toFixed(4)).join(), t = v.tag; if (t === 'sole') return [[0, 0, 0, .3], [0, 0, 0]]; if (SHOE[t]) return [[0, .3, 0, .15], [0, 0, 0]]; if (HARD[t]) return [[0, 0, 0, 1], [0, 0, 0]]; if (fur.has(k)) return [[v.m[0], 0, 0, 0], v.m.slice(2)]; if (skin.has(k) || t === 'hair') return [[0, 0, 1, 0], v.m.slice(2)]; return [[0, .5 + v.m[1] * .5, 0, 0], [0, 0, 0]]; };
}

// ---------- Cara y pala ----------
const texCache = {};
function eyeTex(o) {
  const key = o.iris + (o.slit ? 's' : '') + (o.big ? 'b' : ''); if (texCache[key]) return texCache[key]; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 256); const X = 128, Y = 128, R = o.big ? 50 : 42;
  const g = x.createRadialGradient(X, Y + 10, 4, X, Y, R); g.addColorStop(0, o.iris); g.addColorStop(.75, o.iris); g.addColorStop(1, '#00000088'); x.fillStyle = o.iris; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); x.fillStyle = g; x.fill(); x.lineWidth = 5; x.strokeStyle = '#1a1420'; x.stroke();
  x.fillStyle = '#120d16'; x.beginPath(); if (o.slit) x.ellipse(X, Y, R * .7, R * .34, 0, 0, 7); else x.arc(X, Y, R * .6, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(X + R * .34, Y - R * .4, R * .3, 0, 7); x.fill(); x.beginPath(); x.arc(X - R * .34, Y + R * .4, R * .13, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (texCache[key] = t);
}
const geoCache = {}; let baked = null;
/** Carga las mallas precalculadas; si algo falla, se modelan en el momento. */
export async function loadBaked(url) {
  try {
    const r = await fetch(url); if (!r.ok) return; const { head, gz } = await r.json(), t = atob(gz), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i);
    baked = { head, b: await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() };
  } catch (e) { baked = null; }
}
function fromBaked(kind) {
  const e = baked.head[kind], n = e.n, g = new THREE.BufferGeometry();
  const un = (T, off, s, f, Out = Float32Array, len = n) => { const a = new T(baked.b, off, len * s), v = new T(1), o = new Out(len * s); for (let k = 0; k < s; k++) { v[0] = 0; for (let i = 0; i < len; i++) { v[0] += a[k * len + i]; o[i * s + k] = f ? f(v[0]) : v[0]; } } return new THREE.BufferAttribute(o, s); };
  g.setAttribute('position', un(Int16Array, e.p, 3, (v) => v / 8000)); g.setAttribute('normal', un(Int8Array, e.m, 3, (v) => v / 120)); g.setAttribute('color', un(Uint8Array, e.c, 4, (v) => (v / 255) ** 2)); g.setAttribute('skinIndex', un(Uint8Array, e.b, 4, null, Uint16Array)); g.setAttribute('skinWeight', un(Uint8Array, e.w, 4, (v) => v / 255)); g.setAttribute('mt', un(Uint8Array, e.a, 4, (v) => v / 100)); g.setAttribute('cb', un(Int8Array, e.h, 3, (v) => v / 60)); g.setIndex(un(Int32Array, e.i, 1, null, Uint32Array, e.t)); return g;
}
/** Prepara (y guarda) la geometría de un personaje. */
export function sculpt(kind, cell) { const key = kind + cell; if (geoCache[key]) return geoCache[key]; const C = new Clay(); LOOK[kind](C); if (!baked) dress(C, kind); return (geoCache[key] = { C, geo: baked ? fromBaked(kind) : C.mesh(cell) }); }
export function makeAnimal(kind, team, cell = .024, pala = 'carbono', skin = '') {
  const { C, geo } = sculpt(kind, cell), bones = C.bones.map((b) => { const k = new THREE.Bone(); k.name = b.name; return k; }), root = new THREE.Group(), B = {}; C.bones.forEach((b, i) => { const p = b.parent < 0 ? [0, 0, 0] : C.bones[b.parent].pos; bones[i].position.set(b.pos[0] - p[0], b.pos[1] - p[1], b.pos[2] - p[2]); if (b.parent < 0) root.add(bones[i]); else bones[b.parent].add(bones[i]); B[b.name] = bones[i]; });
  const mat = clayMat(team, {}, skin, kind), mesh = new THREE.SkinnedMesh(geo, mat); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; root.add(mesh); root.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(bones)); const fur = furMesh(mesh, team, skin, kind); if (fur) { fur.material.userData.u.fl = mat.userData.u.fl; root.add(fur); } const pos = (n) => C.bones[C.map[n]].pos, H = pos('head'), local = (p, h = H) => [p[0] - h[0], p[1] - h[1], p[2] - h[2]];
  const face = { eyes: [], lids: [], mouths: {} }, gold = new THREE.MeshStandardMaterial({ color: '#ffc93a', metalness: .55, roughness: .25, emissive: '#a86a00', emissiveIntensity: .3 }), std = (color, o) => new THREE.MeshStandardMaterial({ color, roughness: .35, ...o }), hd = B.head;
  for (const e of C.extra) {
    if (e.t === 'eyes') two((s) => {
      const g = new THREE.Group(), p = e.sep ? [s * e.x, e.y, e.z] : C.hit([s * e.x, e.y, 0], [0, 0, 1]); if (!e.sep) p[2] -= e.r * .3; g.position.set(...local(p)); if (e.out) g.rotation.y = s * e.out;
      const b = new THREE.Mesh(new THREE.SphereGeometry(e.r, 28, 20), new THREE.MeshPhysicalMaterial({ map: eyeTex(e), roughness: .12, clearcoat: 1, clearcoatRoughness: .05 })), l = new THREE.Mesh(new THREE.SphereGeometry(e.r * 1.1, 28, 14, 0, 6.2832, 0, 1.5708), std(e.lid, { roughness: .6 })); if (!e.sep) g.scale.set(1, 1.18, 1); const lp = new THREE.Group(); lp.add(l); const rim = new THREE.Mesh(new THREE.SphereGeometry(e.r * 1.05, 28, 14, 0, 6.2832, .92, 2.22), std(e.lid, { roughness: .75 })); rim.rotation.x = Math.PI / 2; g.add(b, lp, rim); /* párpado alrededor: el ojo ya no asoma como una bola */ hd.add(g); face.eyes.push(b); face.lids.push({ g: lp, s, tone: e.tone || 0, tilt: e.tilt || 0 });
    });
    if (e.t === 'gloss') { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), std(e.col, { roughness: .2 })); m.scale.set(...e.r); m.position.set(...local(e.c)); hd.add(m); }
    if (e.t === 'nostril') two((s) => { const p = C.hit([s * e.x, e.y, 0], [0, 0, 1]), m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), std('#1d1620')); m.scale.set(e.r, e.r * .8, e.r * .5); m.position.set(...local(p)); hd.add(m); });
    if (e.t === 'blush') { const p = C.hit([e.x, e.y, 0], [0, 0, 1]), n = C.grad(...p), m = new THREE.Mesh(new THREE.CircleGeometry(e.r, 20), new THREE.MeshBasicMaterial({ color: e.col, transparent: true, opacity: .5, depthWrite: false })); m.position.set(...local(p.map((v, i) => v + n[i] * .006))); m.lookAt(...m.position.toArray().map((v, i) => v + n[i])); hd.add(m); }
    if (e.t === 'cord') { const bp = pos('chest'), pt = (q) => { const h = C.hit([q[0], q[1], 0], [0, 0, 1], .6), n = C.grad(...h); return new THREE.Vector3(...local(h.map((v, k) => v + n[k] * .006), bp)); }, l = [0, .33, .66, 1].map((k) => pt([e.a[0] + (e.b[0] - e.a[0]) * k, e.a[1] + (e.b[1] - e.a[1]) * k])), m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l), 10, .0085, 6), std(WHITE, { roughness: .8 })), q = new THREE.Mesh(new THREE.CapsuleGeometry(.0115, .03, 3, 8), std(INK)); q.position.copy(l[3]); m.castShadow = true; B.chest.add(m, q); }
    if (e.t === 'ring') { const bn = e.on, bp = C.bones[C.map[bn]].pos, m = new THREE.Mesh(new THREE.TorusGeometry(e.r, e.w || .0065, 8, 22), gold); m.position.set(...local(e.c, bp)); m.rotation.set(...e.a); m.castShadow = true; B[bn].add(m); }
    if (e.t === 'chain') { const n = 19, bp = pos('chest'), g = new THREE.TorusGeometry(.021, .0085, 6, 12); for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1, p = [u * e.w, e.y - (1 - u * u) * e.drop, 0], q = C.hit(p, [0, 0, 1], .6), h = C.grad(...q), m = new THREE.Mesh(g, gold); m.position.set(...local(q.map((v, k) => v + h[k] * .01), bp)); m.rotation.set(i % 2 ? 1.2 : .15, 0, Math.atan2(u * e.drop * 2, e.w)); m.castShadow = true; B.chest.add(m); } }
    if (e.t === 'hair') for (let i = 0; i < e.n; i++) { const a = (i - (e.n - 1) / 2) * .5, m = new THREE.Mesh(new THREE.ConeGeometry(.022, .13, 8), std(e.col, { roughness: .7 })); m.position.set(...local([e.at[0] + a * .07, e.at[1] + .02, e.at[2]])); m.rotation.set(-.35, 0, -a); m.castShadow = true; hd.add(m); }
    if (e.t === 'mouth') { // Boca proyectada sobre la cara, en tres gestos
      const line = (bend, w) => { const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * 2 - 1, p = C.hit([t * w, e.y + (t * t - .5) * bend + (bend > 0 ? t * (e.skew || 0) : 0), 0], [0, 0, 1]); pts.push(new THREE.Vector3(...local(p))); } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, .0068, 6), m = new THREE.Mesh(g, std('#2a1520', { roughness: .6 })); return m; };
      const open = () => { const w = e.w * .82, h = Math.min(.075, e.w * .7), v = [], ix = [], N = 12, M = 5; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const t = i / N * 2 - 1, y = -j / M * h * Math.sqrt(Math.max(0, 1 - t * t)), p = C.hit([t * w, e.y + .012 + y, 0], [0, 0, 1]); const l = local(p); v.push(l[0], l[1], l[2] + .007); } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; ix.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); const c = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) c.push(...(j < 2 ? [.95, .95, .92] : j > M * .7 ? [.8, .16, .24] : [.1, .02, .05])); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .6 })); };
      face.mouths = { smile: line(e.w * .22, e.w), sad: line(e.w * -.4, e.w * .8), open: open() }; for (const k of Object.values(face.mouths)) hd.add(k);
    }
  }
  const palas = [], put = (bone, s) => { const p = makePala(pala), y = new THREE.Vector3(0, 0, 1), z = new THREE.Vector3(s * .5, -.866, 0).cross(y).normalize(), hp = C.o.hand * .5; p.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)); p.position.set(s * .5 * hp, -.866 * hp, C.o.hand * .5); B[bone].add(p); palas.push(p); return p; }; put('haR', -1); if (kind === 'pulpo') put('haL', 1);
  const spec = { hip: pos('hips'), th: pos('thL'), sh: pos('shL'), ft: pos('ftL'), ua: pos('uaL'), fa: pos('faL'), ha: pos('haL') };
  return { root, mesh, mat, fur, B, face, palas, kind, spec, C, hand: C.o.hand };
}
