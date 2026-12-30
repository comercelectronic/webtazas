/* Ajustes: volumen de la música y de los sonidos, vibración, zurdos, cámara, calidad de la imagen, botones e idioma. */
import { audio, volumen } from './sonido.js';
/** Lo guardado, revisado. mu y so van de 0 a 10. cal: 0 automática, 1 baja, 2 media y 3 alta. cam: 0 cerca, 1 normal y 2 lejos. */
export const limpiaAj = (a, mudo) => { const o = a && typeof a === 'object' ? a : {}, n = (k, m, d) => (Number.isFinite(o[k]) ? Math.max(0, Math.min(m, Math.round(o[k]))) : d); return { mu: n('mu', 10, mudo ? 0 : 7), so: n('so', 10, mudo ? 0 : 10), vib: n('vib', 1, 1), zur: n('zur', 1, 0), cam: n('cam', 2, 1), cal: n('cal', 3, 0) }; };
/** Cuánto se abre la cámara y a qué escalón de LEVEL corresponde cada calidad elegida a mano. */
export const ZOOM = [1, 1.13, 1.25], CAL = [-1, 4, 2, 0];
export const LENGUAS = { en: 'English', es: 'Español', ca: 'Català' };
/** Vibra, si se quiere y se puede. */
export const vibra = (p) => { if (audio.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* nada */ } };
/** G: $, el, click, save, L, touch, store, pon() aplica lo elegido, idioma(l), prueba() suena un golpe. */
export function ajustes(G) {
  const { $, el } = G, T = () => G.L.aj; let vuelve = null;
  const aplica = () => { G.store(); G.pon(); pinta(); };
  const fila = (t, x) => { const d = el('div', 'fa'); const b = el('b', '', t); d.append(b, x); return d; };
  const barra = (k) => { const i = document.createElement('input'); i.type = 'range'; i.min = 0; i.max = 10; i.step = 1; i.value = G.save.aj[k]; i.id = `aj_${k}`; i.setAttribute('aria-label', T()[k]); const p = () => i.style.setProperty('--p', `${i.value * 10}%`); p(); i.oninput = () => { G.save.aj[k] = +i.value; p(); volumen(G.save.aj.mu, G.save.aj.so); }; i.onchange = () => { G.store(); if (k === 'so') G.prueba(); }; return i; };
  const elige = (vals, on, fn) => { const s = el('div', 'seg'); vals.forEach((v, i) => { const b = el('button', '', v); b.setAttribute('aria-pressed', i === on); b.onclick = () => { G.click(); fn(i); }; s.append(b); }); return s; };
  function pinta() {
    const a = G.save.aj, t = T(), f = document.activeElement, id = f && f.closest && f.closest('#ajL') ? [...$('ajL').querySelectorAll('button,input')].indexOf(f) : -1; $('ajT').textContent = t.t; $('ajC').textContent = G.L.back; const l = [fila(t.mu, barra('mu')), fila(t.so, barra('so'))], de = (k, v) => fila(t[k], elige(v, a[k], (i) => { a[k] = i; aplica(); if (k === 'vib' && i) vibra(30); }));
    if (G.touch) { l.push(de('zur', t.zurV), fila(t.bts, elige(t.btsV, G.save.tips.bts ? 1 : 0, (i) => { G.save.tips.bts = i; aplica(); }))); if (navigator.vibrate) l.push(de('vib', [t.no, t.si])); }
    const K = Object.keys(LENGUAS); l.push(de('cam', t.camV), de('cal', t.calV), fila(t.lang, elige(K.map((k) => LENGUAS[k]), K.indexOf(G.save.lang), (i) => { G.idioma(K[i]); pinta(); }))); $('ajL').replaceChildren(...l); if (id >= 0) { const q = $('ajL').querySelectorAll('button,input')[id]; if (q) q.focus(); }
  }
  const cierra = () => { if ($('dAj').hidden) return false; $('dAj').hidden = true; if (vuelve) vuelve.focus(); vuelve = null; return true; };
  $('ajC').onclick = () => { G.click(); cierra(); };
  return { abre() { vuelve = document.activeElement; pinta(); $('dAj').hidden = false; $('ajC').focus(); }, cierra };
}
