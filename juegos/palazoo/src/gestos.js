/* La manera de ser de cada personaje: cómo corre, cómo espera, cómo celebra un punto y cómo se enfada al perderlo.
   Las posturas usan el marco del cuerpo de anima.js: +z delante, +y arriba, -x la derecha (la mano de la pala).
   Un número es una función del tiempo en segundos que devuelve { p: postura, k: rapidez, ... } y, si quiere, lo que hace el cuerpo:
   x, y, z desplazan; ry gira; rx es voltereta; rz balancea; hp, hy y hz mueven la cabeza; low agacha; tl hace girar la pala; L y R mueven los pies. */
const S = Math.sin, TAU = Math.PI * 2, C1 = (v) => Math.max(0, Math.min(1, v)), ease = (v) => { const t = C1(v); return t * t * (3 - 2 * t); }, arc = (t, a, b) => { const u = (t - a) / (b - a); return u > 0 && u < 1 ? 4 * u * (1 - u) : 0; }, abs = Math.abs;

/** cad: zancada larga y lenta (más de 1) o pasos cortos. up: cuánto levanta el pie. bob y roll: bote y balanceo al correr. lean: cuánto se inclina.
    low: lo agachado que va. wide: pies separados. arm: braceo. hop: corre a saltos. toe: botecitos mientras espera. sway: peso de un pie a otro. */
export const ESTILO = {
  zorro: { cad: .9, up: 1.15, bob: 1.15, roll: .5, lean: 1.1, low: .02, wide: 1, arm: 1, hop: 0, toe: 1.25, sway: .7 },
  lobo: { cad: 1.08, up: 1, bob: .75, roll: .45, lean: 1.6, low: .055, wide: 1.1, arm: 1.2, hop: 0, toe: .7, sway: .9 },
  gorila: { cad: 1.16, up: .8, bob: .85, roll: 2.1, lean: 1.3, low: .065, wide: 1.25, arm: .75, hop: 0, toe: .2, sway: 1.7 },
  toro: { cad: 1.12, up: .95, bob: .95, roll: 1.2, lean: 2, low: .05, wide: 1.15, arm: 1.2, hop: 0, toe: .3, sway: 1.2 },
  rana: { cad: 1.05, up: 1.5, bob: 1, roll: 0, lean: 1, low: .1, wide: 1.35, arm: .5, hop: 1, toe: 1, sway: .5 },
  pulpo: { cad: .82, up: .75, bob: .45, roll: 1.4, lean: .7, low: .02, wide: .92, arm: .7, hop: 0, toe: .35, sway: 2.1 },
  camaleon: { cad: 1, up: 1.25, bob: .5, roll: .7, lean: 1, low: .085, wide: 1.15, arm: .55, hop: 0, toe: .35, sway: 1.2, rock: 1 },
  elefante: { cad: 1.2, up: .75, bob: 1.35, roll: 2.6, lean: .8, low: .03, wide: 1.15, arm: .6, hop: 0, toe: .1, sway: 1.9 },
  tiburon: { cad: 1.1, up: .85, bob: .5, roll: 1.7, lean: 1.9, low: .045, wide: 1.1, arm: .9, hop: 0, toe: .25, sway: 2.2 },
  hiena: { cad: .86, up: 1.35, bob: 1.35, roll: 1.1, lean: 1.4, low: .07, wide: 1.05, arm: 1.25, hop: 0, toe: 1.4, sway: 1.1 },
  cocodrilo: { cad: 1.24, up: .7, bob: .7, roll: 1.9, lean: .5, low: .03, wide: 1.3, arm: .7, hop: 0, toe: .1, sway: 2 },
  cuervo: { cad: 1.02, up: 1.1, bob: .6, roll: .25, lean: 1.75, low: .03, wide: .85, arm: .45, hop: 0, toe: .6, sway: .6 },
};

