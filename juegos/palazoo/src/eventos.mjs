/* Eventos: siempre hay uno abierto. De lunes a jueves uno y de viernes a domingo otro, cada uno con su pista, su regla y un aspecto que solo se gana ahí.
   Todo sale de la fecha, así que es el mismo para todo el mundo y no hace falta servidor. Los rivales de la tabla son del juego. Sin dibujo. */
import { CAST } from './sim.mjs';
import { NICKS, vestir } from './gente.mjs';
/** id: también el nombre de su aspecto. c: sus tonos (oscuro, medio, claro, brillo). mut: la regla, o '' si es padel limpio. */
export const EVENTOS = [
  { id: 'titan', place: 'canon', mut: 'giant', c: ['#2b0f06', '#c2481a', '#ffd9a0', .12] }, { id: 'marea', place: 'playa', mut: '', c: ['#04263b', '#0fa3b8', '#fff1c9', .12] }, { id: 'glaciar', place: 'nieve', mut: 'ice', c: ['#0b2340', '#7fd6ff', '#ffffff', .14] }, { id: 'voltio', place: 'azotea', mut: 'turbo', c: ['#12071f', '#e6ff00', '#ff2f9a', .2] },
  { id: 'lunar', place: 'torre', mut: 'moon', c: ['#0a0d1f', '#8f9ccf', '#fff6d8', .16] }, { id: 'pixel', place: 'feria', mut: 'mini', c: ['#2a0a4a', '#ff4fd8', '#5dfff2', .16] }, { id: 'detonador', place: 'puerto', mut: 'bomb', c: ['#140a08', '#ff4a1f', '#ffe14d', .2] }, { id: 'selvatico', place: 'selva', mut: 'fat', c: ['#04200f', '#2fae4f', '#f0ff9a', .12] },
];
export const A = 5, GENTE = 39;
const INI = Date.UTC(2026, 0, 5), DIA = 864e5; // un lunes
/** El evento abierto en esa fecha, con la hora de cada uno: i, su número; ini y fin, en milisegundos; u, cuánto ha pasado, de 0 a 1. */
export function actual(d = new Date()) {
  const n = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - INI) / DIA), w = Math.floor(n / 7), k = n - w * 7, b = k < 4 ? 0 : 1, i = Math.max(0, w * 2 + b), de = (x) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + x).getTime(), ini = de(b ? 4 - k : -k), fin = de(b ? 7 - k : 4 - k); return { i, e: EVENTOS[i % EVENTOS.length], ini, fin, u: Math.min(1, Math.max(0, (d.getTime() - ini) / (fin - ini))) };
}
/** Lo que queda, en días, horas y minutos. */
export const queda = (a, d = new Date()) => { const m = Math.max(0, Math.ceil((a.fin - d.getTime()) / 6e4)); return { d: Math.floor(m / 1440), h: Math.floor(m / 60) % 24, m: m % 60 }; };
/** Premios por puntos, y por puesto cuando se cierra. */
export const ESCALERA = [{ at: 3, coins: 30 }, { at: 9, bote: 'bronce' }, { at: 16, coins: 80 }, { at: 24, bote: 'plata' }, { at: 34, skin: 1 }, { at: 50, bote: 'oro' }];
export const FINAL = [{ hasta: 1, coins: 250, bote: 'oro' }, { hasta: 3, coins: 150, bote: 'oro' }, { hasta: 10, coins: 80, bote: 'plata' }, { hasta: 25, coins: 30, bote: 'bronce' }, { hasta: 99, coins: 20 }];
export const premioDe = (pos) => FINAL.find((f) => pos <= f.hasta);
/** Lo guardado, revisado. i: evento; p: puntos; g: premios ya cobrados; d: último día con victoria; skins: los aspectos ganados; fin: resultado del anterior, sin cobrar; t: premios en total. */
export function abreEv(o, d = new Date()) {
  const k = o && typeof o === 'object' ? o : {}, a = actual(d), z = (v, m) => Math.max(0, Math.min(m, v | 0)), skins = [...new Set((Array.isArray(k.skins) ? k.skins : []).filter((s) => EVENTOS.some((e) => e.id === s)))], fin = k.fin && EVENTOS[k.fin.i % EVENTOS.length] ? { i: z(k.fin.i, 1e5), pos: Math.max(1, z(k.fin.pos, 99)), p: z(k.fin.p, 9999) } : null;
  const T = z(k.t, 1e6); if (k.i === a.i) return { i: a.i, t: T, p: z(k.p, 9999), g: z(k.g, ESCALERA.length), d: typeof k.d === 'string' ? k.d.slice(0, 10) : '', j: z(k.j, 9999), skins, fin };
  return { i: a.i, t: T, p: 0, g: 0, d: '', j: 0, skins, fin: k.i < a.i && k.p > 0 ? { i: k.i, p: z(k.p, 9999), pos: puestoEn(k.i, 1, z(k.p, 9999)) } : fin };
}
/** Suma un partido: ganar da tres puntos, perder uno, y la primera victoria del día, tres más. Devuelve los puntos y los premios de la escalera que caen. */
export function apuntaEv(s, win, day) { let n = win ? 3 : 1; const extra = win && s.d !== day ? 3 : 0; if (extra) s.d = day; n += extra; s.p += n; s.j++; const won = []; while (s.g < ESCALERA.length && s.p >= ESCALERA[s.g].at) { const q = ESCALERA[s.g++]; won.push(q); s.t = (s.t | 0) + 1; if (q.skin && !s.skins.includes(EVENTOS[s.i % EVENTOS.length].id)) s.skins.push(EVENTOS[s.i % EVENTOS.length].id); } return { n, extra, won }; }
const semilla = (i) => { let h = Math.imul(i + 11, 2654435761) >>> 0; return () => { h = (h + 0x6d2b79f5) >>> 0; let x = Math.imul(h ^ (h >>> 15), 1 | h); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 2 ** 32; }; };
/** Los otros treinta y nueve, siempre los mismos en ese evento, con los puntos que llevan a esa altura. */
export function gente(i, u) { const r = semilla(i), l = NICKS.slice(); return Array.from({ length: GENTE }, (_, k) => { const n = l.splice(Math.floor(r() * l.length), 1)[0], f = 5 + 78 * ((GENTE - k) / GENTE) ** 1.9 * (.85 + r() * .3), g = .75 + r() * .6; return { ...vestir(n, CAST[Math.floor(r() * CAST.length)].id, 200 + f * 10, r), p: Math.round(f * u ** g) }; }); }
export function tablaEv(i, u, yo) { const l = [{ ...yo, me: 1 }, ...gente(i, u).filter((k) => k.n !== yo.n)]; l.sort((a, b) => b.p - a.p || (b.me | 0) - (a.me | 0)); l.forEach((k, j) => { k.pos = j + 1; }); return l; }
const puestoEn = (i, u, p) => 1 + gente(i, u).filter((k) => k.p > p).length;
/** Cobra el resultado del evento anterior. */
export function cobraFin(s) { const f = s.fin; if (!f) return null; s.fin = null; s.t = (s.t | 0) + 1; return { ...f, ...premioDe(f.pos) }; }
