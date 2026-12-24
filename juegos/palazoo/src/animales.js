/* Los ocho personajes: cuerpo de arcilla, cara, ropa y esqueleto. Miran hacia +z; la pala va en la mano de -x. */
import * as THREE from 'three';
import { Clay, clayMat } from './arcilla.js';

const two = (f) => { f(1, 'L'); f(-1, 'R'); }, box = (v, a, b) => Math.max(a - v, v - b);
/** Esqueleto común y extremidades. */
function biped(C, o) {
  const { hip, hx, leg, legR, foot, sh, arm, armR, hand, chest, neck, col } = o;
  C.bone('hips', null, [0, hip, 0]).bone('chest', 'hips', [0, chest, 0]).bone('head', 'chest', [0, neck, o.nz || 0]);
  two((s, n) => {
    const S = [s * sh[0], sh[1], sh[2] || 0], d = [s * .5, -.866, 0], E = S.map((v, i) => v + d[i] * arm[0]), H = E.map((v, i) => v + d[i] * arm[1]);
    C.bone('ua' + n, 'chest', S).bone('fa' + n, 'ua' + n, E).bone('ha' + n, 'fa' + n, H);
    if (!o.noArm) { C.cap('ua' + n, col.arm, S, E, armR[0], armR[1], o.ak || .06, 'arm').cap('fa' + n, col.fore || col.arm, E, H, armR[1], armR[2], .03, 'fore'); const P = H.map((v, i) => v + d[i] * hand * .5); C.ell('ha' + n, col.hand, P, [hand * .95, hand, hand * .9], .035, 'hand').ell('ha' + n, col.hand, [P[0] - s * hand * .3, P[1] + hand * .1, P[2] + hand * .85], hand * .4, .03, 'hand'); for (const q of [-1, 0, 1]) { const a = [P[0] + d[0] * hand * .55, P[1] + d[1] * hand * .55, P[2] + q * hand * .55]; C.cap('ha' + n, col.hand, a, [a[0] + d[0] * hand * (q ? .55 : .7), a[1] + d[1] * hand * (q ? .55 : .7), a[2] + q * hand * .12], hand * .36, hand * .33, .012, 'hand'); } }
    const T = [s * hx, hip, 0], K = [s * hx, hip - leg[0], .012], A = [s * hx, hip - leg[0] - leg[1], 0]; C.bone('th' + n, 'hips', T).bone('sh' + n, 'th' + n, K).bone('ft' + n, 'sh' + n, A);
    if (!o.noLeg) { C.cap('th' + n, col.leg, T, K, legR[0], legR[1], .06, 'leg').cap('sh' + n, col.shin || col.leg, K, A, legR[1], legR[2] || legR[1], .03, 'shin'); C.ell('ft' + n, col.foot, [A[0] + s * .012, foot[1] * .92, foot[2] * .38], foot, .03, 'foot'); if (o.shoe) C.ell('ft' + n, col.sole || '#ffffff', [A[0] + s * .012, foot[1] * .4, foot[2] * .38], [foot[0] * 1.08, foot[1] * .55, foot[2] * 1.07], .012, 'sole'); }
  });
  C.o = o; if (o.sleeve) C.paint('T', (x, y, z, t) => (t === 'arm' ? Math.abs(x) - sh[0] - o.sleeve : 1));
}
const eye = (C, x, y, z, r, o = {}) => C.extra.push({ t: 'eyes', x, y, z, r, ...o });
const nose = (C, c, r, col = '#1a1416', bone = 'head') => C.extra.push({ t: 'gloss', c, r, col, bone });

