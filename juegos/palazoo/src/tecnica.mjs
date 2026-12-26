/* Técnica: la nota de cada partido, con lo que toca mejorar, y las medallas de la prueba de dianas. */
export const BALLS = 15, MEDALS = [['bronce', 300], ['plata', 1000], ['oro', 2400], ['leyenda', 4500]], LETTERS = [['S', 84], ['A', 64], ['B', 42], ['C', 18], ['D', 0]];
/** Medalla que corresponde a unos puntos: 0 ninguna, 4 leyenda. */
export const medal = (n) => MEDALS.filter((m) => n >= m[1]).length;
/** Nota de 0 a 100 según lo limpios que son los golpes, lo bien puestos que van y las bolas que se van fuera por exceso de fuerza. */
export function grade(g) {
  const h = g.hits | 0; if (h < 5) return null; const p = (g.perfect | 0) / h, e = (g.edge | 0) / h, o = (g.over | 0) / h, a = Math.min(1, p / .7), b = Math.min(1, e / .45);
  const n = Math.round(Math.max(0, Math.min(1, a * .6 + b * .4 - o * 2.2)) * 100), l = LETTERS.find((k) => n >= k[1])[0], tip = o > .08 ? 'over' : n >= 84 ? 'top' : a * .6 <= b * .6 ? 'perf' : 'edge'; return { n, l, tip };
}
