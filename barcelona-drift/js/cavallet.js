// El caballito: un botón levanta la rueda y W/S mantienen el equilibrio. Cuanto más arriba, más paga y más cerca estás de caerte de espaldas.
// Aquí solo está el equilibrio (sin gráficos ni dinero), para poder probarlo aparte. Ángulos en radianes.
export const EQ = .84, TOP = 1.24, LOW = .10, DOLC = [.66, 1.0];          // punto de equilibrio, caída atrás, rueda al suelo y zona dulce
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export class Cavallet {
  constructor() { this.on = false; this.a = 0; this.w = 0; this.t = 0; this.k = 0; this.best = 0; }
  /** ease: 0 = sin ayuda, 1 = los primeros intentos. pes: lo pesado (el jabalí) se mueve más despacio. */
  start(ease = 0, pes = 1) { this.on = true; this.a = .12; this.w = 3.0; this.t = 0; this.dolc = 0; this.free = 0; this.ease = ease; this.pes = pes; this.sd = Math.random() * 9; this.out = 0; }
  /** inp de −1 (S, baja) a 1 (W, sube). Si W ya venía pulsada de acelerar no cuenta hasta que se suelta. Devuelve '' | 'baja' | 'cae'. */
  step(dt, inp, nitro = 0) {
    if (!this.on) return ''; if (!this.free) { if (inp < .3) this.free = 1; else inp = 0; } this.t += dt; const t = this.t, e = this.ease;
    // el muelle inestable: lejos del equilibrio tira más, y con los segundos se vuelve más nervioso
    const k = (1.5 + .24 * Math.min(t, 40)) * (1 - .6 * e), wob = (Math.sin(t * 2.3 + this.sd) + Math.sin(t * 3.7 + this.sd * 2)) * (.10 + .042 * Math.min(t, 40)) * (1 - .7 * e);
    let f = (this.a - EQ) * k + inp * (4.4 - e * 1.2) + nitro * 1.1 + wob - this.w * (1.7 + e * .9); if (this.w > 0 && this.a > .5 && t < .7) f -= this.w * 5.5;      // el tirón inicial se frena solo cerca del equilibrio
    if (this.out) f = -9; else if (e && this.a > 1.06) f -= (this.a - 1.06) * 22 * e;      // red de seguridad de los primeros intentos
    this.w += f / this.pes * dt; this.a += this.w * dt; this.inp = inp; if (this.sweet) this.dolc += dt; if (this.a >= TOP) return this.end('cae'); if (this.a <= LOW && this.w < 0) return this.end('baja'); return '';
  }
  drop() { this.out = 1; }                                  // otra vez el botón: rueda al suelo sin susto
  end(r) { this.on = false; this.best = Math.max(this.best, this.t); return r; }
  get sweet() { return this.a > DOLC[0] && this.a < DOLC[1]; }
  /** Lo que paga cada instante respecto a la tarifa: poco si va baja, el máximo arriba del todo. */
  get rate() { return this.a < DOLC[0] ? .45 + .4 * this.a : 1 + 1.1 * clamp((this.a - DOLC[0]) / (TOP - DOLC[0]), 0, 1); }
}
