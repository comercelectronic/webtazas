/* Amigos: siete pruebas por semana, las mismas para todo el mundo, y una tabla con lo mejor de cada uno.
   Lo de cada persona cabe en un código corto que se manda por enlace, así que funciona sin servidor. Sin dibujo. */
import { CAST, GIMS } from './sim.mjs';
import { BALLS } from './tecnica.mjs';
import { MESES } from './temporada.mjs';
export const DAYS = 7, RING = 3, TIME = 75, PRIZE = [150, 90, 50], MAXS = 99990;
const PL = ['azotea', 'playa', 'selva', 'nieve', 'feria', 'puerto', 'canon', 'metro', 'torre'], MU = ['giant', 'turbo', 'mini', 'fat', 'moon', 'ice', 'ban', 'coco', 'bomb'];
export const HATK = ['', 'gorra', 'gorro', 'banda', 'cascos', 'gafas', 'vikingo', 'aureola', 'corona'], SKINK = ['', 'sombra', 'toxico', 'lava', 'hielo', 'neon', 'oro', ...MESES.map((k) => k.id), 'cromo']; // los nuevos, siempre al final: los códigos guardan la posición
const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; };
/** Números al azar que siempre salen igual con la misma semilla. */
export const dice = (s) => { let h = hash(s); return () => { h = (h + 0x6d2b79f5) >>> 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const mixed = (l, r) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- Semana ----------
/** Semana como número: cuántas han empezado (en lunes, hora UTC) desde 1970. Así cambia a la vez para todos. */
export const weekOf = (d = new Date()) => Math.floor((Math.floor(d.getTime() / 864e5) + 3) / 7);
export const dayIx = (d = new Date()) => (Math.floor(d.getTime() / 864e5) + 3) % 7;
/** Horas que quedan de semana. */
export const hoursLeft = (d = new Date()) => Math.ceil(((weekOf(d) + 1) * 7 - 3) * 24 - d.getTime() / 36e5);
/** La prueba de un día: pista, regla y rivales. Cada día aprieta un poco más. */
export function prueba(week, day) {
  const r = dice(`palazoo ${week}`), a = mixed(PL, r), b = mixed(PL, r), mu = mixed(MU, r), foes = Array.from({ length: DAYS }, () => mixed(CAST.map((c) => c.id), r).slice(0, 2)); let pl = [...a, ...b]; if (a[a.length - 1] === b[0]) pl = [...a, ...b.slice(1)];
  return { week, day, place: pl[day], mut: day === 0 || day === RING ? '' : mu[day], dianas: day === RING ? 1 : 0, foes: foes[day], sk: .2 + day * .045 };
}
/** Lo que hay que pasarle a Match. El jueves son dianas: las mismas quince bolas para todos. Aquí no cuentan ni la pala ni el nivel del personaje: gana quien juega mejor. */
export const setup = (t, who, mate) => (t.dianas ? { cast: [who, t.foes.find((k) => k !== who)], items: [], rule: { type: 'gym', balls: BALLS, dice: dice(`dianas ${t.week}`) }, rng: dice(`partido ${t.week} ${t.day}`) } : { cast: [who, mate, ...t.foes], home: 2, rule: { type: 'score', time: TIME }, mut: t.mut, items: ['star', 'star', 'big', 'x2', 'ban'], gim: GIMS[t.place] || '', rng: dice(`partido ${t.week} ${t.day}`) });

// ---------- Personas ----------
/* Apodos que no se enseñan a nadie: insultos y palabrotas en los idiomas más habituales. Primero, los que valen dentro de otra palabra; después, los que solo cuentan sueltos. */
const DENTRO = /f+u+c+k|sh[i1]+t|bitch|n[i1]gg|f[a4]gg|cunt|whore|slut|wank|rap[i1]st|porn|penis|vagin|hitler|nazi|kkk|put[ao]s?$|^put[ao]|hijoput|mierd|cabr[o0]n|g[i1]lipoll|zorra|maric[o0]n|follar|pendej|verga|culer[o0]|merda|collons|merde|salop|encul|scheis|arschl|ficken|hurens|cazzo|stronz|troia|caralh|foder|buceta|kurwa|blyat|suka$|cyka/;
const SUELTA = /^(ass|asshole|dick|cock|cum|sex|sexo|sexy|rape|gay|fag|kys|tit|tits|boob|boobs|anal|anus|cono|joder|culo|teta|tetas|pija|polla|pollas|puta|puto|moro|sudaca|retard|isis|heil|1488|pd|fdp|ntm|nique)$/;
/** ¿Se puede enseñar este apodo a otras personas? */
export const decente = (s) => { const t = String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), l = t.replace(/0/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't'), j = l.replace(/[^a-z]/g, ''); return !DENTRO.test(j) && !t.split(/[^a-z0-9]+/).concat(l.split(/[^a-z]+/)).some((p) => SUELTA.test(p)); };
const pule = (s) => String(s === undefined || s === null ? '' : s).normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12).trim();
/** Un apodo limpio, de 12 letras como mucho; vacío si no se puede enseñar. */
export const nick = (s) => { const n = pule(s); return decente(n) ? n : ''; };
const NAMES = ['Turbo', 'Ghost', 'Rocket', 'Volt', 'Ninja', 'Comet', 'Blaze', 'Pixel', 'Storm', 'Jet', 'Spike', 'Echo'];
export const newNick = (r = Math.random) => NAMES[Math.floor(r() * NAMES.length)] + ' ' + (10 + Math.floor(r() * 90));
/** ¿Es uno de los nombres que pone el juego? */
export const auto = (n) => new RegExp(`^(${NAMES.join('|')}) [1-9][0-9]$`).test(n);
export const newId = (n = 10, r) => { const a = new Uint8Array(n); if (r) for (let i = 0; i < n; i++) a[i] = Math.floor(r() * 256); else crypto.getRandomValues(a); return [...a].map((v) => 'abcdefghjkmnpqrstuvwxyz23456789'[v % 31]).join(''); };
const int = (v, a, b) => Math.min(b, Math.max(a, Number.isFinite(+v) ? Math.floor(+v) : a));
/** Deja una ficha limpia o devuelve null si no vale. Lo que llega de fuera pasa siempre por aquí. */
export function clean(o) {
  if (!o || typeof o !== 'object' || !/^[a-z0-9]{6,16}$/.test(o.id) || !pule(o.n)) return null; const pick = (v, l) => (l.includes(v) ? v : l[0]);
  let z = 7; for (const c of o.id) z = (z * 31 + c.charCodeAt(0)) % 9973; return { id: o.id, n: nick(o.n) || newNick(() => (z = (z * 137 + 11) % 9973) / 9973), w: pick(o.w, CAST.map((c) => c.id)), h: pick(o.h, HATK), s: pick(o.s, SKINK), wk: int(o.wk, 0, 1e5), p: Array.from({ length: DAYS }, (_, i) => int((Array.isArray(o.p) ? o.p : [])[i], 0, MAXS)), cup: int(o.cup, 0, 1e6), lv: int(o.lv, 1, 10) };
}
export const total = (f, week) => (f.wk === week ? f.p.reduce((a, b) => a + b, 0) : 0);
/** Guarda o actualiza a alguien. De la misma semana se queda lo mejor de cada día. */
export function merge(list, o) {
  const f = clean(o); if (!f) return list; const i = list.findIndex((k) => k.id === f.id), old = list[i]; if (!old) return [...list, f].slice(-40); if (old.wk > f.wk) return list;
  return list.map((k, j) => (j !== i ? k : { ...f, r: old.r, p: old.wk === f.wk ? f.p.map((v, d) => Math.max(v, old.p[d])) : f.p }));
}
/** Clasificación de la semana. Con los mismos puntos, el mismo puesto. */
export function table(me, list, week) { const l = [{ ...me, me: 1 }, ...list.filter((f) => f.id !== me.id)].map((f) => ({ ...f, t: total(f, week) })).sort((a, b) => b.t - a.t || (b.me | 0) - (a.me | 0) || a.n.localeCompare(b.n)); l.forEach((f, i) => { f.pos = i && l[i - 1].t === f.t ? l[i - 1].pos : i + 1; }); return l; }
/** Al cambiar de semana: en qué puesto acabó quien juega y qué se lleva. Hacen falta dos con puntos. */
export function closeWeek(me, list) { const l = table(me, list, me.wk).filter((f) => f.t > 0), k = l.find((f) => f.me); return !k || l.length < 2 ? null : { pos: k.pos, of: l.length, coins: PRIZE[k.pos - 1] || 20, top: l[0].n }; }

