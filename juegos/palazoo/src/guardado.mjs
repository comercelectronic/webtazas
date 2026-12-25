/* Partidas guardadas con la primera versión: otros personajes, otros accesorios y un mundo menos. Sin dibujo. */
const WHO = { panda: 'toro', pinguino: 'lobo' }, HAT = { fiesta: 'gorro', flor: 'banda', chef: 'cascos', mago: 'aureola' }, PALA = { coco: 'carbono', sandia: 'calavera' };
export function update(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return {}; if (o.v >= 2) return o; const st = Array.isArray(o.st) ? o.st : [], hat = (h) => HAT[h] || h, r = { ...o, v: 2, who: WHO[o.who] || o.who, mate: WHO[o.mate] || o.mate, st: st.some((k) => k > 0) ? [0, 0, 0, 0, 0, 0, ...st] : [], open: o.open > 0 ? (o.open | 0) + 1 : 0, hats: Array.isArray(o.hats) ? [...new Set(o.hats.map(hat))] : [], hat: hat(o.hat), pala: PALA[o.pala] || o.pala, place: 'azotea' };
  for (const k of Object.keys(r)) if (r[k] === undefined) delete r[k]; return r;
}
