/* Liga: trofeos, divisiones y premios. Y lo que mejora cada animal cuanto más juegas con él. Sin dibujo. */
export const DIVS = [
  { id: 'barrio', at: 0, coins: 0 }, { id: 'bronce', at: 100, coins: 60, trail: 'acido' }, { id: 'plata', at: 250, coins: 100, trail: 'hielo' }, { id: 'oro', at: 450, coins: 150, trail: 'lava' },
  { id: 'platino', at: 700, coins: 200, trail: 'glitch' }, { id: 'diamante', at: 1000, coins: 300, trail: 'arcoiris' }, { id: 'leyenda', at: 1400, coins: 500, trail: 'vacio' },
];
export const divOf = (cup) => { let k = 0; DIVS.forEach((d, i) => { if (cup >= d.at) k = i; }); return k; };
/** Lo buenos que son los rivales con esos trofeos. */
export const skillOf = (cup) => Math.min(.98, .08 + .86 * Math.min(1, cup / 1400) ** .8 + Math.max(0, cup - 1400) / 20000);
/** Trofeos que se ganan o se pierden. No se baja de división, y tres victorias seguidas o más dan extra.
    foe: trofeos de los rivales, si son personas. Ganar a quien va por encima da más, y perder contra quien va por debajo cuesta más. */
export function result(cup, win, { mine = 0, theirs = 0, run = 0, foe = cup } = {}) {
  const k = divOf(cup), gap = Math.max(-1, Math.min(1, (foe - cup) / 250)) || 0, d = win ? 24 + Math.min(8, Math.max(0, mine - theirs) * 2) + Math.min(10, Math.max(0, run - 1) * 3) + Math.round(gap * 8) : -(6 + k * 3) + Math.round(gap * (3 + k)), to = Math.max(DIVS[k].at, cup + d); return { cup: to, d: to - cup, up: divOf(to) > k ? divOf(to) : 0 };
}
/** Nivel de cada animal: del 1 al 10. */
export const XP = [0, 60, 150, 270, 420, 600, 810, 1050, 1320, 1620];
export const levelOf = (xp) => { let k = 1; XP.forEach((v, i) => { if (xp >= v) k = i + 1; }); return k; };
export const PERK = { 3: 'evo', 5: 'quick', 7: 'evo', 10: 'gold' };
export const nextPerk = (l) => [3, 5, 7, 10].find((k) => k > l) || 0;
/** Experiencia de un partido. */
export const earn = (win, g = {}) => Math.min(95, 12 + (win ? 22 : 0) + (g.hits | 0) + (g.winners | 0) * 4 + (g.perfect | 0) + (g.smash | 0) * 2);
