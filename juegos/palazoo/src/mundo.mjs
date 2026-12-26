/* El ranking mundial de la Liga: 999 rivales del juego, siempre los mismos, que cada día suben o bajan un poco, y la gente real que quiera salir.
   La gente real lleva siempre su marca (real: 1). Sin dibujo y sin red: lo que llega de fuera se revisa aquí. */
import { CAST } from './sim.mjs';
import { MIL, vestir } from './gente.mjs';
import { nick } from './amigos.mjs';
/** Cuántos rivales hay en cada tramo de trofeos, de la división más alta a la más baja. */
const TRAMOS = [[26, 1400, 2300], [48, 1000, 1400], [85, 700, 1000], [130, 450, 700], [190, 250, 450], [250, 100, 250], [270, 0, 100]], TOPE = 3000;
const azar = (h) => () => { h = (h + 0x6d2b79f5) >>> 0; let x = Math.imul(h ^ (h >>> 15), 1 | h); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 2 ** 32; };
/** Día común para todo el mundo. */
export const dia = (d = Date.now()) => Math.floor(d / 864e5);
let BASE = null;
/** La ficha fija de cada rival: nombre, personaje, ropa y sus trofeos de partida. */
function base() {
  if (BASE) return BASE; const r = azar(20260), l = MIL.map((n) => ({ n, k: r() })).sort((a, b) => a.k - b.k); BASE = []; let i = 0;
  for (const [m, a, b] of TRAMOS) for (let j = 0; j < m; j++, i++) { const u = (j + r()) / m, cup = Math.round(b - (b - a) * (a >= 1400 ? u ** .55 : u)), q = vestir(l[i].n, CAST[Math.floor(r() * CAST.length)].id, cup, r); BASE.push({ ...q, cup, f1: r() * 6.28, f2: r() * 6.28 }); } return BASE;
}
/** Trofeos de un rival en un día: van y vienen despacio. */
const hoy = (b, d) => Math.max(0, Math.round(b.cup + Math.sin(d * .83 + b.f1) * (5 + b.cup * .018) + Math.sin(d * .31 + b.f2) * (6 + b.cup * .03)));
/** Todos los rivales ese día. pique: los que ya conoces, que han ganado o perdido trofeos jugando contra ti. */
export function rivalesDe(d, pique = []) { const m = new Map(pique.filter((c) => c.dt).map((c) => [c.n, Math.max(-60, Math.min(60, c.dt | 0))])); return base().map(({ f1, f2, ...b }, i) => ({ ...b, cup: Math.max(0, hoy({ ...b, f1, f2 }, d) + (m.get(b.n) || 0)), bot: 1 })); }
/** Alguien de fuera, revisado, o null si no vale. */
export function persona(o) { if (!o || typeof o !== 'object') return null; const n = nick(o.n), c = Number(o.c), l = Number(o.l); if (!n || !CAST.some((k) => k.id === o.w) || !(c >= 0 && c <= TOPE)) return null; return { n, w: o.w, cup: Math.floor(c), lv: Math.min(10, Math.max(1, Math.floor(l) || 1)), real: 1 }; }
/** La clasificación entera. yo: { n, w, cup, lv }; gente: personas reales; amigos: los de tu tabla. Con los mismos trofeos, tú vas delante. */
export function tabla(yo, { d = dia(), gente = [], amigos = [], pique = [] } = {}) {
  const ya = new Set([yo.n.toLowerCase(), ...amigos.map((a) => a.n.toLowerCase())]), l = [{ ...yo, me: 1 }, ...amigos.map((a) => ({ n: a.n, w: a.w, cup: a.cup | 0, lv: a.lv | 0, real: 1, ami: 1 })), ...gente.filter((g) => !ya.has(g.n.toLowerCase())), ...rivalesDe(d, pique).filter((b) => b.n.toLowerCase() !== yo.n.toLowerCase())];
  l.sort((a, b) => b.cup - a.cup || (b.me | 0) - (a.me | 0) || (b.real | 0) - (a.real | 0) || (a.n < b.n ? -1 : 1)); l.forEach((k, i) => { k.pos = i + 1; }); return l;
}
/** Lo que se enseña: los mejores y los que tienes alrededor. Devuelve grupos, sin repetir a nadie. */
export function ventana(l, top = 10, cerca = 6) { const i = l.findIndex((k) => k.me), a = Math.max(0, i - cerca), b = Math.min(l.length, i + cerca + 1); return a <= top + 1 ? [l.slice(0, Math.max(top, b))] : [l.slice(0, top), l.slice(a, b)]; }
/** A quién se ha adelantado al pasar de unos trofeos a otros: el mejor de ellos y cuántos más. */
export function pasados(l, antes, ahora) { const p = l.filter((k) => !k.me && k.cup > antes && k.cup <= ahora); return p.length ? { n: p[0].n, mas: p.length - 1 } : null; }
/** Rivales para un partido de Liga: gente del ranking con trofeos parecidos, de personajes distintos. */
export function cerca(n, { cup = 0, d = dia(), skip = [], no = [], pique = [], r = Math.random } = {}) {
  const l = rivalesDe(d, pique).filter((k) => !no.includes(k.n)).sort((a, b) => Math.abs(a.cup - cup) - Math.abs(b.cup - cup)), out = [], ks = [...skip]; for (let j = 0; j < 400 && out.length < n; j++) { const k = l[Math.floor(r() * Math.min(l.length, 30 + j))]; if (ks.includes(k.w) || out.some((o) => o.n === k.n)) continue; ks.push(k.w); out.push(k); } return out;
}
/** Ficha de hoy de un rival por su nombre, o null. */
export const quien = (n, d = dia(), pique = []) => rivalesDe(d, pique).find((k) => k.n === n) || null;
