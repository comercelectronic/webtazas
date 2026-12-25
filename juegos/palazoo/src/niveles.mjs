import { GIMS } from './sim.mjs';
/* Aventura: cuatro mundos de seis niveles cortos, cada uno con su regla. El sexto es un jefe gigante.
   t: tipo de reto; to: meta; time: segundos; sk: lo buenos que son los rivales; mut: cambio de reglas; solo: juegas sin pareja. */
export const WORLDS = [
  { place: 'playa', prize: 'pulpo', lv: [
    { t: 'points', to: 3, sk: .02, foes: ['rana', 'panda'], items: ['big', 'ban', 'star'] },
    { t: 'target', to: 6, time: 70, sk: .2, foes: ['panda', 'gorila'] },
    { t: 'points', to: 4, sk: .1, foes: ['zorro', 'rana'], items: ['big', 'small', 'star', 'ban'] },
    { t: 'points', to: 4, sk: .14, foes: ['gorila', 'panda'], mut: 'bomb' },
    { t: 'points', to: 3, sk: .18, foes: ['pinguino', 'rana'], mut: 'coco' },
    { t: 'boss', hp: 5, sk: .2, foes: ['pulpo'] },
  ] },
  { place: 'selva', prize: 'camaleon', lv: [
    { t: 'coins', to: 15, time: 45, sk: .3, foes: ['panda', 'pulpo'] },
    { t: 'points', to: 4, sk: .24, foes: ['zorro', 'rana'], mut: 'turbo', items: ['star', 'x2'] },
    { t: 'rally', to: 15, sk: .42, foes: ['gorila', 'pinguino'] },
    { t: 'points', to: 4, sk: .28, foes: ['elefante', 'panda'], mut: 'giant', items: ['star', 'coco'] },
    { t: 'points', to: 4, sk: .3, foes: ['rana', 'pulpo'], mut: 'ban' },
    { t: 'boss', hp: 5, sk: .34, foes: ['camaleon'] },
  ] },
  { place: 'nieve', prize: 'pinguino', lv: [
    { t: 'points', to: 4, sk: .34, foes: ['zorro', 'panda'], mut: 'ice', items: ['star', 'big'] },
    { t: 'target', to: 8, time: 70, sk: .45, foes: ['rana', 'gorila'], move: 1 },
    { t: 'points', to: 4, sk: .4, foes: ['camaleon', 'pulpo'], mut: 'mini', items: ['star', 'big', 'x2'] },
    { t: 'points', to: 4, sk: .42, foes: ['gorila', 'elefante'], mut: 'fat', items: ['star', 'bomb', 'ban'] },
    { t: 'points', to: 4, sk: .44, foes: ['zorro', 'rana'], mut: 'bomb', items: ['star', 'small'] },
    { t: 'boss', hp: 6, sk: .5, foes: ['pinguino'] },
  ] },
  { place: 'feria', prize: 'elefante', lv: [
    { t: 'points', to: 4, sk: .48, foes: ['rana', 'camaleon'], mut: 'moon', items: ['star', 'x2'] },
    { t: 'coins', to: 22, time: 55, sk: .5, foes: ['gorila', 'pulpo'], mut: 'coco' },
    { t: 'rally', to: 24, sk: .6, foes: ['zorro', 'pinguino'] },
    { t: 'points', to: 6, sk: .56, foes: ['zorro', 'gorila'], wheel: 1, items: 1 },
    { t: 'points', to: 4, sk: .5, foes: ['rana', 'panda'], solo: 1, items: ['star', 'big', 'small', 'coco'] },
    { t: 'boss', hp: 7, sk: .64, foes: ['elefante'] },
  ] },
];
export const PER = 6, TOTAL = WORLDS.length * PER;
export const levelAt = (i) => ({ ...WORLDS[Math.floor(i / PER)].lv[i % PER], world: Math.floor(i / PER), n: i % PER, i, place: WORLDS[Math.floor(i / PER)].place });
/** Lo que hay que pasarle a Match para jugar un nivel. Si un rival es el tuyo o tu pareja, se cambia por otro. */
export function setup(lv, who, mate, pool) {
  const used = [who, ...(lv.solo ? [] : [mate])], foes = lv.foes.map((k) => { const n = lv.t !== 'boss' && used.includes(k) ? pool.find((m) => !used.includes(m) && !lv.foes.includes(m)) || k : k; used.push(n); return n; });
  return { cast: [who, ...(lv.solo ? [] : [mate]), ...foes], home: lv.solo ? 1 : 2, rule: { type: lv.t, to: lv.to, time: lv.time, hp: lv.hp, wheel: lv.wheel, move: lv.move }, mut: lv.mut || '', items: lv.items || [], gim: lv.t === 'boss' || lv.i < 2 ? '' : GIMS[lv.place] || '' };
}
/** Modo locura: cada dos puntos cambian las reglas. */
export const crazy = (cast, place) => ({ cast, rule: { type: 'points', to: 7, wheel: 1 }, items: 1, gim: GIMS[place] || '' });