export const LOOK = {
  gorila(C) {
    const f = '#566797', s = '#d3dcef', d = '#3d4a72';
    biped(C, { hip: .5, hx: .17, leg: [.2, .2], legR: [.125, .1, .095], foot: [.115, .085, .17], sh: [.36, 1.06], arm: [.34, .33], armR: [.13, .125, .13], hand: .135, chest: .72, neck: 1.18, nz: .06, col: { arm: f, fore: d, hand: s, leg: '#22315c', shin: f, foot: 'T', sole: '#ffffff' }, shoe: true, ak: .1 });
    C.ell('hips', '#22315c', [0, .56, 0], [.27, .17, .22], .05, 'short').ell('chest', 'T', [0, .8, .02], [.33, .27, .26], .08, 'torso').ell('chest', 'T', [0, 1.0, .02], [.37, .22, .26], .1, 'torso').ell('chest', f, [0, 1.16, -.03], [.3, .14, .2], .1, 'neck');
    C.ell('head', f, [0, 1.36, .08], [.235, .24, .23], .06, 'head').ell('head', f, [0, 1.55, 0], [.13, .1, .16], .12, 'head').ell('head', s, [0, 1.28, .22], [.2, .13, .135], .035, 'muz').ell('head', s, [0, 1.42, .235], [.17, .085, .08], .04, 'muz').ell('head', d, [0, 1.497, .235], [.185, .045, .07], .02, 'brow');
    two((q) => C.ell('head', s, [q * .235, 1.38, .04], [.04, .068, .05], .015, 'ear')); eye(C, .075, 1.415, .275, .052, { iris: '#7a4a1c', lid: d, tone: .3 }); C.extra.push({ t: 'nostril', y: 1.33, x: .038, r: .017 }, { t: 'mouth', y: 1.235, w: .115 });
    C.paint('#ffffff', (x, y, z, t) => (t === 'torso' ? Math.abs(y - .86) - .022 : 1));
  },
  rana(C) {
    const g = '#58c22b', b = '#d9f2a0', d = '#379a1c';
    biped(C, { hip: .42, hx: .15, leg: [.19, .2], legR: [.095, .06, .05], foot: [.12, .045, .19], sh: [.21, .74], arm: [.2, .2], armR: [.055, .048, .045], sleeve: .09, hand: .075, chest: .56, neck: .82, col: { arm: g, hand: g, leg: g, foot: d } });
    C.ell('hips', '#ffffff', [0, .46, 0], [.2, .13, .17], .05, 'short').ell('chest', 'T', [0, .64, 0], [.215, .2, .18], .06, 'torso');
    C.ell('head', g, [0, .99, .03], [.33, .21, .26], .05, 'head').ell('head', b, [0, .92, .07], [.3, .135, .235], .04, 'jaw'); two((q) => { C.ell('head', g, [q * .17, 1.165, .06], .115, .05, 'head'); });
    eye(C, .172, 1.19, .1, .1, { iris: '#ff9d1f', lid: d, slit: true, sep: true }); C.extra.push({ t: 'nostril', y: 1.05, x: .035, r: .012 }, { t: 'mouth', y: .965, w: .245 });
    C.paint(d, (x, y, z, t) => (t === 'head' && z < .1 ? Math.min(Math.hypot(x - .1, y - 1.1, z + .12) - .06, Math.hypot(x + .13, y - 1.05, z + .16) - .075, Math.hypot(x, y - 1.18, z + .02) - .04) : t === 'leg' ? Math.abs(y - .33) - .02 : 1)).paint('#ffffff', (x, y, z, t) => (t === 'torso' ? Math.abs(x + y * .9 - .56) - .022 : 1));
  },
  zorro(C) {
    const f = '#ff7a1c', w = '#fff3e2', d = '#4a2413';
    biped(C, { hip: .5, hx: .11, leg: [.22, .22], legR: [.085, .062, .055], foot: [.082, .066, .145], sh: [.2, .87], arm: [.22, .21], armR: [.058, .05, .05], sleeve: .1, hand: .076, chest: .66, neck: .97, col: { arm: f, fore: d, hand: d, leg: '#ffffff', shin: d, foot: 'T', sole: '#ffffff' }, shoe: true });
    C.ell('hips', '#ffffff', [0, .53, 0], [.17, .115, .14], .04, 'short').ell('chest', 'T', [0, .75, 0], [.185, .2, .145], .05, 'torso').ell('chest', w, [0, .92, .06], [.12, .08, .1], .03, 'neck');
    C.ell('head', f, [0, 1.17, .02], [.255, .215, .22], .05, 'head').ell('head', w, [0, 1.09, .13], [.21, .12, .14], .04, 'cheek').cap('head', w, [0, 1.1, .2], [0, 1.09, .345], .075, .04, .06, 'muz'); two((q) => C.ell('head', w, [q * .2, 1.09, .06], [.09, .08, .08], .04, 'cheek'));
    two((q, n) => { C.bone('ear' + n, 'head', [q * .15, 1.33, 0]).cap('ear' + n, f, [q * .145, 1.31, 0], [q * .205, 1.52, -.01], .085, .018, .03, 'ear'); });
    C.paint(d, (x, y, z, t) => (t === 'ear' ? 1.455 - y : 1)).paint(w, (x, y, z, t, n) => (t === 'ear' && n[2] > .45 && y < 1.45 ? Math.abs(Math.abs(x) - .17 - (y - 1.38) * .28) - .035 : 1));
    eye(C, .098, 1.185, .185, .066, { iris: '#1e9e6a', lid: f, tone: .16 }); nose(C, [0, 1.125, .372], [.036, .028, .028]); C.extra.push({ t: 'mouth', y: 1.05, w: .08 });
    C.bone('tail1', 'hips', [0, .5, -.12]).bone('tail2', 'tail1', [0, .55, -.36]).bone('tail3', 'tail2', [0, .74, -.56]); C.chain(['tail1', 'tail2'], f, [[0, .5, -.11, .045], [0, .52, -.34, .12], [0, .72, -.54, .15]], .03, 'tail').cap('tail3', w, [0, .72, -.54], [0, .98, -.6], .14, .02, .03, 'tail');
    C.paint('#ffffff', (x, y, z, t) => (t === 'torso' ? Math.min(Math.abs(Math.abs(x) - .14) - .016, 1) : 1));
  },
  elefante(C) {
    const f = '#8fa3c4', d = '#7488ab', p = '#f5a3b5';
    biped(C, { hip: .52, hx: .19, leg: [.21, .2], legR: [.15, .135, .135], foot: [.145, .09, .17], sh: [.34, 1.0], arm: [.27, .25], armR: [.11, .1, .1], sleeve: .16, hand: .115, chest: .74, neck: 1.18, nz: .03, col: { arm: f, hand: f, leg: '#ffffff', shin: f, foot: 'T', sole: '#ffffff' }, shoe: true, ak: .08 });
    C.ell('hips', '#ffffff', [0, .58, 0], [.35, .2, .3], .05, 'short').ell('chest', 'T', [0, .84, .02], [.375, .32, .325], .08, 'torso');
    C.ell('head', f, [0, 1.42, .05], [.285, .27, .26], .06, 'head').ell('head', f, [0, 1.32, .14], [.19, .16, .18], .06, 'head');
    C.bone('tr1', 'head', [0, 1.32, .3]).bone('tr2', 'tr1', [0, 1.1, .46]); C.chain(['tr1', 'tr1', 'tr2', 'tr2'], f, [[0, 1.36, .24, .1], [0, 1.24, .41, .083], [0, 1.08, .47, .07], [0, .96, .56, .06], [0, .985, .66, .058]], .06, 'trunk');
    two((q, n) => { C.bone('ear' + n, 'head', [q * .25, 1.45, 0]).ell('ear' + n, f, [q * .46, 1.42, -.03], [.24, .285, .062], .05, 'ear', [0, q * -.35, q * -.12]).cap('head', '#fffbe9', [q * .13, 1.22, .24], [q * .17, 1.13, .36], .032, .012, .012, 'tusk'); });
    C.paint(p, (x, y, z, t, n) => (t === 'ear' && n[2] > .5 ? Math.hypot((Math.abs(x) - .47) / .165, (y - 1.41) / .21) * .17 - .17 : 1), .012).paint(d, (x, y, z, t) => (t === 'trunk' ? Math.sin((y * .9 - z * .6) * 75) * .02 + .012 : 1), .012);
    eye(C, .13, 1.455, .24, .064, { iris: '#3c66d8', lid: d, tone: .1 }); C.extra.push({ t: 'hair', col: '#4d5b7a', at: [0, 1.69, .04], n: 3 }); C.bone('tail1', 'hips', [0, .62, -.28]).chain('tail1', d, [[0, .62, -.27, .03], [0, .5, -.4, .022], [0, .42, -.42, .034]], .02, 'tail');
    C.paint('#ffffff', (x, y, z, t) => (t === 'torso' ? Math.min(Math.abs(y - .98) - .018, Math.abs(y - .92) - .018) : 1));
  },
  pulpo(C) {
    const f = '#b34be0', d = '#8a2fc0', p = '#ffb3e6';
    biped(C, { hip: .46, hx: .12, leg: [.17, .17], legR: [.06, .06], foot: [.05, .05, .05], sh: [.2, .74], arm: [.23, .23], armR: [.062, .055, .05], hand: .07, chest: .6, neck: .82, noLeg: true, col: { arm: f, hand: f, leg: f, foot: f } });
    C.ell('hips', f, [0, .48, 0], [.19, .13, .17], .05, 'low').ell('chest', 'T', [0, .66, 0], [.195, .17, .165], .05, 'torso').ell('chest', '#ffffff', [0, .8, .01], [.13, .045, .12], .02, 'collar');
    C.ell('head', f, [0, 1.12, -.02], [.3, .28, .28], .05, 'head').ell('head', f, [0, 1.3, -.12], [.235, .22, .24], .12, 'head').ell('head', f, [0, .98, .06], [.24, .13, .2], .06, 'head');
    for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * Math.PI * 2, x = Math.sin(a), z = Math.cos(a), n = 'te' + i; C.bone(n + 'a', 'hips', [x * .1, .43, z * .1]).bone(n + 'b', n + 'a', [x * .24, .22, z * .24]).chain([n + 'a', n + 'a', n + 'b', n + 'b'], f, [[x * .09, .43, z * .09, .085], [x * .2, .3, z * .2, .072], [x * .26, .16, z * .26, .06], [x * .37, .06, z * .37, .048], [x * .47, .085, z * .47, .03]], .05, 'tent'); }
    C.paint(p, (x, y, z, t, n) => (t === 'tent' && n[1] < -.25 ? -.01 : 1), .02).paint(d, (x, y, z, t) => (t === 'head' ? Math.min(Math.hypot(x - .16, y - 1.4, z + .05) - .05, Math.hypot(x + .13, y - 1.45, z + .1) - .062, Math.hypot(x + .24, y - 1.28, z + .02) - .036, Math.hypot(x - .05, y - 1.52, z + .15) - .04) : 1));
    eye(C, .115, 1.13, .2, .088, { iris: '#ffcf1f', lid: d, tone: .12 }); C.extra.push({ t: 'mouth', y: .975, w: .085 }); two((q) => C.extra.push({ t: 'blush', x: q * .195, y: 1.03, r: .04, col: '#ff7ad0' }));
  },
  pinguino(C) {
    const f = '#24386e', w = '#ffffff', o = '#ffa51f';
    biped(C, { hip: .3, hx: .12, leg: [.11, .11], legR: [.075, .06, .05], foot: [.11, .04, .16], sh: [.25, .74], arm: [.2, .2], armR: [.06, .06, .05], hand: .058, chest: .5, neck: .86, col: { arm: f, hand: f, leg: f, foot: o } });
    C.ell('hips', f, [0, .4, 0], [.265, .22, .235], .06, 'body').ell('chest', f, [0, .62, 0], [.255, .28, .22], .1, 'body').ell('head', f, [0, 1.05, .01], [.235, .225, .22], .07, 'head').ell('chest', 'T', [0, .845, .01], [.2, .055, .185], .025, 'scarf').cap('chest', 'T', [.1, .82, .17], [.15, .63, .235], .045, .055, .015, 'scarf');
    C.paint(w, (x, y, z, t) => (t === 'body' ? Math.hypot(x / .2, (y - .5) / .31) * .2 - .2 + (z < 0 ? 1 : 0) : t === 'head' ? (z < .02 ? 1 : Math.min(Math.hypot(Math.abs(x) - .085, y - 1.07) - .092, Math.hypot(x / 1.5, y - .97) - .085)) : 1));
    C.ell('head', o, [0, 1.0, .24], [.07, .034, .09], .015, 'beak').ell('head', '#e8801a', [0, .972, .225], [.052, .022, .065], .01, 'beak'); eye(C, .085, 1.075, .178, .056, { iris: '#1c2a55', lid: f, tone: .05, big: true }); two((q) => C.extra.push({ t: 'blush', x: q * .15, y: .985, r: .03, col: '#ffa3b8' }));
    C.bone('tail1', 'hips', [0, .25, -.2]).cap('tail1', f, [0, .27, -.17], [0, .2, -.33], .07, .02, .04, 'tail'); C.extra.push({ t: 'hair', col: '#24386e', at: [0, 1.275, .02], n: 3 });
  },
  camaleon(C) {
    const f = '#18c08a', b = '#c9f7b0', d = '#0f8f78', y0 = '#ffd23c';
    biped(C, { hip: .47, hx: .12, leg: [.2, .2], legR: [.082, .06, .055], foot: [.085, .055, .135], sh: [.19, .82], arm: [.22, .21], armR: [.055, .05, .048], sleeve: .1, hand: .075, chest: .62, neck: .92, col: { arm: f, hand: d, leg: '#24315e', shin: f, foot: d } });
    C.ell('hips', '#24315e', [0, .5, 0], [.17, .12, .15], .04, 'short').ell('chest', 'T', [0, .71, 0], [.18, .2, .155], .05, 'torso');
    C.ell('head', f, [0, 1.1, .02], [.215, .185, .24], .05, 'head').ell('head', f, [0, 1.05, .2], [.145, .1, .14], .05, 'head').ell('head', b, [0, .99, .1], [.175, .075, .2], .03, 'jaw').cap('head', d, [0, 1.2, .1], [0, 1.42, -.2], .09, .085, .08, 'crest').cap('head', y0, [0, 1.29, .1], [0, 1.5, -.2], .03, .045, .02, 'crest');
    two((q) => C.ell('head', f, [q * .185, 1.15, .09], .108, .03, 'socket')); eye(C, .23, 1.155, .125, .07, { iris: '#ff5a2a', lid: d, sep: true, out: .75 }); C.extra.push({ t: 'mouth', y: 1.0, w: .15 }, { t: 'nostril', y: 1.095, x: .035, r: .01 });
    C.bone('tail1', 'hips', [0, .47, -.12]).bone('tail2', 'tail1', [0, .42, -.36]).bone('tail3', 'tail2', [0, .5, -.6]); const sp = [[0, .47, -.1, .08], [0, .4, -.28, .066], [0, .38, -.46, .056]]; for (let i = 0; i < 9; i++) { const a = -1.2 + i * .75, r = .2 * (1 - i * .085); sp.push([0, .59 + Math.sin(a) * r, -.56 - Math.cos(a) * r * .9, .05 - i * .0033]); } C.chain(['tail1', 'tail2', 'tail3'], f, sp, .03, 'tail');
    C.paint(d, (x, y, z, t) => (t === 'tail' ? Math.sin(z * 42) * .02 + .008 : t === 'head' ? Math.sin((y * 1.2 - z) * 34) * .02 + .014 + (z > .1 ? 1 : 0) : 1), .01).paint('#ffffff', (x, y, z, t) => (t === 'torso' ? Math.abs(x) - .028 : 1));
  },
  panda(C) {
    const w = '#ffffff', k = '#2b2733';
    biped(C, { hip: .44, hx: .15, leg: [.17, .17], legR: [.115, .1, .09], foot: [.105, .075, .14], sh: [.27, .86], arm: [.22, .21], armR: [.092, .085, .08], sleeve: .12, hand: .092, chest: .62, neck: 1.0, col: { arm: k, hand: k, leg: k, foot: k }, ak: .06 });
    C.ell('hips', '#ffffff', [0, .5, 0], [.28, .17, .24], .05, 'short').ell('chest', 'T', [0, .7, .015], [.29, .25, .245], .08, 'torso').ell('chest', k, [0, .9, -.01], [.22, .09, .17], .07, 'yoke');
    C.ell('head', w, [0, 1.24, .03], [.305, .265, .255], .05, 'head').ell('head', w, [0, 1.16, .21], [.135, .095, .1], .05, 'muz'); two((q) => { C.ell('head', k, [q * .225, 1.455, -.02], [.092, .092, .055], .02, 'ear'); });
    C.cap('head', 'T', [-.2, 1.38, .15], [.2, 1.38, .15], .03, .03, .01, 'band'); C.prims.pop(); C.paint('T', (x, y, z, t) => (t === 'head' ? Math.abs(y - 1.37 - z * .1) - .034 : 1), .005);
    C.paint(k, (x, y, z, t) => ((t === 'head' || t === 'muz') && z > .05 ? Math.hypot((Math.abs(x) - .118 - (1.22 - y) * .35) / .82, (y - 1.215) / 1.15) - .078 : 1)); eye(C, .112, 1.232, .247, .052, { iris: '#2a1c14', lid: k, tone: .08 }); nose(C, [0, 1.195, .302], [.038, .026, .024]); C.extra.push({ t: 'mouth', y: 1.12, w: .07 }); two((q) => C.extra.push({ t: 'blush', x: q * .215, y: 1.135, r: .035, col: '#ff9db0' }));
    C.paint('#ffffff', (x, y, z, t) => (t === 'torso' ? Math.hypot(x / 1.05, y - .74) * (z > 0 ? 1 : 9) - .085 : 1)).paint('T', (x, y, z, t) => (t === 'torso' ? Math.hypot(x / 1.05, y - .74) * (z > 0 ? 1 : 9) - .05 : 1)); C.bone('tail1', 'hips', [0, .48, -.24]).ell('tail1', w, [0, .5, -.25], .07, .02, 'tail');
  },
};

