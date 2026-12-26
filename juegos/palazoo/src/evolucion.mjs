/* Evoluciones: cada personaje mejora con cada nivel y cambia de forma dos veces, con el poder más fuerte en cada una. Sin dibujo.
   En línea la forma se ve, pero todos juegan con los mismos números. */
/** Nivel al que se llega a la segunda y a la tercera forma. */
export const EVO = [3, 7];
export const forma = (l) => (l >= EVO[1] ? 2 : l >= EVO[0] ? 1 : 0);
/** Nivel de la siguiente evolución, o 0 si ya no hay más. */
export const proxima = (l) => EVO.find((k) => k > l) || 0;
/** Lo que mejora al subir a los niveles 2, 4, 5, 6, 8, 9 y 10: 0 velocidad, 1 potencia, 2 alcance, 3 control, 4 salto. Cada uno va a lo suyo. */
const SUBE = {
  gorila: [1, 2, 1, 0, 1, 3, 2], rana: [4, 0, 2, 4, 0, 3, 4], zorro: [0, 3, 0, 4, 0, 1, 3], elefante: [2, 1, 2, 0, 1, 2, 3], pulpo: [2, 3, 2, 0, 3, 2, 4], lobo: [0, 3, 0, 2, 3, 0, 1],
  camaleon: [3, 4, 3, 0, 4, 3, 2], toro: [1, 0, 1, 3, 0, 1, 2], tiburon: [1, 0, 1, 4, 1, 0, 3], hiena: [0, 4, 0, 2, 4, 0, 3], cocodrilo: [3, 2, 3, 1, 2, 3, 0], cuervo: [4, 0, 4, 3, 0, 4, 1],
}, NIV = [2, 4, 5, 6, 8, 9, 10], PASO = .4, SALTO = .2;
/** Lo que se ha sumado a cada cualidad con ese nivel y esa forma. */
export function mejoras(k, l, f = forma(l)) { const m = [0, 0, 0, 0, 0].map(() => f * SALTO); (SUBE[k] || []).forEach((s, i) => { if (l >= NIV[i]) m[s] += PASO; }); return m.map((v) => Math.round(v * 100) / 100); }
/** Cualidad que mejora justo al llegar a ese nivel, o -1. */
export const sube = (k, l) => { const i = NIV.indexOf(l); return i < 0 || !SUBE[k] ? -1 : SUBE[k][i]; };
/** Lo guardado, revisado: hasta qué forma ha evolucionado ya cada uno (la escena se ve una vez). */
export function limpiaEvo(o, ids) { const r = {}; for (const k of ids) { const v = o && typeof o === 'object' ? o[k] | 0 : 0; if (v > 0) r[k] = Math.min(2, v); } return r; }
/** Forma de los rivales del ordenador según su nivel, y de los de la Aventura según el mundo. */
export const deMundo = (w, jefe) => (jefe ? (w >= 5 ? 2 : w >= 2 ? 1 : 0) : w >= 6 ? 1 : 0);
