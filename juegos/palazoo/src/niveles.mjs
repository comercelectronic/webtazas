import { GIMS, MUTS } from './sim.mjs';
/* Aventura: nueve mundos de seis niveles cortos, cada uno con su regla. El sexto es un jefe gigante. Los cinco primeros son el primer
   acto (la Llave) y los otros cuatro, el segundo (la pluma negra).
   En el primero, cada nivel trae una sola cosa nueva: jugar, dianas, portales, bomba, gigantes con cajas y el jefe.
   t: tipo de reto; to: meta; time: segundos; sk: lo buenos que son los rivales; mut: cambio de reglas; solo: juegas sin pareja. */
export const WORLDS = [
  { place: 'azotea', prize: 'toro', lv: [
    { t: 'points', to: 3, sk: 0, foes: ['rana', 'gorila'] },
    { t: 'target', to: 5, time: 80, sk: .03, foes: ['toro', 'gorila'] },
    { t: 'points', to: 3, sk: .05, foes: ['lobo', 'rana'] },
    { t: 'points', to: 3, sk: .1, foes: ['gorila', 'camaleon'], mut: 'bomb' },
    { t: 'points', to: 3, sk: .16, foes: ['pulpo', 'rana'], mut: 'giant', items: ['star', 'big'] },
    { t: 'boss', hp: 4, sk: .07, foes: ['toro'] },
  ] },
  { place: 'playa', prize: 'pulpo', lv: [
    { t: 'points', to: 4, sk: .2, foes: ['camaleon', 'gorila'], mut: 'coco', items: ['star', 'big'] },
    { t: 'coins', to: 12, time: 45, sk: .28, foes: ['rana', 'lobo'] },
    { t: 'points', to: 4, sk: .24, foes: ['zorro', 'toro'], mut: 'mini', items: ['star', 'small', 'x2'] },
    { t: 'rally', to: 12, sk: .34, foes: ['pulpo', 'elefante'] },
    { t: 'points', to: 4, sk: .29, foes: ['gorila', 'lobo'], mut: 'fat', items: ['star', 'ban'] },
    { t: 'boss', hp: 5, sk: .3, foes: ['pulpo'] },
  ] },
  { place: 'selva', prize: 'camaleon', lv: [
    { t: 'coins', to: 15, time: 45, sk: .36, foes: ['toro', 'pulpo'] },
    { t: 'points', to: 4, sk: .36, foes: ['zorro', 'rana'], mut: 'turbo', items: ['star', 'x2'] },
    { t: 'rally', to: 15, sk: .46, foes: ['gorila', 'lobo'] },
    { t: 'points', to: 4, sk: .4, foes: ['elefante', 'toro'], mut: 'giant', items: ['star', 'coco'] },
    { t: 'points', to: 4, sk: .42, foes: ['rana', 'pulpo'], mut: 'ban' },
    { t: 'boss', hp: 5, sk: .46, foes: ['camaleon'] },
  ] },
  { place: 'nieve', prize: 'lobo', lv: [
    { t: 'points', to: 4, sk: .48, foes: ['zorro', 'toro'], mut: 'ice', items: ['star', 'big'] },
    { t: 'target', to: 8, time: 80, sk: .5, foes: ['rana', 'gorila'], move: 1 },
    { t: 'points', to: 4, sk: .52, foes: ['camaleon', 'pulpo'], mut: 'mini', items: ['star', 'big', 'x2'] },
    { t: 'points', to: 4, sk: .55, foes: ['gorila', 'elefante'], mut: 'fat', items: ['star', 'bomb', 'ban'] },
    { t: 'points', to: 4, sk: .57, foes: ['zorro', 'rana'], mut: 'bomb', items: ['star', 'small'] },
    { t: 'boss', hp: 5, sk: .47, foes: ['lobo'] },
  ] },
  { place: 'feria', prize: 'elefante', lv: [
    { t: 'points', to: 4, sk: .62, foes: ['rana', 'camaleon'], mut: 'moon', items: ['star', 'x2'] },
    { t: 'coins', to: 22, time: 55, sk: .6, foes: ['gorila', 'pulpo'], mut: 'coco' },
    { t: 'rally', to: 24, sk: .66, foes: ['zorro', 'lobo'] },
    { t: 'points', to: 6, sk: .68, foes: ['zorro', 'gorila'], wheel: 1, items: 1 },
    { t: 'points', to: 4, sk: .58, foes: ['rana', 'toro'], solo: 1, items: ['star', 'big', 'small', 'coco'] },
    { t: 'boss', hp: 8, sk: .8, foes: ['elefante'] },
  ] },
  { place: 'puerto', prize: 'tiburon', lv: [
    { t: 'points', to: 4, sk: .62, foes: ['hiena', 'gorila'], items: ['star', 'big'] },
    { t: 'paint', to: 7, time: 85, sk: .5, foes: ['pulpo', 'rana'] },
    { t: 'points', to: 4, sk: .66, foes: ['lobo', 'elefante'], mut: 'turbo', items: ['star', 'x2'] },
    { t: 'streak', to: 3, time: 90, sk: .52, foes: ['zorro', 'toro'] },
    { t: 'points', to: 5, sk: .68, foes: ['tiburon', 'camaleon'], mut: 'bomb', items: ['star', 'small'] },
    { t: 'boss', hp: 7, sk: .74, foes: ['tiburon'] },
  ] },
  { place: 'canon', prize: 'hiena', lv: [
    { t: 'points', to: 5, sk: .7, foes: ['hiena', 'lobo'], mut: 'giant', items: ['star', 'coco'] },
    { t: 'perf', to: 6, time: 80, sk: .5, foes: ['cocodrilo', 'rana'] },
    { t: 'rally', to: 28, sk: .7, foes: ['toro', 'cuervo'] },
    { t: 'points', to: 5, sk: .72, foes: ['camaleon', 'tiburon'], mut: 'ban', items: ['star', 'bomb', 'x2'] },
    { t: 'coins', to: 26, time: 58, sk: .66, foes: ['zorro', 'gorila'], mut: 'ice' },
    { t: 'boss', hp: 7, sk: .78, foes: ['hiena'] },
  ] },
  { place: 'metro', prize: 'cocodrilo', lv: [
    { t: 'points', to: 5, sk: .74, foes: ['cocodrilo', 'pulpo'], mut: 'mini', items: ['star', 'big', 'x2'] },
    { t: 'paint', to: 8, time: 90, sk: .6, foes: ['elefante', 'hiena'] },
    { t: 'points', to: 4, sk: .66, foes: ['lobo', 'cuervo'], solo: 1, items: ['star', 'big', 'small'] },
    { t: 'target', to: 12, time: 80, sk: .68, foes: ['rana', 'tiburon'], move: 1 },
    { t: 'streak', to: 4, time: 120, sk: .6, foes: ['zorro', 'elefante'] },
    { t: 'boss', hp: 8, sk: .82, foes: ['cocodrilo'] },
  ] },
  { place: 'torre', prize: 'cuervo', lv: [
    { t: 'points', to: 5, sk: .8, foes: ['cuervo', 'pulpo'], mut: 'moon', items: ['star', 'x2'] },
    { t: 'perf', to: 8, time: 85, sk: .6, foes: ['lobo', 'gorila'] },
    { t: 'points', to: 7, sk: .8, foes: ['hiena', 'tiburon'], wheel: 1, items: 1 },
    { t: 'paint', to: 8, time: 95, sk: .68, foes: ['camaleon', 'cocodrilo'] },
    { t: 'points', to: 6, sk: .88, foes: ['cuervo', 'zorro'], items: ['star'] },
    { t: 'boss', hp: 10, sk: .9, foes: ['cuervo'] },
  ] },
];
/** Cuánto aflojan los rivales en los primeros niveles (ver Bot.suave): el primer partido casi no se puede perder. */
export const SUAVE = [1, 0, 1, 1, .4];
export const PER = 6, TOTAL = WORLDS.length * PER;
export const levelAt = (i) => ({ ...WORLDS[Math.floor(i / PER)].lv[i % PER], world: Math.floor(i / PER), n: i % PER, i, place: WORLDS[Math.floor(i / PER)].place });
/** Tras perder n veces seguidas un nivel que no va de puntos, pide un poco menos: ahí no ayuda que los rivales jueguen peor. */
export const alivia = (lv, n) => (n > 0 && /^(target|coins|rally|paint|streak|perf)$/.test(lv.t) ? { ...lv, to: Math.max(2, Math.ceil(lv.to * (1 - .17 * Math.min(5, n)))) } : lv);
/** Lo que hay que pasarle a Match para jugar un nivel. Si un rival es el tuyo o tu pareja, se cambia por otro. riv: tu primer rival, que sale en los niveles 1 y 3 hasta que se une. */
export function setup(lv, who, mate, pool, riv = '') {
  const used = [who, ...(lv.solo ? [] : [mate])], foes = (riv && (lv.i === 0 || lv.i === 2) ? [riv, ...lv.foes.filter((k) => k !== riv)].slice(0, lv.foes.length) : lv.foes).map((k) => { const n = lv.t !== 'boss' && used.includes(k) ? pool.find((m) => !used.includes(m) && !lv.foes.includes(m)) || k : k; used.push(n); return n; });
  return { cast: [who, ...(lv.solo ? [] : [mate]), ...foes], home: lv.solo ? 1 : 2, rule: { type: lv.t, to: lv.to, time: lv.time, hp: lv.hp, wheel: lv.wheel, move: lv.move }, mut: lv.mut || '', items: lv.items || [], gim: lv.t === 'boss' || lv.i < 2 || lv.i === 3 ? '' : GIMS[lv.place] || '' };
}
/** Modo locura: cada dos puntos cambian las reglas. */
export const crazy = (cast, place) => ({ cast, rule: { type: 'points', to: 7, wheel: 1 }, items: 1, gim: GIMS[place] || '' });
/** Partido de Liga: a 5 puntos en una pista limpia. Sin cajas, sin reglas raras y sin nada en el suelo: gana quien juega mejor. */
export const league = (cast) => ({ cast, rule: { type: 'points', to: 5 }, mut: '', items: [], gim: '' });
