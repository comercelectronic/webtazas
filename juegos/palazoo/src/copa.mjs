/* La copa de cada día: ocho parejas, tres rondas y a la calle si se pierde. El cuadro sale de la fecha, así que ese día es el mismo para todo el
   mundo, y lo que hacen los demás ya está echado a suertes desde el principio. Sin dibujo. */
import { CAST } from './sim.mjs';
import { NICKS, vestir } from './gente.mjs';
import { skillOf } from './liga.mjs';
export const RONDAS = 3, PREMIO = [10, 20, 60], PUNTOS = 5, PISTAS = ['playa', 'feria', 'azotea'];
const semilla = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return () => { h = (h + 0x6d2b79f5) >>> 0; let x = Math.imul(h ^ (h >>> 15), 1 | h); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 2 ** 32; }; };
/** Cuadro de un día. La pareja 0 es la de quien juega y las otras siete, rivales. rondas[r]: los cruces, con quién pasa y el resultado;
    el primero de cada ronda es el tuyo y su rival ya se sabe. cup: tus trofeos, para que el nivel vaya contigo. */
export function cuadro(day, cup = 0, no = []) {
  const r = semilla('copa' + day), ks = CAST.map((c) => c.id), pick = (l) => l.splice(Math.floor(r() * l.length), 1)[0], names = NICKS.filter((n) => !no.includes(n)), marca = () => { const p = Math.floor(r() * PUNTOS); return p; };
  const teams = [null]; for (let i = 1; i < 8; i++) { const l = ks.slice(); teams.push({ n: [pick(names), pick(names)], w: [pick(l), pick(l)], r: 0 }); }
  const duelo = (a, b) => { const g = r() < .5 ? a : b; return { a, b, g, s: marca() }; }, q = [[2, 3], [4, 5], [6, 7]].map(([a, b]) => duelo(a, b)), semi = duelo(q[1].g, q[2].g);
  const rondas = [[{ a: 0, b: 1 }, ...q], [{ a: 0, b: q[0].g }, semi], [{ a: 0, b: semi.g }]]; rondas.forEach((l, i) => l.forEach((m) => { for (const k of [m.a, m.b]) if (k) teams[k].r = Math.max(teams[k].r, i); }));
  // Cuanto más lejos llega una pareja, mejor va vestida.
  for (const t of teams.slice(1)) t.c = t.n.map((n, i) => vestir(n, t.w[i], cup + t.r * 160, r)); return { teams, rondas };
}
/** Lo buenos que son en cada ronda. */
export const nivel = (cup, r) => Math.min(.98, skillOf(cup) + [0, .06, .13][r]);
/** Lo guardado, revisado: i rondas ganadas en este intento, s sus resultados, out si se ha perdido, got si ya se tiene el premio de hoy y n copas en total. */
export function hoy(o, day) {
  const k = o && typeof o === 'object' ? o : {}, n = Math.max(0, k.n | 0), l = Array.isArray(k.s) ? k.s.slice(0, RONDAS).map((v) => [(v && v[0]) | 0, (v && v[1]) | 0]) : [];
  return k.d === day ? { d: day, i: Math.max(0, Math.min(RONDAS, k.i | 0)), s: l, out: k.out ? 1 : 0, got: k.got ? 1 : 0, n } : { d: day, i: 0, s: [], out: 0, got: 0, n };
}
/** Apunta un partido de copa. Devuelve monedas y si se ha ganado la copa. */
export function apunta(c, win, pts) {
  const r = c.i; c.s = [...c.s.slice(0, r), pts.slice()]; if (!win) { c.out = 1; return { coins: 0, copa: false }; } c.i++; const copa = c.i === RONDAS, coins = c.got ? 0 : PREMIO[r]; if (copa && !c.got) { c.got = 1; c.n++; } return { coins, copa };
}
/** Vuelve a cuartos, con el mismo cuadro. */
export const deCero = (c) => Object.assign(c, { i: 0, s: [], out: 0 });