// ---------- Cara y pala ----------
const texCache = {};
function eyeTex(o) {
  const key = o.iris + (o.slit ? 's' : '') + (o.big ? 'b' : ''); if (texCache[key]) return texCache[key]; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 256); const X = 128, Y = 128, R = o.big ? 50 : 42;
  const g = x.createRadialGradient(X, Y + 10, 4, X, Y, R); g.addColorStop(0, o.iris); g.addColorStop(.75, o.iris); g.addColorStop(1, '#00000088'); x.fillStyle = o.iris; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); x.fillStyle = g; x.fill(); x.lineWidth = 5; x.strokeStyle = '#1a1420'; x.stroke();
  x.fillStyle = '#120d16'; x.beginPath(); if (o.slit) x.ellipse(X, Y, R * .7, R * .34, 0, 0, 7); else x.arc(X, Y, R * .6, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(X + R * .34, Y - R * .4, R * .3, 0, 7); x.fill(); x.beginPath(); x.arc(X - R * .34, Y + R * .4, R * .13, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (texCache[key] = t);
}
let palaG = null;
export function makePala(color) {
  if (!palaG) {
    const s = new THREE.Shape(); s.moveTo(-.022, .13); s.bezierCurveTo(-.06, .2, -.165, .24, -.165, .37); s.bezierCurveTo(-.165, .5, -.09, .565, 0, .565); s.bezierCurveTo(.09, .565, .165, .5, .165, .37); s.bezierCurveTo(.165, .24, .06, .2, .022, .13); s.closePath();
    const tri = new THREE.Path(); tri.moveTo(0, .17); tri.lineTo(-.035, .225); tri.lineTo(.035, .225); tri.closePath(); s.holes.push(tri); for (const [r, n, y] of [[0, 1, 0], [.055, 6, 0], [.105, 10, 0]]) for (let i = 0; i < n; i++) { const h = new THREE.Path(), a = i / n * 6.283; h.absarc(Math.cos(a) * r, .395 + Math.sin(a) * r, .0125, 0, 6.283, true); s.holes.push(h); void y; }
    const face = new THREE.ExtrudeGeometry(s, { depth: .034, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2, curveSegments: 10 }); face.translate(0, 0, -.017); const grip = new THREE.CapsuleGeometry(.021, .14, 4, 10); grip.translate(0, .045, 0); palaG = { face, grip };
  }
  const g = new THREE.Group(), f = new THREE.Mesh(palaG.face, new THREE.MeshStandardMaterial({ color, roughness: .32, metalness: .1 })), h = new THREE.Mesh(palaG.grip, new THREE.MeshStandardMaterial({ color: '#23212b', roughness: .8 })); f.castShadow = true; g.add(f, h); return g;
}

const geoCache = {}; let baked = null;
/** Carga las mallas precalculadas; si algo falla, se modelan en el momento. */
export async function loadBaked(url) {
  try {
    const r = await fetch(url); if (!r.ok) return; let b = await r.arrayBuffer(); const u = new Uint8Array(b, 0, 2); if (u[0] === 31 && u[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const l = new DataView(b).getUint32(0, true); baked = { h: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, l))), b, o: 4 + l };
  } catch (e) { baked = null; }
}
function fromBaked(kind) {
  const e = baked.h[kind], b = baked.b, o = baked.o, n = e.n, f = (A, off, len, k) => Float32Array.from(new A(b, o + off, len), k), g = new THREE.BufferGeometry(), set = (name, a, s) => g.setAttribute(name, new THREE.BufferAttribute(a, s)); set('position', f(Int16Array, e.p, n * 3, (v) => v / 12000), 3); set('normal', f(Int8Array, e.m, n * 3, (v) => v / 127), 3); set('color', f(Uint8Array, e.c, n * 4, (v) => (v / 255) ** 2), 4);
  set('skinIndex', Uint16Array.from(new Uint8Array(b, o + e.b, n * 4)), 4); set('skinWeight', f(Uint8Array, e.w, n * 4, (v) => v / 255), 4); const d = new Int32Array(b, o + e.i, e.t), ix = new Uint32Array(e.t); let p = 0; for (let i = 0; i < e.t; i++) { p += d[i]; ix[i] = p; } g.setIndex(new THREE.BufferAttribute(ix, 1)); return g;
}
/** Prepara (y guarda) la geometría de un personaje. */
export function sculpt(kind, cell) { const key = kind + cell; if (geoCache[key]) return geoCache[key]; const C = new Clay(); LOOK[kind](C); return (geoCache[key] = { C, geo: baked ? fromBaked(kind) : C.mesh(cell) }); }
export function makeAnimal(kind, team, cell = .024, pala = '#ffffff') {
  const { C, geo } = sculpt(kind, cell), bones = C.bones.map((b) => { const k = new THREE.Bone(); k.name = b.name; return k; }), root = new THREE.Group(), B = {}; C.bones.forEach((b, i) => { const p = b.parent < 0 ? [0, 0, 0] : C.bones[b.parent].pos; bones[i].position.set(b.pos[0] - p[0], b.pos[1] - p[1], b.pos[2] - p[2]); if (b.parent < 0) root.add(bones[i]); else bones[b.parent].add(bones[i]); B[b.name] = bones[i]; });
  const mat = clayMat(team), mesh = new THREE.SkinnedMesh(geo, mat); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; root.add(mesh); root.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(bones)); const pos = (n) => C.bones[C.map[n]].pos, H = pos('head'), local = (p, h = H) => [p[0] - h[0], p[1] - h[1], p[2] - h[2]];
  const face = { eyes: [], lids: [], mouths: {} }, std = (color, o) => new THREE.MeshStandardMaterial({ color, roughness: .35, ...o }), hd = B.head;
  for (const e of C.extra) {
    if (e.t === 'eyes') two((s) => {
      const g = new THREE.Group(), p = e.sep ? [s * e.x, e.y, e.z] : C.hit([s * e.x, e.y, 0], [0, 0, 1]); if (!e.sep) p[2] -= e.r * .3; g.position.set(...local(p)); if (e.out) g.rotation.y = s * e.out;
      const b = new THREE.Mesh(new THREE.SphereGeometry(e.r, 28, 20), new THREE.MeshPhysicalMaterial({ map: eyeTex(e), roughness: .12, clearcoat: 1, clearcoatRoughness: .05 })), l = new THREE.Mesh(new THREE.SphereGeometry(e.r * 1.1, 28, 14, 0, 6.2832, 0, 1.5708), std(e.lid, { roughness: .6 })); if (!e.sep) g.scale.set(1, 1.18, 1); const lp = new THREE.Group(); lp.add(l); g.add(b, lp); hd.add(g); face.eyes.push(b); face.lids.push({ g: lp, s, tone: e.tone || 0 });
    });
    if (e.t === 'gloss') { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), std(e.col, { roughness: .2 })); m.scale.set(...e.r); m.position.set(...local(e.c)); hd.add(m); }
    if (e.t === 'nostril') two((s) => { const p = C.hit([s * e.x, e.y, 0], [0, 0, 1]), m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), std('#1d1620')); m.scale.set(e.r, e.r * .8, e.r * .5); m.position.set(...local(p)); hd.add(m); });
    if (e.t === 'blush') { const p = C.hit([e.x, e.y, 0], [0, 0, 1]), n = C.grad(...p), m = new THREE.Mesh(new THREE.CircleGeometry(e.r, 20), new THREE.MeshBasicMaterial({ color: e.col, transparent: true, opacity: .5, depthWrite: false })); m.position.set(...local(p.map((v, i) => v + n[i] * .006))); m.lookAt(...m.position.toArray().map((v, i) => v + n[i])); hd.add(m); }
    if (e.t === 'hair') for (let i = 0; i < e.n; i++) { const a = (i - (e.n - 1) / 2) * .5, m = new THREE.Mesh(new THREE.ConeGeometry(.022, .13, 8), std(e.col, { roughness: .7 })); m.position.set(...local([e.at[0] + a * .07, e.at[1] + .02, e.at[2]])); m.rotation.set(-.35, 0, -a); m.castShadow = true; hd.add(m); }
    if (e.t === 'mouth') { // Boca proyectada sobre la cara, en tres gestos
      const line = (bend, w) => { const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * 2 - 1, p = C.hit([t * w, e.y + (t * t - .5) * bend, 0], [0, 0, 1]); pts.push(new THREE.Vector3(...local(p))); } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, .0095, 6), m = new THREE.Mesh(g, std('#2a1520', { roughness: .6 })); return m; };
      const open = () => { const w = e.w * .82, h = Math.min(.1, e.w * .75), v = [], ix = [], N = 12, M = 5; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const t = i / N * 2 - 1, y = -j / M * h * Math.sqrt(Math.max(0, 1 - t * t)), p = C.hit([t * w, e.y + .012 + y, 0], [0, 0, 1]); const l = local(p); v.push(l[0], l[1], l[2] + .007); } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; ix.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); const c = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) c.push(...(j > M * .55 ? [.95, .25, .3] : [.16, .03, .06])); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .6 })); };
      face.mouths = { smile: line(.05, e.w), sad: line(-.05, e.w * .8), open: open() }; for (const k of Object.values(face.mouths)) hd.add(k);
    }
  }
  const palas = [], put = (bone, s) => { const p = makePala(pala), y = new THREE.Vector3(0, 0, 1), z = new THREE.Vector3(s * .5, -.866, 0).cross(y).normalize(), hp = C.o.hand * .5; p.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z)); p.position.set(s * .5 * hp, -.866 * hp, C.o.hand * .5); B[bone].add(p); palas.push(p); return p; }; put('haR', -1); if (kind === 'pulpo') put('haL', 1);
  const spec = { hip: pos('hips'), th: pos('thL'), sh: pos('shL'), ft: pos('ftL'), ua: pos('uaL'), fa: pos('faL'), ha: pos('haL') };
  return { root, mesh, mat, B, face, palas, kind, spec, C, hand: C.o.hand };
}
