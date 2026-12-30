/* Quien empieza elige un jugador entre tres: otro es su pareja y el tercero, su primer rival, que se une al ganarle.
   Y las tres misiones de cada personaje, que se van llenando partido a partido. Sin dibujo. */
export const INI = ['zorro', 'gorila', 'rana'], PAREJA = { zorro: 'gorila', gorila: 'rana', rana: 'zorro' }, JOIN = 2;
/** El que falta: primer rival de quien empezó con ini. '' en las partidas de antes de poder elegir. */
export const rivalDe = (ini) => (PAREJA[ini] ? INI.find((k) => k !== ini && k !== PAREJA[ini]) : '');
/** Si el tercero ya se ha unido: al pasar el nivel 3, o siempre en las partidas antiguas. */
export const unido = (ini, st) => !rivalDe(ini) || !!st[JOIN];
/** Quien entra por primera vez juega ya, con Zas. Elige personaje al acabar el primer partido, y se lleva lo ganado. */
export const pasa = (xp, de, a) => { if (de !== a) { xp[a] = (xp[a] | 0) + (xp[de] | 0); xp[de] = 0; } };
/** Alguien que no ha jugado nunca. */
export const nuevo = (s) => !s.ini && !s.games && !s.st.some(Boolean) && !(s.tips && s.tips.gym);

export const MIS = {
  zorro: { edge: 25, powpt: 8, win: 8 }, gorila: { smash: 20, powpt: 8, boss: 3 }, rana: { dive: 12, volley: 30, powpt: 8 }, toro: { powpt: 8, fire: 6, win: 8 },
  pulpo: { drop: 12, edge: 25, powpt: 8 }, camaleon: { powpt: 8, perfect: 40, ace: 6 }, lobo: { lob: 20, powpt: 8, perfect: 40 }, elefante: { glass: 20, smash: 20, powpt: 8 },
  tiburon: { powpt: 10, smash: 25, boss: 4 }, hiena: { powpt: 10, dive: 15, fire: 8 }, cocodrilo: { glass: 25, powpt: 8, win: 10 }, cuervo: { powpt: 10, ace: 8, edge: 30 },
};
export const PAGA = 40;
/** Lo guardado, revisado: tres números por personaje. */
export const limpia = (m) => Object.fromEntries(Object.entries(MIS).map(([k, o]) => [k, Object.values(o).map((g, i) => Math.min(g, Math.max(0, (m && Array.isArray(m[k]) ? m[k][i] : 0) | 0)))]));
export const hechas = (m, k) => Object.values(MIS[k]).filter((g, i) => (m[k] || [])[i] >= g).length;
/** Suma lo hecho en un partido con el personaje k. Devuelve lo que se ha movido, las monedas y si acaba de completar las tres. */
export function suma(m, k, got) {
  const was = hechas(m, k), moved = []; let coins = 0; Object.entries(MIS[k]).forEach(([id, goal], i) => { const a = m[k][i], b = Math.min(goal, a + (got[id] | 0)); if (a === b) return; m[k][i] = b; if (b >= goal) coins += PAGA; moved.push({ id, n: b, goal, done: b >= goal }); });
  return { moved, coins, all: was < 3 && hechas(m, k) === 3 };
}