/** Posturas que no son golpes. Se suman a las de anima.js. */
export const POSTURAS = (P) => ({
  puno: P([-.55, -.8, -.2], [-.3, .05, .95], [-.2, .5, .85], [.4, -.15, .9], [-.05, .98, .15], { ln: -.04, hy: -.03, hp: -.12, tw: .18, nw: 1 }), puno2: P([-.5, -.8, -.3], [-.3, -.1, .95], [-.2, .4, .9], [.5, -.75, .3], [-.15, .55, .82], { ln: .24, hy: -.09, hp: .1, tw: -.2, nw: 1 }),
  aull: P([-.6, -.72, -.36], [-.48, -.82, .25], [-.42, -.62, .66], [.6, -.72, -.36], [.48, -.82, .25], { ln: -.34, hp: -1.05 }), flex: P([-.98, .18, .05], [-.12, .98, .1], [.1, .98, -.1], [.98, .18, .05], [.12, .98, .1], { ln: -.1, hp: .05 }),
  embi: P([-.55, -.8, -.25], [-.35, -.65, .65], [-.3, -.35, .88], [.55, -.8, -.25], [.35, -.65, .65], { ln: .82, hy: -.09, hp: .35 }), cab: P([-.86, .34, .3], [.5, .84, .02], [.32, .9, -.25], [.86, .34, .3], [-.5, .84, .02], { ln: .16, hp: .42, nw: 1 }),
  jar: P([-.86, -.5, -.12], [.56, -.6, .4], [.1, -.92, .36], [.86, -.5, -.12], [-.56, -.6, .4], { ln: -.05, hp: -.1 }), cuer: P([-.3, -.76, .55], [.42, .38, .84], [.36, .9, .12], [.35, -.72, .58], [-.42, .42, .8], { ln: .12, hp: .55, nw: 1 }),
  gol0: P([-.32, .86, -.1], [0, .82, -.5], [0, .5, -.85], [.45, -.5, .6], [-.2, .2, .92], { ln: -.16, tw: -.3, hp: .1, nw: 1 }), gol1: P([-.12, -.55, .82], [.12, -.86, .5], [.1, -.72, .68], [.5, -.75, .2], [.1, -.3, .9], { ln: .85, hy: -.11, hp: .3, tw: .32, nw: 1 }),
  enco: P([-.42, -.88, .12], [-.72, .22, .66], [-.72, .4, .5], [.42, -.88, .12], [.72, .22, .66], { ln: -.04, hp: .08 }), abre: P([-.9, .32, .2], [-.6, .76, .22], [-.3, .95, .1], [.9, .32, .2], [.6, .76, .22], { ln: -.24, hp: -.4 }),
  oido: P([-.42, -.86, .22], [-.12, -.45, .88], [.1, .5, .85], [.9, .12, .32], [-.52, .85, .04], { tw: .28, rl: -.12, hp: -.05 }), baja: P([-.2, -.95, .2], [-.04, -.9, .42], [0, -.45, .9], [.2, -.95, .2], [.04, -.9, .42], { ln: .5, hp: .62, hy: -.05 }),
  aga: P([-.4, -.8, -.4], [-.2, -.7, -.65], [-.3, -.5, -.8], [.4, -.8, -.4], [.2, -.7, -.65], { ln: .7, hy: -.17, hp: -.2 }), rodi: P([-.5, -.75, .3], [.3, -.4, .85], [.2, .3, .9], [.5, -.75, .3], [-.3, -.4, .85], { ln: .5, hy: -.13, hp: .1 }),
  // Tiburón: los brazos son la mandíbula. Hiena: carcajada y guitarra. Cuervo: alas, reverencia y capa cerrada. Cocodrilo: señalarse la cadena.
  mand0: P([-.18, .5, .85], [.16, .5, .85], [.1, .35, .93], [.2, -.62, .75], [-.14, -.42, .9], { ln: .14, hp: -.16 }), mand1: P([-.18, -.05, .98], [.16, -.04, .98], [.05, .02, 1], [.2, -.22, .95], [-.14, -.04, .98], { ln: .22, hp: .12 }), nada: P([-.62, -.62, -.48], [-.5, -.7, -.5], [-.4, -.5, -.77], [.62, -.62, -.48], [.5, -.7, -.5], { ln: .55, hp: -.35, hy: -.06 }),
  risa: P([-.72, -.68, .12], [.72, -.2, .66], [.2, .5, .85], [.72, -.68, .12], [-.72, -.3, .62], { ln: -.24, hp: -.42 }), risa2: P([-.6, -.75, .28], [.66, -.42, .62], [.1, -.4, .9], [.6, -.75, .28], [-.66, -.45, .6], { ln: .52, hp: .3, hy: -.06 }), guit: P([-.62, -.74, .22], [.52, -.28, .8], [.92, .32, .2], [.82, -.4, .4], [.2, .55, .8], { ln: -.08, tw: .12, hp: .2 }), guit2: P([-.62, -.74, .22], [.4, -.62, .68], [.92, .32, .2], [.82, -.4, .4], [.3, .42, .85], { ln: .16, tw: -.05, hp: .5 }),
  alas0: P([-.86, .48, -.16], [-.88, .46, .1], [-.75, .65, 0], [.86, .48, -.16], [.88, .46, .1], { ln: -.12, hp: -.22 }), alas1: P([-.86, -.4, -.3], [-.84, -.5, -.1], [-.8, -.6, 0], [.86, -.4, -.3], [.84, -.5, -.1], { ln: .24, hp: -.1 }), reve: P([-.3, -.62, .72], [.78, .1, .62], [.9, .3, .2], [.72, -.1, -.68], [.8, .22, -.56], { ln: 1, hp: .4, hy: -.08 }), capa: P([-.5, -.35, .79], [.9, .22, .36], [.75, .6, .2], [.5, -.35, .79], [-.9, .12, .42], { ln: .2, hp: .3 }),
  cade: P([-.42, -.86, .22], [-.12, -.45, .88], [.1, .5, .85], [.68, -.66, .3], [-.86, .38, .34], { ln: -.12, hp: -.2 }),
});

