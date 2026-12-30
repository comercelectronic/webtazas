/* Rivales y compañeros. Leen la trayectoria prevista del balón y se reparten los papeles:
   uno va al balón, otro acompaña y otro cubre el aro propio. s va de 0 (novato) a 1 (muy bueno). */
import * as S from './sim.mjs';
const { add, sub, mul, dot, cross, len, norm, clamp, flat, side, hoop } = S;

export class Bot {
  constructor(id, s, rng = Math.random) { Object.assign(this, { id, s, rng, t: rng() * .2, in: {}, plan: null, seq: 0, seqT: 0, err: [0, 0], role: 0, stuck: 0 }); }
  /** Tiempo aproximado que tarda la moto en llegar a un punto del suelo. */
  eta(b, p) {
    const d = [p[0] - b.p[0], 0, p[2] - b.p[2]], l = Math.hypot(d[0], d[2]); if (l < .5) return 0; const v = dot(b.v, d) / l, a = Math.acos(clamp(dot(norm(flat(b.f, [0, 1, 0])), mul(d, 1 / l)), -1, 1));
    const top = b.boost > 25 && this.s > .25 ? 40 : 26, avg = clamp((Math.max(v, 0) + top) / 2 + 4, 12, top); return Math.max(0, l - 2.5) / avg + a * .42 + (b.ground ? 0 : .35);
  }
  drive(b, to, inp, speed = 99) {
    const d = flat(sub(to, b.p), b.u), dist = len(d), r = cross(b.f, b.u), a = Math.atan2(dot(d, r), dot(d, b.f)), v = dot(b.v, b.f);
    inp.steer = clamp(a * 3, -1, 1); inp.drift = b.ground && Math.abs(a) > 1.5 && v > 9 && this.s > .3;
    // Demasiado cerca para girar: afloja.
    const tight = Math.abs(a) > .5 && dist < v * .62; let want = Math.min(speed, tight ? 11 : 99); if (Math.abs(a) > 1.9) want = Math.min(want, 16);
    inp.throttle = v < want ? 1 : v > want + 5 ? -.6 : 0; inp.boost = b.ground && v < want - 4 && v < 44 && Math.abs(a) < .3 && want > 27 && b.boost > 0 && this.s > .12 && dist > 9 && this.rng() < .4 + this.s;
    return { a, dist, v };
  }
  /** Secuencia de botones: salto, espera y voltereta en una dirección. */
  jumpSeq(kind, dodge) { if (this.seq) return; this.seq = kind; this.seqT = 0; this.dodge = dodge; }
  runSeq(m, b, inp, dt) {
    const t = (this.seqT += dt); inp.jump = false; inp.dodge = undefined;
    if (this.seq === 'flip') { inp.jump = t < .09 || (t > .13 && t < .2); if (t > .13) inp.dodge = this.dodge; inp.boost = false; if (t > .3) this.seq = 0; }
    else if (this.seq === 'high') { inp.jump = t < .2 || (t > .26 && t < .34); inp.dodge = [0, 0]; if (t > .4) this.seq = 0; }
    else if (this.seq === 'hop') { inp.jump = t < .2; if (t > .3) this.seq = 0; }
    else if (this.seq === 'aerial') {
      inp.jump = t < .2 || (t > .26 && t < .32); inp.dodge = [0, 0]; const q = m.ball, left = Math.max(.06, this.airAt - m.t), p = this.airP, need = mul(sub(sub(p, add(b.p, b.u, .9)), mul(b.v, left)), 2 / (left * left)); need[1] += S.G; b.target = norm(need);
      inp.boost = dot(b.f, b.target) > .75 && len(need) > 6 && b.boost > 0; void q;
      if (t > .45 && b.ground) this.seq = 0; if (left <= .07 || t > 2.6 || (t > .5 && b.jumps < 2 && len(sub(m.ball.p, b.p)) < 5.5)) { if (b.jumps < 2 && len(sub(m.ball.p, b.p)) < 6) { inp.jump = true; inp.dodge = [1, 0]; } this.seq = 0; }
    }
    if (!this.seq) b.target = null;
  }
  think(m, dt) {
    const b = m.bikes[this.id], q = m.ball, inp = this.in, s = this.s, r = this.rng, sd = side(b.team); inp.jump = false; inp.boost = false; inp.drift = false; inp.dodge = undefined; inp.roll = 0; inp.trick = false;
    if (!this.seq) b.target = null;
    if (b.dead > 0 || m.phase === 'count' || m.phase === 'end') { inp.throttle = inp.steer = 0; this.seq = 0; this.kick = m.phase === 'count' ? true : this.kick; return inp; }
    if (this.seq) { this.runSeq(m, b, inp, dt); if (this.seq === 'aerial' || (!b.ground && this.seq)) return inp; }
    if (m.phase === 'goal') { inp.throttle = .3; inp.steer = Math.sin(m.t + this.id) * .5; return inp; }
    if (!b.ground) {
      // En el aire y lejos del balón: truco para cargar turbo, soltándolo con margen.
      inp.steer = 0; inp.throttle = 0; const h = b.p[1] - S.floorY(b.p[0], b.p[2]), v = b.v[1], left = (v + Math.sqrt(Math.max(0, v * v + 2 * S.G * h))) / S.G;
      if (this.show && !b.flip && b.jt > .15) inp.trick = b.trick ? b.tk < .62 && left > .22 + (1 - s) * r() * .12 : left > .95; return inp;
    }
    this.show = false;
    this.t -= dt; const pr = m.pred; if (!pr) { this.drive(b, q.p, inp); return inp; }

    // Saque: quien esté más cerca va directo con turbo y remata con voltereta.
    if (this.kick) { if (m.touch.length) this.kick = false; else { const mates = m.bikes.filter((x) => x.team === b.team && x.dead <= 0).sort((x, y) => len(x.p) - len(y.p) || x.slot - y.slot); if (mates[0] === b) { const k = this.drive(b, [q.p[0] - sd * 0, 0, q.p[2] - sd * .5], inp); inp.boost = this.s > .1 && b.boost > 0 && Math.abs(k.a) < .3; if (k.dist < 9 && s > .25) this.jumpSeq('flip', [1, clamp(k.a * 2, -.5, .5)]); return inp; } } }

    if (this.t <= 0) { this.t = .2 - .13 * s + r() * .05; this.decide(m, b, pr); }
    const p = this.plan; if (!p) return inp;
    if (p.kind === 'ball') {
      const tl = p.at - m.t, I = p.p, D = p.dir, off = sub(I, b.p); off[1] = 0; const d = len(off), al = dot(norm(off), D);
      // Se coloca detrás del balón según la dirección del tiro y luego entra recto.
      const back = al > .9 ? S.BALL_R * .5 : clamp(d * .55, 3, 17), sdv = cross([0, 1, 0], D), lat = al < 0 ? Math.sign(dot(sub(b.p, I), sdv) || 1) * clamp(8 + al * -4, 6, 12) : 0; let to = add(add([I[0], 0, I[2]], D, -back), sdv, lat);
      to[0] = clamp(to[0] + this.err[0], -S.W + 2, S.W - 2); to[2] = clamp(to[2] + this.err[1], -S.L + 2, S.L - 2);
      const sp = al > .8 && tl > .1 ? clamp(d / Math.max(.12, tl) * 1.06, 16, 46) : 40, k = this.drive(b, to, inp, sp), rd = len(sub(q.p, add(b.p, b.u, .9))), rv = dot(sub(b.v, q.v), norm(sub(q.p, b.p))), face = dot(norm(flat(sub(q.p, b.p), [0, 1, 0])), b.f);
      if (rd < 4.2 + clamp(rv, 0, 40) * .19 && face > .86 && rv > 5) {
        if (!p.shoot && q.p[1] < 4.6 && r() < .02 + s * .2) this.jumpSeq('flip', [1, clamp(k.a * 2, -.6, .6)]);
        else if (q.p[1] > 4 && q.p[1] < 9.5 && r() < .04 + s * .3) this.jumpSeq(q.p[1] > 6 ? 'high' : 'hop');
      }
      // Tiro a canasta: llega al balón con la rueda levantada.
      if (p.shoot && rd < 20 && face > .7) { inp.trick = true; if (k.v > 30) { inp.throttle = 0; inp.boost = false; } }
      if (p.air && s > .45 && b.boost > 28 && Math.abs(k.a) < .35 && b.u[1] > .9 && tl < p.air && tl > .5) { this.airP = add(I, D, -1.4); this.airP[1] -= .5; this.airAt = p.at; this.jumpSeq('aerial'); }
    } else {
      const k = this.drive(b, p.p, inp, p.v || 99); if (k.dist < 5 && p.kind === 'wait') { inp.throttle = 0; inp.boost = false; this.drive(b, add(q.p, [0, -q.p[1], 0]), inp, 6); inp.boost = false; }
      // Voltereta para ganar velocidad en recorridos largos.
      if (s > .5 && b.ground && b.u[1] > .95 && k.dist > 38 && Math.abs(k.a) < .12 && k.v > 18 && b.boost < 60 && r() < .02) { if (r() < .5) this.jumpSeq('flip', [1, 0]); else { this.show = true; this.jumpSeq('hop'); } }
    }
    // Atascado contra algo: marcha atrás un momento.
    if (len(b.v) < 2 && inp.throttle) this.stuck += dt; else this.stuck = Math.max(0, this.stuck - dt * 2); if (this.stuck > .8) { inp.throttle = -1; inp.steer *= -1; inp.boost = false; if (this.stuck > 1.7) this.stuck = 0; }
    return inp;
  }
  /** Primer punto de la trayectoria al que se llega a tiempo. */
  meet(m, b, pr, high) {
    const pts = pr.pts; for (let i = 2; i < pts.length; i += 2) { const o = pts[i]; if (o.p[1] > high) continue; const e = this.eta(b, o.p); if (e <= o.t + .05) return { ...o, e }; }
    const o = pts[pts.length - 1]; return { ...o, e: this.eta(b, o.p), late: true };
  }
  decide(m, b, pr) {
    const s = this.s, r = this.rng, sd = side(b.team), own = hoop(1 - b.team), tgt = hoop(b.team), q = m.ball, team = m.bikes.filter((x) => x.team === b.team);
    const air = s > .6 ? 4 + (s - .5) * 26 : 0, me = this.meet(m, b, pr, 4.3), up = air && b.boost > 35 ? this.meet(m, b, pr, air) : null, danger = pr.goal === 1 - b.team;
    // Reparto: quien llega antes va; estar del lado propio del balón da ventaja.
    const cost = (x) => { const g = x === b ? me : this.meet(m, x, pr, 4.3), be = (g.p[2] - x.p[2]) * sd; return (x.dead > 0 ? 9 : 0) + g.t + g.e * .5 + (be < -2 ? .9 : 0) + (x.human ? (danger ? .5 : -.12) : 0) + x.slot * .01; }, mine = cost(b); let rank = 0; for (const x of team) if (x !== b && cost(x) < mine) rank++; this.role = rank;
    const e = (1 - s) * 3.4; if (r() < .25) this.err = [(r() - .5) * e, (r() - .5) * e];
    const take = up && up.t < me.t - .35 && up.p[1] > 4.3 ? up : me;
    if (rank === 0 || (danger && rank === 1 && pr.at < 2.4)) {
      let D; const I = take.p, ownD = Math.hypot(I[0] - own[0], I[2] - own[2]), behind = (I[2] - b.p[2]) * sd;
      const T = norm([tgt[0] - I[0], 0, tgt[2] - I[2]]), A = norm([I[0] - own[0], 0, I[2] - own[2]]);
      const far = Math.hypot(I[0] - tgt[0], I[2] - tgt[2]), shoot = !danger && ownD > 30 && far < 34 + s * 26 && far > 7 && (far < 34 || r() < .4 + s * .4 || (this.plan && this.plan.shoot)); if (danger || ownD < 26) D = norm(add(mul(A, 1.2), T, .7)); else D = T;
      // Si está por delante del balón, los buenos vuelven a su campo antes de atacar.
      if (behind < -4 && s > .3 && !danger && rank === 0 && ownD > 20 && team.length > 1) { this.plan = { kind: 'go', p: [clamp(I[0] * .4, -30, 30), 0, clamp(I[2] - sd * 26, -40, 40)] }; return; }
      this.plan = { kind: 'ball', shoot, p: I, dir: D, at: m.t + take.t, air: take === up ? clamp(.6 + take.p[1] * .075, .7, 1.7) : 0 }; return;
    }
    // Sin turbo: recoge una placa de camino.
    if (b.boost < 40 && !danger) { let best = null, bd = 1e9; for (const a of m.pads) { if (a.t > 1.2) continue; const d = Math.hypot(a.p[0] - b.p[0], a.p[2] - b.p[2]), f = (a.p[2] - q.p[2]) * sd > 8 ? 26 : 0, c = d + f + (a.big ? -14 * s : 6); if (d < 46 && c < bd) { bd = c; best = a; } } if (best && r() < .4 + s * .6) { this.plan = { kind: 'go', p: best.p }; return; } }
    const last = rank >= team.length - 1 && team.length > 1; const z = q.p[2] * sd; // avance del balón hacia el aro rival
    if (last && team.length > 2) this.plan = { kind: 'wait', p: [clamp(q.p[0] * .25, -12, 12), 0, sd * clamp(z - 48, -37, 4)], v: 30 };
    else this.plan = { kind: 'wait', p: [clamp(q.p[0] * .45 + (b.slot % 2 ? 9 : -9), -38, 38), 0, sd * clamp(z - (28 - s * 6), -37, 26)], v: 34 };
  }
}
