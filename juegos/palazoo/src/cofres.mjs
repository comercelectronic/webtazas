/* Los botes de premio: un bote de bolas que se abre y suelta cartas. Se ganan jugando y nunca se pagan (en Playgama, además, hay tres al día por ver un vídeo), y las probabilidades están a la vista.
   Lo que sale no se repite, y todo lo que hay dentro se puede comprar también con las monedas del juego. Sin dibujo. */
export const TIPOS = ['bronce', 'plata', 'oro'], RAR = ['comun', 'raro', 'epico', 'leyenda'], CADA = 3;
/** Todo lo que se colecciona: qué es, cuál y lo raro que es. n: lo nuevo, con su precio. */
export const COSAS = [
  ...[['gorra', 0], ['gorro', 0], ['banda', 0], ['cascos', 1], ['gafas', 1], ['vikingo', 1], ['aureola', 2], ['corona', 2], ['cresta', 1], ['chistera', 1], ['demonio', 2], ['llamas', 3]].map(([id, r]) => ({ t: 'hat', id, r })),
  ...[['sombra', 0], ['toxico', 0], ['hielo', 1], ['lava', 1], ['neon', 1], ['rubi', 0], ['caramelo', 1], ['fantasma', 2], ['nebula', 2], ['obsidiana', 3]].map(([id, r]) => ({ t: 'skin', id, r })),
  ...[['vaiven', 0], ['aleteo', 0], ['disco', 0], ['robot', 1], ['ondas', 1], ['peonza', 1], ['estrella', 2], ['guitarra', 1], ['tornado', 2], ['rey', 3]].map(([id, r]) => ({ t: 'dance', id, r })),
  ...[['plasma', 0], ['oceano', 1], ['brasas', 1], ['confeti', 2], ['divina', 3]].map(([id, r]) => ({ t: 'trail', id, r })),
  ...[['dientes', 0], ['circuito', 1], ['sakura', 1], ['dragon', 2], ['prisma', 2], ['infinita', 3]].map(([id, r]) => ({ t: 'pala', id, r })),
];
/** Lo que cuesta en monedas lo que solo sale en los botes. */
export const PRECIO = { cresta: 220, chistera: 240, demonio: 480, llamas: 950, rubi: 180, caramelo: 280, fantasma: 500, nebula: 520, obsidiana: 1000, guitarra: 260, tornado: 480, rey: 950, plasma: 180, oceano: 260, brasas: 280, confeti: 460, divina: 950, dientes: 180, circuito: 280, sakura: 280, dragon: 500, prisma: 520, infinita: 1000 };
/** Probabilidad, en tanto por ciento, de cada rareza según el bote. */
export const PROB = { bronce: [74, 23, 3, 0], plata: [40, 44, 14, 2], oro: [0, 52, 36, 12] };
/** Lo que trae cada bote: monedas de tanto a tanto, experiencia, cuántas cosas y con qué probabilidad sale la primera. */
export const DENTRO = { bronce: { c: [15, 30], x: 20, n: 1, p: .4 }, plata: { c: [35, 60], x: 45, n: 1, p: 1 }, oro: { c: [90, 150], x: 90, n: 2, p: 1 } };
const clave = (o) => `${o.t}:${o.id}`;
/** Lo guardado, revisado. c: botes sin abrir de cada tipo; s: botes de bronce seguidos sin cosa dentro; n: abiertos en total; w: victorias hacia el siguiente. */
export function limpiaBotes(o) { const k = o && typeof o === 'object' ? o : {}, z = (v, m) => Math.max(0, Math.min(m, v | 0)); return { c: [0, 1, 2].map((i) => z(Array.isArray(k.c) ? k.c[i] : 0, 99)), s: o ? z(k.s, 9) : 2, n: z(k.n, 1e6), w: o ? z(k.w, CADA - 1) : CADA - 1 }; }
export const cuantos = (b) => b.c.reduce((a, v) => a + v, 0);
/** El mejor que haya sin abrir, o ''. */
export const siguiente = (b) => { for (let i = 2; i >= 0; i--) if (b.c[i]) return TIPOS[i]; return ''; };
export function suma(b, tipo, n = 1) { const i = TIPOS.indexOf(tipo); b.c[i] = Math.min(99, b.c[i] + n); }
/** Una victoria más: cada tres, un bote. La primera de todas ya trae uno. */
export function gana(b) { b.w++; if (b.w < CADA) return false; b.w = 0; suma(b, 'bronce'); return true; }
/** Abre un bote. tiene: Set de 'tipo:id' con lo que ya se tiene; gente: personajes propios que aún pueden subir de nivel. Devuelve las cartas, de menos a más. */
export function abre(b, tipo, { tiene = new Set(), gente = [], r = Math.random } = {}) {
  const i = TIPOS.indexOf(tipo); if (i < 0 || !b.c[i]) return null; b.c[i]--; b.n++; const D = DENTRO[tipo], ya = new Set(tiene), out = [{ k: 'coins', n: Math.round(D.c[0] + r() * (D.c[1] - D.c[0])) }]; if (gente.length) out.push({ k: 'xp', w: gente[Math.floor(r() * gente.length)], n: D.x });
  const una = () => { let u = r() * 100, q = 0; PROB[tipo].some((p, j) => { q = j; return (u -= p) < 0; }); const libres = (j) => COSAS.filter((c) => c.r === j && !ya.has(clave(c))); for (const j of [q, q + 1, q + 2, q + 3, q - 1, q - 2, q - 3]) { if (j < 0 || j > 3) continue; const l = libres(j); if (l.length) { const c = l[Math.floor(r() * l.length)]; ya.add(clave(c)); return { k: 'cosa', ...c }; } } return { k: 'coins', n: [60, 120, 260, 500][q], r: q }; };
  const hay = D.p >= 1 || b.s >= 2 || r() < D.p; if (tipo === 'bronce') b.s = hay ? 0 : b.s + 1; const l = []; if (hay) for (let j = 0; j < D.n; j++) l.push(una()); else out[0].n += 15; return [...out, ...l.sort((x, y) => (x.r | 0) - (y.r | 0))];
}