/** Celebraciones: dos por personaje, y se elige una cada vez. */
export const FIESTA = {
  zorro: [
    (t) => ({ p: S(t * 19) > 0 ? 'puno' : 'puno2', k: 22, y: abs(S(t * 9.5)) * .1, ry: S(t * 4) * .3, open: 1 }),
    (t) => (t < .2 ? { p: 'rodi', k: 18, low: .06 } : t < .85 ? { p: 'up', k: 20, y: arc(t, .2, .82) * .72, ry: ease((t - .2) / .6) * TAU, open: 1 } : { p: 'reta', k: 13 }),
  ],
  lobo: [
    (t) => ({ p: 'aull', k: 10, hp: S(t * 30) * .03 * C1(t * 3), low: .03, open: 1 }),
    (t) => (t < .28 ? { p: 'puno', k: 16 } : t < .8 ? { p: 'puno2', k: 34, low: .05, z: .12, L: [0, 0, .18], R: [0, 0, -.12], open: 1 } : { p: 'cruz', k: 10 }),
  ],
  gorila: [
    (t) => ({ p: 'pound', k: 14, golpes: 1, low: .05, hp: -.25, rz: S(t * 15) * .06, open: 1 }),
    (t) => ({ p: 'flex', k: 12, rz: S(t * 5) * .16, ry: S(t * 2.5) * .5, low: .03 + abs(S(t * 5)) * .03, open: 1 }),
  ],
  toro: [
    (t) => (t < .85 ? { p: 'embi', k: 15, R: [0, abs(S(t * 11)) * .05, -.1 - S(t * 11) * .2], hy: S(t * 7) * .15, polvo: 1 } : { p: 'flex', k: 16, y: arc(t, .85, 1.1) * .16, open: 1 }),
    (t) => ({ p: 'flex', k: 14, ry: (S(t * 6) > 0 ? .55 : -.55), hp: S(t * 12) * .14, open: 1 }),
  ],
  rana: [
    (t) => (t < .24 ? { p: 'aga', k: 22, low: .16 } : t < 1 ? { p: 'up', k: 24, y: arc(t, .24, .98) * 1.25, rx: -ease((t - .28) / .62) * TAU, tuck: 1, open: 1 } : { p: 'up', k: 12, low: .1 * (1 - C1((t - 1) * 4)), open: 1 }),
    (t) => ({ p: S(t * 13) > 0 ? 'up' : 'aga', k: 20, y: abs(S(t * 6.5)) * .5, tuck: 1, open: 1 }),
  ],
  pulpo: [
    (t) => ({ p: S(t * 9) > 0 ? 'b10' : 'b11', k: 9, x: S(t * 4.5) * .12, rz: S(t * 4.5) * .12, ry: S(t * 3) * .3 }),
    (t) => ({ p: 'b12', k: 13, ry: ease(t / 1.2) * TAU * 1.5, y: abs(S(t * 5)) * .06, open: 1 }),
  ],
  camaleon: [
    (t) => ({ p: ['b7', 'b9', 'b8', 'b9'][Math.floor(t * 4.6) % 4], k: 40, ry: [0, .55, 0, -.55][Math.floor(t * 4.6) % 4] }),
    (t) => (t < .7 ? { p: 'oido', k: 13, ry: -.5, hy: S(t * 5) * .1 } : { p: 'reta', k: 16, z: .1 }),
  ],
  elefante: [
    (t) => ({ p: 'abre', k: 12, L: [0, Math.max(0, S(t * 9)) * .17, 0], R: [0, Math.max(0, -S(t * 9)) * .17, 0], rz: S(t * 9) * .12, trompa: 1, pisa: 9, open: 1 }),
    (t) => ({ p: S(t * 7) > 0 ? 'b5' : 'b6', k: 11, x: S(t * 7) * .1, rz: S(t * 7) * .1, trompa: S(t * 7) }),
  ],
  tiburon: [
    (t) => ({ p: S(t * 15) > 0 ? 'mand0' : 'mand1', k: 26, open: S(t * 15) > 0 ? 1 : 0, ry: S(t * 3) * .45, low: .04, z: S(t * 15) > 0 ? 0 : .06 }),
    (t) => (t < .22 ? { p: 'nada', k: 18, low: .12 } : t < .95 ? { p: 'up', k: 24, y: arc(t, .22, .93) * .95, ry: ease((t - .24) / .64) * TAU * 2, open: 1 } : { p: 'flex', k: 14, low: .05 * (1 - C1((t - .95) * 4)), open: 1 }),
  ],
  hiena: [
    (t) => ({ p: S(t * 2.6) > -.2 ? 'risa' : 'risa2', k: 12, y: abs(S(t * 17)) * .035, hp: S(t * 34) * .05, rz: S(t * 5) * .05, open: 1 }),
    (t) => ({ p: S(t * 17) > 0 ? 'guit' : 'guit2', k: 24, hp: S(t * 17) * .3, low: .05, ry: -.35 + S(t * 3) * .25, R: [0, .02, .1], open: 1 }),
  ],
  cocodrilo: [
    (t) => ({ p: 'cruz', k: 12, hp: S(t * 9) * .16, low: .02 + abs(S(t * 4.5)) * .035, rz: S(t * 4.5) * .06 }),
    (t) => (t < .9 ? { p: 'cade', k: 13, hp: S(t * 9) * .08, ry: S(t * 4) * .2 } : { p: 'abre', k: 11, ry: S(t * 2) * .35, open: 1 }),
  ],
  cuervo: [
    (t) => ({ p: S(t * 12) > 0 ? 'alas0' : 'alas1', k: 17, y: (.22 + S(t * 12 - 1) * .07) * C1(t * 3), tuck: .4, ry: S(t * 2) * .3, open: 1 }),
    (t) => (t < .3 ? { p: 'alas0', k: 15 } : t < 1.3 ? { p: 'reve', k: 12, R: [0, 0, -.16] } : { p: 'cruz', k: 11, hp: -.1 }),
  ],
};
/** Enfados: igual, dos por personaje. ang: cejas de rabia; si no, cara de pena. no: dice que no con la cabeza. pum: en qué momento da el golpe en el suelo. */
export const ENFADO = {
  zorro: [
    (t) => (t < .75 ? { p: 'cab', k: 14, no: .22, low: .03 } : { p: 'baja', k: 7 }),
    (t) => (t < .9 ? { p: 'cuer', k: 12, tl: S(t * 14) * .5, ang: 1 } : { p: 'enco', k: 13, no: .15, ang: 1 }),
  ],
  lobo: [
    (t) => ({ p: 'jar', k: 9, hp: t < .8 ? -.75 : .3, no: t < .8 ? 0 : .2, ang: 1 }),
    (t) => (t < .45 ? { p: 'gol0', k: 15, ang: 1 } : { p: 'baja', k: 5, no: .14 }),
  ],
  gorila: [
    (t) => { const u = t % .62; return { p: t > 1.3 ? 'jar' : u < .3 ? 'gol0' : 'gol1', k: u < .3 ? 17 : 34, low: u < .3 ? 0 : .07, ang: 1, open: u >= .3 ? 1 : 0, pum: [.36, .98] }; },
    (t) => ({ p: 'jar', k: 10, no: .42, rz: S(t * 5) * .05, ang: 1 }),
  ],
  toro: [
    (t) => ({ p: 'embi', k: 14, R: [0, abs(S(t * 12)) * .05, -.08 - S(t * 12) * .22], hy: S(t * 9) * .22, polvo: 1, ang: 1, humo: 1 }),
    (t) => (t < .34 ? { p: 'gol0', k: 17, ang: 1 } : { p: t < 1 ? 'gol1' : 'jar', k: t < 1 ? 36 : 9, low: t < 1 ? .06 : 0, ang: 1, open: t < .7 ? 1 : 0, pum: [.4], humo: t > .9 ? 1 : 0 }),
  ],
  rana: [
    (t) => (t < .5 ? { p: 'enco', k: 13, ang: 1 } : { p: 'enco', k: 13, R: t < .85 ? [0, .1 * arc(t, .5, .85), .34 * arc(t, .5, .85)] : [0, 0, 0], ang: 1, low: .02 }),
    (t) => ({ p: 'aga', k: 9, low: .16, hp: .75, no: .12 }),
  ],
  pulpo: [
    (t) => ({ p: 'enco', k: 11, rz: S(t * 5) * .1, no: .25 }),
    (t) => ({ p: 'cab', k: 10, x: S(t * 6) * .06, rz: S(t * 6) * .09, ang: 1 }),
  ],
  camaleon: [
    (t) => ({ p: 'cuer', k: 10, tl: Math.floor(t * 4) * .8, no: t > .9 ? .2 : 0, ang: 1 }),
    (t) => ({ p: 'jar', k: 12, no: .3, z: S(t * 9) * .03, ang: 1 }),
  ],
  elefante: [
    (t) => ({ p: t < .4 ? 'cast' : 'baja', k: 11, R: [0, t < .4 ? .2 * C1(t * 5) : 0, 0], low: t > .4 && t < .6 ? .06 : 0, ang: t < .8 ? 1 : 0, pum: [.44] }),
    (t) => ({ p: 'baja', k: 7, no: .32, rz: S(t * 4) * .06 }),
  ],
  tiburon: [
    (t) => (t < .8 ? { p: S(t * 24) > 0 ? 'mand0' : 'mand1', k: 32, ang: 1, open: S(t * 24) > 0 ? 1 : 0, no: .2 } : { p: 'jar', k: 9, no: .25, ang: 1 }),
    (t) => ({ p: 'nada', k: 11, ry: S(t * 4) * .5, low: .06, ang: 1, x: S(t * 4) * .1 }),
  ],
  hiena: [
    (t) => (t < .75 ? { p: 'risa2', k: 13, y: abs(S(t * 17)) * .03, open: 1 } : { p: t < 1.05 ? 'gol0' : 'gol1', k: t < 1.05 ? 20 : 36, low: t < 1.05 ? 0 : .06, ang: 1, open: 1, pum: [1.12] }),
    (t) => ({ p: 'cab', k: 14, no: .4, ang: 1, x: S(t * 9) * .07, rz: S(t * 9) * .06 }),
  ],
  cocodrilo: [
    (t) => ({ p: 'cruz', k: 9, hy: -.5 * C1(t * 3), hp: .1, ang: 1, R: [0, Math.max(0, S(t * 11)) * .05, 0] }),
    (t) => (t < .6 ? { p: 'enco', k: 11, no: .2 } : { p: 'cuer', k: 9, tl: S(t * 6) * .3, ang: 1 }),
  ],
  cuervo: [
    (t) => ({ p: 'capa', k: 11, ry: .9 * ease(t * 1.6), hp: .1, ang: 1 }),
    (t) => (t < .5 ? { p: 'cuer', k: 12, tl: ease(t * 2) * TAU, ang: 1 } : { p: 'jar', k: 9, hp: -.7 * arc(t, .5, 1.5), no: t > 1.2 ? .15 : 0, ang: 1 }),
  ],
};
/** Lo que hace cada uno mientras espera el saque. u va de 0 a 1; d, lo que dura. */
export const ESPERA = {
  zorro: [{ d: .95, f: (u) => ({ tl: ease(u) * TAU * 2, k: 12 }) }, { d: 1.2, f: () => ({ p: 'hombro', k: 9 }) }], lobo: [{ d: 1.1, f: (u) => ({ hz: S(u * TAU) * .42, hp: .12, k: 9 }) }, { d: 1.2, f: () => ({ p: 'cuer', k: 9 }) }],
  gorila: [{ d: 1.1, f: (u) => ({ rz: S(u * TAU) * .16, hz: S(u * TAU) * -.2, k: 9 }) }, { d: .7, f: () => ({ p: 'pound', k: 12, golpes: 1 }) }], toro: [{ d: 1.1, f: (u) => ({ p: 'embi', k: 9, R: [0, abs(S(u * TAU * 1.5)) * .05, -.08 - S(u * TAU * 1.5) * .18], polvo: 1 }) }, { d: .9, f: (u) => ({ hy: S(u * TAU * 2) * .35 * (1 - u), k: 9 }) }],
  rana: [{ d: .95, f: (u) => ({ y: abs(S(u * Math.PI * 3)) * .13, low: .05 }) }, { d: 1.1, f: () => ({ p: 'hombro', k: 9 }) }], pulpo: [{ d: 1.3, f: (u) => ({ p: S(u * TAU) > 0 ? 'b10' : 'b11', k: 6, rz: S(u * TAU) * .08 }) }, { d: .9, f: (u) => ({ tl: ease(u) * -TAU * 2, k: 12 }) }],
  camaleon: [{ d: 1.2, f: (u) => ({ z: S(u * TAU * 3) * .06, hy: S(u * TAU) * .4 }) }, { d: 1.1, f: () => ({ p: 'cuer', k: 9 }) }], elefante: [{ d: 1.1, f: (u) => ({ R: [0, Math.max(0, S(u * TAU)) * .12, 0], L: [0, Math.max(0, -S(u * TAU)) * .12, 0], rz: S(u * TAU) * .08, pisa: TAU / 1.1 }) }, { d: 1.1, f: () => ({ trompa: 1, hp: -.2 }) }],
  tiburon: [{ d: 1.2, f: (u) => ({ ry: S(u * TAU) * .28, rz: S(u * TAU) * .07, hz: S(u * TAU) * -.12, k: 9 }) }, { d: .8, f: (u) => ({ p: S(u * TAU * 2) > 0 ? 'mand0' : 'mand1', k: 24, open: S(u * TAU * 2) > 0 ? 1 : 0 }) }], hiena: [{ d: .9, f: (u) => ({ p: 'risa', k: 13, y: abs(S(u * 17)) * .025, open: 1 }) }, { d: 1.1, f: (u) => ({ tl: ease(u) * TAU * 3, k: 12, hz: S(u * TAU) * .2 }) }],
  cocodrilo: [{ d: 1.2, f: (u) => ({ hz: S(u * TAU) * .3, hp: .05, low: abs(S(u * TAU)) * .03, k: 8 }) }, { d: 1.1, f: () => ({ p: 'cade', k: 9 }) }], cuervo: [{ d: 1.1, f: (u) => ({ hz: S(u * TAU) * .38, hy: S(u * TAU * 2) * .2, k: 14 }) }, { d: 1.1, f: (u) => ({ p: S(u * TAU * 1.5) > 0 ? 'alas0' : 'alas1', k: 10, y: abs(S(u * TAU * 1.5)) * .05 }) }],
};
