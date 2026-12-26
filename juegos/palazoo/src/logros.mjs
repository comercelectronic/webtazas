/* Logros: veinte cosas que se van llenando solas, cada una con tres medallas. Nunca salen en mitad de un partido: se apuntan y se enseñan al acabar. Sin dibujo. */
export const LOGROS = {
  win: [3, 30, 120], three: [6, 60, 140], boss: [1, 4, 9], long: [15, 30, 50], perfect: [25, 200, 800], smash: [10, 80, 300], lob: [8, 60, 250], volley: [15, 120, 500], pared: [2, 25, 100], fuera: [1, 10, 40],
  ace: [2, 20, 80], powpt: [5, 50, 200], racha: [3, 6, 10], div: [1, 3, 6], copa: [1, 5, 20], evento: [1, 6, 20], evo: [1, 6, 18], gente: [4, 8, 12], mis: [1, 4, 12], cosas: [5, 18, 40], bote: [3, 25, 100], dias: [3, 14, 40], linea: [1, 10, 50],
};
/** Lo que se suma partido a partido; long y racha guardan el mejor. */
export const CUENTA = ['perfect', 'smash', 'lob', 'volley', 'pared', 'fuera', 'ace', 'powpt'], MEJOR = ['long', 'racha'];
/** Lo que trae cada medalla: monedas y, a partir de la segunda, un bote. */
export const PAGO = [{ coins: 20, bote: '' }, { coins: 50, bote: 'plata' }, { coins: 100, bote: 'oro' }];
const IDS = Object.keys(LOGROS);
/** Lo guardado, revisado. n: contadores; m: medallas conseguidas de cada uno, de 0 a 3. */
export function limpiaLogros(o) { const k = o && typeof o === 'object' ? o : {}, z = (v, m) => Math.max(0, Math.min(m, v | 0)); return { n: Object.fromEntries([...CUENTA, ...MEJOR].map((i) => [i, z((k.n || {})[i], 1e7)])), m: Object.fromEntries(IDS.map((i) => [i, z((k.m || {})[i], 3)])) }; }
/** Suma un partido. racha: victorias seguidas en la Liga. */
export function apuntaLogros(l, got, racha = 0) { for (const i of CUENTA) l.n[i] += got[i] | 0; l.n.long = Math.max(l.n.long, got.long | 0); l.n.racha = Math.max(l.n.racha, racha); }
/** Medallas que se acaban de ganar. v: lo que se saca de la partida guardada (victorias, estrellas, jefes…). */
export function nuevos(l, v = {}) { const out = []; for (const i of IDS) { const n = valor(l, i, v); while (l.m[i] < 3 && n >= LOGROS[i][l.m[i]]) { l.m[i]++; out.push({ id: i, t: l.m[i] }); } } return out; }
export const valor = (l, i, v = {}) => (i in l.n ? l.n[i] : v[i] | 0);
export const medallas = (l) => IDS.reduce((a, i) => a + l.m[i], 0), TOTAL = IDS.length * 3;
/** Lista para enseñar: primero lo que está más cerca de caer. */
export function lista(l, v = {}) { return IDS.map((id) => { const n = valor(l, id, v), t = l.m[id], goal = LOGROS[id][Math.min(2, t)], a = t ? LOGROS[id][t - 1] : 0; return { id, t, n: Math.min(n, goal), goal, u: t > 2 ? 1 : Math.min(1, n / goal), fin: t > 2, a }; }).sort((x, y) => x.fin - y.fin || y.u - x.u); }
