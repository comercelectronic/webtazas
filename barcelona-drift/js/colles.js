// Seis colles fijas. Eliges una y lo que ganas en la calle cada semana suma para ella. El lunes se reparte el premio según el puesto.
// Con servidor público los puntos son los de verdad; sin él, los de las demás los pone el juego (y el panel lo dice).
import { t } from './textos.js';
export const COLLES = [['gat', '#ff7a1f', 'Gats del Raval'], ['cotorra', '#39c21f', 'Cotorres de la Ciutadella'], ['tauro', '#2f7fc2', 'Taurons de la Barceloneta'], ['senglar', '#8a5636', 'Senglars de Collserola'], ['ratpenat', '#6a3bc0', 'Ratpenats del Gòtic'], ['drac', '#14a37c', 'Dracs de Gràcia']];
export const PREMIC = [3000, 2000, 1500, 1000, 500, 500], MINIM = 500;      // premio por puesto; hay que haber puesto algo para cobrarlo
const BASE = [152000, 141000, 128000, 119000, 104000, 93000];
export const nomC = id => t('co_' + id), okC = c => COLLES.some(q => q[0] === c) ? c : null;
export class Colles {
  constructor(S, week) { this.S = S; this.w = week; this.R = null; S.co ||= { id: null, pos: 0 }; }
  get id() { return okC(this.S.co.id); }
  /** Totales de la semana, de más a menos. real: los que manda el servidor. */
  L(real = this.R) {
    const w = this.w, f = Math.min(1, 1 - w.left / 604800), me = this.id, meu = w.s.e || 0, n = w.s.n;
    return COLLES.map(([id, c, b], i) => { const k = ((i * 5 + n) % 6 + 6) % 6, v = real ? real[id] || 0 : BASE[k] * Math.min(1, f * (1 + Math.sin(i * 3.1 + n) * .10)) + (id === me ? meu : 0); return { id, c, b, v, me: id === me, n: nomC(id) }; }).sort((a, b) => b.v - a.v).map((q, i) => ({ ...q, i: i + 1 }));
  }
  tria(id) { if (!okC(id) || id === this.id) return false; this.S.co.id = id; this.S.co.pos = 0; return true; }
  /** Se apunta el puesto a cada rato: es el que cuenta si la semana acaba contigo fuera. */
  apunta() { if (this.id) this.S.co.pos = this.L().find(q => q.me).i; }
  /** Premio de la semana pasada, o null. */
  cobra(guanyat) { const c = this.S.co, p = c.pos; c.pos = 0; return this.id && p && guanyat >= MINIM ? [p, PREMIC[p - 1]] : null; }
}
