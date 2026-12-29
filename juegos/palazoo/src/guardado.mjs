/* Partidas guardadas con la primera versión: otros personajes, otros accesorios y un mundo menos. Sin dibujo. */
const WHO = { panda: 'toro', pinguino: 'lobo' }, HAT = { fiesta: 'gorro', flor: 'banda', chef: 'cascos', mago: 'aureola' }, PALA = { coco: 'carbono', sandia: 'calavera' };
export function update(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return {}; if (o.v >= 2) return o; const st = Array.isArray(o.st) ? o.st : [], hat = (h) => HAT[h] || h, r = { ...o, v: 2, who: WHO[o.who] || o.who, mate: WHO[o.mate] || o.mate, st: st.some((k) => k > 0) ? [0, 0, 0, 0, 0, 0, ...st] : [], open: o.open > 0 ? (o.open | 0) + 1 : 0, hats: Array.isArray(o.hats) ? [...new Set(o.hats.map(hat))] : [], hat: hat(o.hat), pala: PALA[o.pala] || o.pala, place: 'azotea' };
  for (const k of Object.keys(r)) if (r[k] === undefined) delete r[k]; return r;
}
/** De dos partidas guardadas (la del portal y la de este aparato), la que lleva más jugado. Si solo hay una, esa. */
export function mejor(a, b) {
  const v = (t) => { try { const o = JSON.parse(t || ''); return o && typeof o === 'object' ? (o.games | 0) * 1e3 + (Array.isArray(o.st) ? o.st : []).reduce((x, y) => x + (y | 0), 0) + 1 : 0; } catch (e) { return 0; } }, x = v(a), y = v(b); return x >= y ? (x ? a : '') : b;
}
const obj = (o) => !!o && typeof o === 'object' && !Array.isArray(o), lee = (t) => { try { const o = JSON.parse(t || ''); return obj(o) ? o : null; } catch (e) { return null; } };
/** Lo de cada uno que no se suma: ajustes, lo que se lleva puesto y con qué se jugó la última vez. */
const MIOS = ['v', 'lang', 'q', 'who', 'mate', 'size', 'lev', 'place', 'game', 'duo', 'vs', 'dance', 'hat', 'pala', 'skin', 'trail', 'ini', 'aj', 'mute', 'ami', 'mej', 'mun', 'riv', 'ene', 'plaza'];
/** Lo que es de un día, de un mes o de un evento: vale lo más nuevo y, si es de la misma fecha, lo mejor de cada uno. */
const CON_FECHA = { day: 'd', copa: 'd', reg: 'd', sea: 'm', ev: 'i' }, SIEMPRE = { copa: ['n'], reg: ['n'], sea: ['got'], ev: ['skins', 't'] };
const junta = (a, b) => {
  if (a === undefined || a === null) return b; if (b === undefined || b === null) return a; if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
  if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b].every((v) => typeof v === 'number') ? Array.from({ length: Math.max(a.length, b.length) }, (_, i) => Math.max(a[i] || 0, b[i] || 0)) : [...a, ...b].every((v) => typeof v === 'string') ? [...new Set([...a, ...b])] : a.length ? a : b;
  if (obj(a) && obj(b)) { const r = { ...b, ...a }; for (const k of Object.keys(b)) if (k in a) r[k] = junta(a[k], b[k]); return r; } return a;
};
/** Junta dos partidas sin perder nada de ninguna: niveles, trofeos, experiencia y premios. Manda la que lleva más jugado; a: la que gana en caso de empate.
    Si son dos momentos de la misma partida, los trofeos y las monedas son los del último. a la vez: las dos han seguido por su lado (dos pestañas) y vale lo mejor. */
export function une(a, b, aLaVez = false) {
  const x = lee(a), y = lee(b); if (!x || !y) return x ? a : y ? b : ''; if (a === b) return a; const [p, o] = (mejor(a, b) === a ? [x, y] : [y, x]).map(update), r = { ...o, ...p }, misma = !aLaVez && !!p.ami && !!o.ami && p.ami.id === o.ami.id;
  for (const k of Object.keys(o)) { if (!(k in p) || MIOS.includes(k)) continue; if (misma && /^(cup|run|coins|cof)$/.test(k)) continue; const f = CON_FECHA[k]; if (!f) { r[k] = junta(p[k], o[k]); continue; } if (!obj(p[k]) || !obj(o[k])) { r[k] = p[k] || o[k]; continue; }
    if (p[k][f] === o[k][f]) r[k] = junta(p[k], o[k]); else { r[k] = { ...(p[k][f] > o[k][f] ? p[k] : o[k]) }; for (const q of SIEMPRE[k] || []) r[k][q] = junta(p[k][q], o[k][q]); } }
  if (r.tips) r.tips = { ...r.tips, live: (p.tips || {}).live || 0 }; /* salirse a medias de un partido en línea solo cuenta en la partida de quien se sale */
  return JSON.stringify(r);
}
