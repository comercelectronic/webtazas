/* Temporadas: cada mes, una estela y un color que solo se pueden ganar ese mes. Los trofeos no se tocan. Sin dibujo. */
/** Un tema por mes, de enero a diciembre. c: oscuro, medio, claro y brillo; t: los dos colores de la estela. */
export const MESES = [
  { id: 'aurora', c: ['#06142e', '#1f9e8a', '#b7ffd8', .16], t: ['#5dffc0', '#a06bff'] }, { id: 'carnaval', c: ['#2a0633', '#e0218a', '#ffd84a', .14], t: ['#ff3fa0', '#ffd84a'] }, { id: 'tormenta', c: ['#0b1020', '#46608f', '#fff36b', .14], t: ['#fff36b', '#5f8dff'] },
  { id: 'jade', c: ['#03231c', '#12936a', '#d6ffe6', .1], t: ['#19e39a', '#e4fff1'] }, { id: 'cerezo', c: ['#3a0a24', '#f06ba0', '#fff0f5', .1], t: ['#ff9cc4', '#ffffff'] }, { id: 'coral', c: ['#0a2c44', '#ff6b57', '#ffe0c2', .12], t: ['#ff7d66', '#4fe6e0'] },
  { id: 'solar', c: ['#3d1200', '#ff8a00', '#fff29a', .2], t: ['#ffd400', '#ff6a00'] }, { id: 'tropico', c: ['#04303a', '#00b3a4', '#eaff5a', .14], t: ['#00e5c8', '#eaff5a'] }, { id: 'cobre', c: ['#1f0d08', '#b5562a', '#ffd9b0', .1], t: ['#ff9a5c', '#ffe2c4'] },
  { id: 'espectro', c: ['#0c0616', '#5b2a9e', '#ff9b2f', .2], t: ['#ff8a1f', '#9a4bff'] }, { id: 'eclipse', c: ['#050508', '#5c0f1c', '#ff4338', .18], t: ['#ff2a2a', '#ffb08a'] }, { id: 'medianoche', c: ['#050a26', '#26409c', '#ffdf85', .16], t: ['#ffdf85', '#7ea2ff'] },
];
export const METAS = [{ at: 15, k: 'trail' }, { at: 40, k: 'skin' }];
/** Mes como número, para comparar: el mismo para todos los de un mismo calendario. */
export const mesOf = (d = new Date()) => d.getFullYear() * 12 + d.getMonth();
export const tema = (m) => MESES[((m % 12) + 12) % 12];
/** Días que quedan, contando hoy. */
export const quedan = (d = new Date()) => new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() - d.getDate() + 1;
/** Lo guardado, revisado. m: mes; p: puntos; got: premios conseguidos, para siempre ('trail:jade'). Con el mes nuevo se empieza de cero. */
export function abre(o, d = new Date()) {
  const m = mesOf(d), all = MESES.flatMap((k) => METAS.map((q) => `${q.k}:${k.id}`)), got = o && Array.isArray(o.got) ? [...new Set(o.got.filter((k) => all.includes(k)))] : []; return { m, p: o && o.m === m ? Math.min(9999, Math.max(0, o.p | 0)) : 0, got };
}
/** Puntos de un partido: contra gente valen más. Perder también suma algo. */
export const vale = (win, gente) => (win ? (gente ? 4 : 2) : gente ? 2 : 1);
/** Suma un partido. Devuelve los puntos y los premios que se acaban de ganar. */
export function suma(s, win, gente) { const n = vale(win, gente), was = s.p; s.p += n; const t = tema(s.m).id, won = METAS.filter((q) => was < q.at && s.p >= q.at && !s.got.includes(`${q.k}:${t}`)).map((q) => q.k); for (const k of won) s.got.push(`${k}:${t}`); return { n, won, id: t }; }
/** Lo que falta para el siguiente premio, o null si ya están los dos. */
export const falta = (s) => { const q = METAS.find((k) => s.p < k.at); return q ? { ...q, n: q.at - s.p } : null; };
export const tiene = (s, k, id) => s.got.includes(`${k}:${id}`);
