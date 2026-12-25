/* Regalo de cada día: cuanto más se vuelve, mejor. No hace falta que sean días seguidos: saltarse uno no quita nada. Sin dibujo. */
export const SEMANA = [20, 30, 40, 50, 60, 80, 120];
/** Lo guardado, revisado: d es el último día cobrado y n, cuántos días se han cobrado en total. */
export const revisa = (o) => ({ d: o && typeof o.d === 'string' ? o.d.slice(0, 10) : '', n: Math.max(0, Math.min(9999, (o && o.n) | 0)) });
/** Se cobra uno por día. Quien acaba de llegar lo ve después de su primer partido. */
export const toca = (o, day, games) => games > 0 && o.d !== day;
/** Cómo va la semana: en qué casilla está el regalo que toca y cuántas monedas trae. */
export const casilla = (o) => o.n % SEMANA.length;
/** Cobra el de hoy. Al séptimo día, además, la pala Neón. */
export function cobra(o, day) { const i = casilla(o), coins = SEMANA[i]; o.d = day; o.n++; return { coins, i, pala: o.n === SEMANA.length }; }
