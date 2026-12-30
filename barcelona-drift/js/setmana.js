// Motivos para jugar justo ahora: la hora punta (los 15 primeros minutos de cada hora todo paga el doble) y el tema de la semana, que rota solo cada lunes.
import { t, eur } from './textos.js';
import { dayNo } from './datos.js';
export const RUSH = 900;
/** Hora punta: va con el reloj, así todo el mundo la tiene a la vez. rush.f la fija en las pruebas. */
export function rush(d = new Date()) { if (rush.f) return rush.f; const s = d.getMinutes() * 60 + d.getSeconds(); return s < RUSH ? { on: 1, left: RUSH - s } : { on: 0, left: 3600 - s }; }
/** A qué hora local empieza la próxima, «18:00». */
export const nextRush = (d = new Date()) => `${(d.getHours() + 1) % 24}:00`;
// k: qué cuenta y paga la mitad más esa semana · p: la pintura que solo se gana entonces (vuelve seis semanas después)
export const WEEKS = [{ k: 'whee', goal: 700, p: 'neo' }, { k: 'job', goal: 45, p: 'motxilla' }, { k: 'drift', goal: 35000, p: 'coure' }, { k: 'close', goal: 240, p: 'tempesta' }, { k: 'trick', goal: 300, p: 'sucre' }, { k: 'panot', goal: 35, p: 'pedra' }];
export const TIERS = [2500, 5000, 10000], WDEF = { n: -1, p: 0, t: 0, got: [], e: 0 };
export const weekNo = (d = dayNo()) => Math.floor((d - 4) / 7), weekOf = n => WEEKS[((n - 2973) % WEEKS.length + WEEKS.length) % WEEKS.length];
export class Week {
  constructor(G) { this.G = G; const S = G.S; this.s = S.wk = { ...WDEF, ...(S.wk || {}) }; this.refresh(); }
  refresh() { const n = weekNo(); if (this.s.n !== n) { if (this.s.n >= 0 && this.s.e > 0) this.s.last = { n: this.s.n, e: this.s.e, b: this.s.b || 0 }; this.s.n = n; this.s.p = 0; this.s.t = 0; this.s.e = 0; this.s.b = 0; } this.e = weekOf(n); }
  get left() { const d = new Date(); return (7 - ((dayNo(d) - 4) % 7)) * 86400 - (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()); }
  get frac() { return Math.min(1, this.s.p / this.e.goal); }
  get name() { return t('w_' + this.e.k); }
  get premi() { return TIERS[Math.min(2, this.s.t)]; }
  get goalTxt() { return t('wg_' + this.e.k, this.e.goal); }
  leftTxt() { const s = this.left, d = s / 86400 | 0, h = (s / 3600 | 0) % 24; return d ? `${d} d ${h} h` : `${h} h ${(s / 60 | 0) % 60} min`; }
  /** Euros ganados en la calle esta semana: son los que cuentan en la clasificación de la colla. */
  money(v) { this.s.e = (this.s.e || 0) + v; }
  /** El mejor caballito de la semana, en segundos: es el del tablero Top Wheelie. */
  whee(s) { if (s > (this.s.b || 0)) this.s.b = Math.round(s * 10) / 10; }
  mult(k) { return this.e.k === k ? 1.25 : 1; }
  /** Suma a la semana. Tres premios por el camino; el último trae la pintura. */
  add(k, v) {
    if (k !== this.e.k) return; const G = this.G, s = this.s; s.p += v; while (s.t < 3 && s.p >= this.e.goal * (s.t + 1) / 3) {
      const e = TIERS[s.t++], fin = s.t === 3, nova = fin && !s.got.includes(this.e.p); G.earn(e); G.prog.xp(100 * s.t); if (nova) s.got.push(this.e.p); G.prog.q.push([fin ? t('wkFin') : t('wkN', s.t), `+${eur(e)}${nova ? ` · ${t('u_p')}: ${t('p_' + this.e.p)}` : ''}`]); G.snd.win(); if (fin) G.happy(1); G.keep();
    }
  }
}
