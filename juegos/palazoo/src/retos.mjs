/* Retos del día: tres por fecha, iguales para todo el mundo ese día, con premio y racha. Sin dibujo. */
export const RETOS = { win: 4, perfect: 20, item: 10, smash: 8, pow: 6, fire: 3, long: 20, three: 3, loco: 1, hits: 100, winners: 12, place: 12, ace: 3, clean: 8 };
export const PAY = 30, BONUS = 50;
const IDS = Object.keys(RETOS);
/** Fecha local como 2026-12-25; n: días de más o de menos. */
export const dayOf = (d = new Date(), n = 0) => { const k = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12); return `${k.getFullYear()}-${String(k.getMonth() + 1).padStart(2, '0')}-${String(k.getDate()).padStart(2, '0')}`; };
export function pickDay(day) { let h = 2166136261; for (const c of day) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const l = IDS.slice(), out = []; while (out.length < 3) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; out.push(l.splice(Math.floor(h / 2 ** 32 * l.length), 1)[0]); } return out; }
/** Deja listo lo guardado: si ha cambiado el día, retos nuevos; si ayer no se acabaron, la racha vuelve a cero. */
export function today(day, d = new Date()) {
  const t = dayOf(d); if (day && day.d === t && Array.isArray(day.n) && day.n.length === 3) return day; const last = (day && day.last) || ''; return { d: t, n: [0, 0, 0], last, run: last === dayOf(d, -1) ? (day.run | 0) : 0 };
}
/** Suma lo hecho en un partido. Devuelve monedas ganadas, qué retos se han movido y si se han acabado los tres. */
export function advance(day, got) {
  const ids = pickDay(day.d), moved = [], was = day.n.every((v, i) => v >= RETOS[ids[i]]); let coins = 0; ids.forEach((id, i) => { const goal = RETOS[id], a = day.n[i], k = got[id] | 0, b = Math.min(goal, id === 'long' ? Math.max(a, k) : a + k); if (b === a) return; day.n[i] = b; if (b >= goal) coins += PAY; moved.push({ id, n: b, goal, done: b >= goal }); });
  const all = !was && day.n.every((v, i) => v >= RETOS[ids[i]]); if (all) { day.run = (day.run | 0) + 1; day.last = day.d; coins += BONUS + 10 * Math.min(5, day.run - 1); } return { coins, moved, all };
}
