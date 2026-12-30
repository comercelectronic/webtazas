/* Letras del teclado de cada país. El juego mira qué tecla es por su sitio, así que en un teclado francés (AZERTY) o alemán (QWERTZ)
   las manos van igual; lo que cambia es la letra pintada en la tecla, y esa es la que hay que enseñar. */
const PLANOS = { qwerty: {}, azerty: { Q: 'A', W: 'Z', A: 'Q', Z: 'W', M: ',' }, qwertz: { Y: 'Z', Z: 'Y' } };
/** Teclado más probable según el idioma del navegador, mientras no se sepa el de verdad. */
export const planoDe = (idioma) => (/^fr(-|$)(?!CA|CH)/i.test(idioma) ? 'azerty' : /^(de|cs|sk|hu|sl|hr|sr-Latn|bs)(-|$)|^fr-CH/i.test(idioma) ? 'qwertz' : 'qwerty');
/** Lo que dice una pulsación: el sitio de la tecla y la letra que ha salido. Vacío si no aclara nada. */
export function planoPor(code, key) { const k = String(key || '').toUpperCase(), c = /^Key([A-Z])$/.exec(code); if (!c || !/^[A-Z]$/.test(k)) return ''; if (k === c[1]) return /[QWA]/.test(k) ? 'noazerty' : k === 'Y' ? 'noqwertz' : k === 'Z' ? 'qwerty' : ''; for (const p of ['azerty', 'qwertz']) if (PLANOS[p][c[1]] === k && !(k === 'Z' && c[1] === 'W' && p === 'qwertz')) return p; return ''; }
let plano = 'qwerty'; export const teclado = () => plano, pon = (p) => { if (!PLANOS[p] || p === plano) return false; plano = p; return true; };
/** Letra que hay pintada en la tecla que en un teclado normal es k. */
export const tecla = (k) => PLANOS[plano][k] || k;
/** Cambia las letras de teclas dentro de una frase. Q y W A S D no salen en otro sitio; la Y solo cuenta si es el título de una tecla. */
const frase = (s) => s.replace(/\bW A S D\b|\bQ\b|\bY(?=:)/g, (m) => m.split(' ').map(tecla).join(' ')); /* de una pasada: lo ya cambiado no se vuelve a tocar */
/** Los textos de un idioma con las letras de este teclado: mismas claves, y las funciones siguen siendo funciones. */
export function conTeclas(o) { if (plano === 'qwerty') return o; if (typeof o === 'string') return frase(o); if (typeof o === 'function') return (...a) => { const r = o(...a); return typeof r === 'string' ? frase(r) : r; }; if (Array.isArray(o)) return o.map(conTeclas); if (o && typeof o === 'object') return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, conTeclas(v)])); return o; }
/** Averigua el teclado: por el idioma, luego preguntando al navegador y al final por lo que se pulsa. alCambiar se llama si cambia. */
export function mira(alCambiar, idioma = '') {
  const prueba = (p) => { if (pon(p)) alCambiar(); }; let seguro = false; pon(planoDe(idioma || navigator.language || ''));
  try { if (navigator.keyboard && navigator.keyboard.getLayoutMap) navigator.keyboard.getLayoutMap().then((m) => { const q = (m.get('KeyQ') || '').toLowerCase(), y = (m.get('KeyY') || '').toLowerCase(); if (!q) return; seguro = true; prueba(q === 'a' ? 'azerty' : y === 'z' ? 'qwertz' : 'qwerty'); }).catch(() => {}); } catch (e) { /* dentro del portal puede no dejar: se mira lo que se pulsa */ }
  addEventListener('keydown', (e) => { if (seguro || e.ctrlKey || e.altKey || e.metaKey) return; const r = planoPor(e.code, e.key); if (!r) return; if (r === 'noazerty') { if (plano === 'azerty') prueba('qwerty'); } else if (r === 'noqwertz') { if (plano === 'qwertz') prueba('qwerty'); } else prueba(r); }, true);
}
