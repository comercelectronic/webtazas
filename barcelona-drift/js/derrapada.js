// El derrape: DERRAPE (o Shift) girando. Girar hacia dentro abre más el patinete y paga más; soltar o contragirar lo cierra. Si te pasas de vueltas, trompo.
// Como el caballito: aquí solo está el equilibrio, y `a` usa la misma escala para compartir medidor y zona verde. Ángulos en radianes.
import { DOLC, TOP } from './cavallet.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export class Derrapada {
  constructor() { this.hor = true; this.t = 0; this.a = 0; this.inp = 0; this.dd = 1; this.tot = 0; }
  /** dd: lado hacia el que gira (1 izquierda, −1 derecha). ease: 1 = los primeros derrapes, sin trompo. */
  start(dd, ease = 0) { this.dd = dd; this.t = 0; this.c = 0; this.ease = ease; this.sd = Math.random() * 9; }
  /** Al cambiar de lado el derrape sigue, pero el ángulo empieza de nuevo. */
  gira() { this.dd *= -1; this.c = 0; }
  /** q: 1 = giro a fondo hacia dentro, −1 = contragiro. Devuelve el ángulo que quiere coger la rueda de atrás. */
  vol(dt, q, d = 1, hb = 0) {
    this.t += dt; this.inp = q; const t = Math.min(this.t, 24), k = 1 - .65 * this.ease; this.c = clamp(this.c + dt * (q > .3 ? .045 : q < -.2 ? -.30 : .025) * k, 0, .5);
    return clamp((.56 + .27 * q + hb) * (.94 + d * .08) + this.c + (Math.sin(this.t * 2.6 + this.sd) + Math.sin(this.t * 4.1 + this.sd * 2)) * (.012 + .0075 * t) * k, .16, this.ease ? .96 : 1.2);
  }
  /** Con el ángulo que de verdad lleva: pone la aguja y dice si se ha pasado. */
  mira(beta, dt) { this.a = .84 + (beta - .66) * 1.05; if (this.sweet) this.tot += dt; return !this.ease && this.a >= TOP; }
  get sweet() { return this.a > DOLC[0] && this.a < DOLC[1]; }
  /** Lo que paga respecto a la tarifa: poco si va recto, el máximo justo antes del trompo. */
  get rate() { return this.a < DOLC[0] ? .45 + .4 * this.a : 1 + .7 * clamp((this.a - DOLC[0]) / (TOP - DOLC[0]), 0, 1); }
}