// ---------- Código ----------
const enc = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), dec = (s) => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))), sum = (s) => (hash(s) % 1296).toString(36).padStart(2, '0');
export function pack(o) { const f = clean(o), b = enc(JSON.stringify([1, f.id, f.n, CAST.findIndex((c) => c.id === f.w), HATK.indexOf(f.h), SKINK.indexOf(f.s), f.wk, f.p, f.cup, f.lv])); return b + sum(b); }
/** Lee un código, aunque venga dentro de un enlace o de un mensaje. Si está cortado o cambiado, null. */
export function unpack(t) {
  for (const w of String(t || '').slice(0, 4000).match(/[A-Za-z0-9_-]{40,400}/g) || []) { const b = w.slice(0, -2); if (sum(b) !== w.slice(-2)) continue; try { const a = JSON.parse(dec(b)); if (a[0] !== 1) continue; const f = clean({ id: a[1], n: a[2], w: (CAST[a[3]] || {}).id, h: HATK[a[4]], s: SKINK[a[5]], wk: a[6], p: a[7], cup: a[8], lv: a[9] }); if (f) return f; } catch (e) { /* no es un código */ } }
  return null;
}
/** Códigos cortos de liga (6) y de sala (4), sin letras que se confundan. */
export const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const short = (t, n) => { const c = String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return c.length === n && [...c].every((k) => ABC.includes(k)) ? c : ''; };
