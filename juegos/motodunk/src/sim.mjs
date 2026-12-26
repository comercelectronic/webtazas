/* Moto Dunk — reglas y física, sin nada de dibujo.
   x: ancho, y: alto, z: largo. El equipo 0 ataca la canasta de +z y el 1 la de -z.
   El estadio es una caja redondeada: su función de distancia da el suelo en cualquier punto,
   así que una moto puede subir por la curva y rodar por las paredes. */
export const W = 24, L = 36, H = 18, R = 6;
export const RIM_Y = 5.6, RIM_R = 1.75, RIM_Z = L - 6.2, BOARD_Z = L - 4, BOARD = { hw: 3.6, y0: 5.2, y1: 9.6 };
export const BALL_R = .85, THREE = 18;
const G = 23, BG = 20, FLIP = .55;

// ---------- Vectores ----------
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
/** Quita de a la parte que va en la dirección n. */
export const flat = (a, n) => add(a, n, -dot(a, n));
export const rotate = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a), x = cross(k, v), d = dot(k, v) * (1 - c); return [v[0] * c + x[0] * s + k[0] * d, v[1] * c + x[1] * s + k[1] * d, v[2] * c + x[2] * s + k[2] * d]; };
export const side = (team) => (team === 0 ? 1 : -1);
export const hoop = (team) => [0, RIM_Y, side(team) * RIM_Z];

/** Distancia a la pared más cercana y su normal hacia dentro. */
export function surface(p, r = 0) {
  const c = [p[0], p[1] - H / 2, p[2]], h = [W - R, H / 2 - R, L - R];
  const q = [Math.abs(c[0]) - h[0], Math.abs(c[1]) - h[1], Math.abs(c[2]) - h[2]];
  const o = [Math.max(q[0], 0), Math.max(q[1], 0), Math.max(q[2], 0)], l = len(o);
  let n, d;
  if (l > 0) { d = R - l; n = [-Math.sign(c[0]) * o[0] / l, -Math.sign(c[1]) * o[1] / l, -Math.sign(c[2]) * o[2] / l]; }
  else { const i = q[0] > q[1] ? (q[0] > q[2] ? 0 : 2) : q[1] > q[2] ? 1 : 2; d = R - q[i]; n = [0, 0, 0]; n[i] = -Math.sign(c[i]) || 1; }
  return { d: d - r, n };
}

// Placas de turbo: seis grandes y las pequeñas.
export const PADS = [];
for (const [x, z] of [[-17, 0], [17, 0], [-15, 24], [15, 24], [-15, -24], [15, -24]]) PADS.push({ p: [x, 0, z], big: true });
for (const [x, z] of [[0, 9], [0, -9], [-8, 14], [8, 14], [-8, -14], [8, -14], [0, 20], [0, -20], [-9, 4], [9, -4], [-9, -4], [9, 4], [-7, 26], [7, 26], [-7, -26], [7, -26]]) PADS.push({ p: [x, 0, z], big: false });

export class Match {
  /** size: motos por equipo. */
  constructor({ size = 2, time = 120, rng = Math.random, count = 3 } = {}) {
    Object.assign(this, { size, time, rng, score: [0, 0], events: [], over: false, golden: false, phase: 'count', phaseT: count, t: 0 });
    this.bikes = [];
    for (let i = 0; i < size * 2; i++) this.bikes.push({ id: i, team: i < size ? 0 : 1, slot: i % size, speed: 1, stats: { pts: 0, dunk: 0, steal: 0, block: 0 } });
    this.pads = PADS.map((a) => ({ ...a, t: 0 }));
    this.reset();
  }
  emit(type, data) { this.events.push({ type, ...data }); }
  reset() {
    for (const b of this.bikes) {
      const s = side(b.team), off = this.size === 1 ? 0 : this.size === 2 ? (b.slot ? 8 : -5) : [0, -10, 10][b.slot];
      Object.assign(b, { p: [off * s, 0, -s * (14 + (b.slot ? 7 : 0))], v: [0, 0, 0], f: norm([-off * s * .5, 0, s * 20]), u: [0, 1, 0], ground: true, jumps: 0, jt: 0, flip: 0, fa: [1, 0], stun: 0, safe: 0, dash: 0, dashCd: 0, boost: 45, boosting: false, charge: -1, hot: 0, steer: 0, prev: {} });
    }
    this.ball = { p: [0, 7, 0], v: [0, 3, 0], holder: -1, last: -1, lastT: 9, from: -1, dist: 0, hot: false, sure: false, dead: false, shot: false, passTo: -1 };
    this.pads.forEach((a) => { a.t = 0; });
  }

  // ---------- Tiro y pase ----------
  /** Zona verde de la barra: más estrecha cuanto más lejos. */
  zone(b) { const h = hoop(b.team), d = Math.hypot(h[0] - b.p[0], h[2] - b.p[2]); let near = 99;
    for (const o of this.bikes) if (o.team !== b.team && o.stun <= 0) near = Math.min(near, len(add(o.p, b.p, -1)));
    // Con un rival encima cuesta más: defender sirve de algo aunque no robes.
    return { c: .72, w: clamp(.38 - d * .0055, .13, .36) * (near < 7 ? .62 : 1), d, near }; }
  meter(b) { const t = (b.charge / .75) % 2; return t < 1 ? t : 2 - t; }
  carry(b) { return add(add(b.p, b.u, 2.15), b.f, 1.35); }
  release(b, from) { Object.assign(this.ball, { holder: -1, p: from || this.carry(b), last: b.team, from: b.id, lastT: 0, sure: false, shot: false, hot: false, passTo: -1 }); b.charge = -1; }
  /** Lanza el balón para que caiga justo en el punto dado, con esa altura máxima. */
  lob(target, top) {
    const b = this.ball, vy = Math.sqrt(2 * BG * Math.max(.1, top - b.p[1])), t = vy / BG + Math.sqrt(2 * Math.max(.1, top - target[1]) / BG);
    b.v = [(target[0] - b.p[0]) / t, vy, (target[2] - b.p[2]) / t];
  }
  shoot(b) {
    const z = this.zone(b), m = this.meter(b), off = Math.max(0, Math.abs(m - z.c) - z.w / 2), good = off === 0, hot = b.hot > 0;
    this.release(b);
    const h = hoop(b.team), d = z.d, dir = norm([h[0] - b.p[0], 0, h[2] - b.p[2]]);
    if (!good) { const e = (m < z.c ? -1 : 1) * (.95 + off * 9) * (.8 + this.rng() * .4), k = (this.rng() - .5) * 2.4; h[0] += dir[0] * e - dir[2] * k; h[2] += dir[2] * e + dir[0] * k; }
    this.lob(h, Math.min(H - 2, Math.max(this.ball.p[1], RIM_Y) + 2.6 + d * .13));
    Object.assign(this.ball, { dist: d, hot, sure: good, shot: true });
    b.hot = 0;
    this.emit('shot', { id: b.id, team: b.team, good });
  }
  mateFor(b) {
    // Prefiere a quien está más cerca de la canasta contraria y sin rivales encima.
    const h = hoop(b.team); let best = null, bs = -1e9;
    for (const m of this.bikes) if (m.team === b.team && m !== b && m.stun <= 0) {
      let open = 12; for (const o of this.bikes) if (o.team !== b.team) open = Math.min(open, len(add(o.p, m.p, -1)));
      const s = open - len(add(h, m.p, -1)) * .5; if (s > bs) { bs = s; best = m; }
    }
    return best;
  }
  pass(b) {
    const m = this.mateFor(b); if (!m) return false;
    this.release(b);
    const d = len(add(m.p, b.p, -1)), t = clamp(d / 34, .3, 1.3), to = add(add(m.p, m.v, t), m.u, 1.4), q = this.ball;
    q.v = [(to[0] - q.p[0]) / t, (to[1] - q.p[1]) / t + BG * t / 2, (to[2] - q.p[2]) / t]; q.passTo = m.id;
    this.emit('pass', { id: b.id, team: b.team }); return true;
  }
  pop(b) { if (this.ball.holder !== b.id) return; this.release(b, add(b.p, b.u, 2.4)); this.ball.v = [b.v[0] * .4 + (this.rng() - .5) * 9, 10, b.v[2] * .4 + (this.rng() - .5) * 9]; b.hot = 0; }
  take(b) { const q = this.ball, block = q.shot && q.last !== b.team && q.lastT < 2.4; q.holder = b.id; q.shot = false; q.passTo = -1; b.safe = Math.max(b.safe, .8); b.charge = -1; if (block) b.stats.block++; this.emit(block ? 'block' : 'pick', { id: b.id, team: b.team }); }

  score_(team, pts, kind, who) {
    this.score[team] += pts; this.ball.dead = true; this.full = kind === 'dunk'; this.phase = 'goal'; this.phaseT = this.full ? 2 : 1.3;
    const b = this.bikes[who]; if (b && b.team === team) { b.stats.pts += pts; if (kind === 'dunk') b.stats.dunk++; }
    this.emit('basket', { team, pts, kind, id: who });
  }

  // ---------- Moto ----------
  stepBike(b, inp, dt) {
    const q = this.ball, has = q.holder === b.id, pr = b.prev, ok = b.stun <= 0;
    const jump = inp.jump && !pr.jump, act = inp.shoot && !pr.shoot, rel = !inp.shoot && pr.shoot, pass = inp.pass && !pr.pass;
    b.prev = { jump: !!inp.jump, shoot: !!inp.shoot, pass: !!inp.pass };
    for (const k of ['stun', 'safe', 'dash', 'dashCd', 'hot']) if (b[k] > 0 && !(k === 'hot' && !b.ground)) b[k] = Math.max(0, b[k] - dt);
    const st = ok ? clamp(inp.steer || 0, -1, 1) : 0, th = ok ? clamp(inp.throttle || 0, -1, 1) : 0;
    b.steer += (st - b.steer) * Math.min(1, dt * 12);
    b.boosting = !!(ok && inp.boost && b.boost > 0);
    if (b.boosting) b.boost = Math.max(0, b.boost - 31 * dt);
    const top = (has ? 19.5 : 21.5) * b.speed, topB = (has ? 28 : 33) * b.speed;

    if (b.ground) {
      const s = surface(b.p), n = s.n;
      b.u = norm(add(b.u, add(n, b.u, -1), Math.min(1, dt * 16))); b.f = norm(flat(b.f, n));
      let vf = dot(b.v, b.f), right = cross(b.f, n), vs = dot(b.v, right);
      const yaw = b.steer * clamp(vf / 5, -1, 1) * (3.5 - clamp(Math.abs(vf) / 33, 0, 1) * 1.5);
      b.f = norm(rotate(b.f, n, -yaw * dt)); right = cross(b.f, n);
      if (b.dash > 0) vf = Math.max(vf, 30);
      else {
        const lim = b.charge >= 0 ? top * .72 : top;
        if (th > 0) vf += vf < 0 ? 48 * dt : vf < lim * th ? Math.min(lim * th - vf, 26 * dt) : -7 * dt;
        else if (th < 0) vf += vf > 0 ? -46 * dt : Math.max(-9 - vf, -20 * dt);
        else vf -= Math.sign(vf) * Math.min(Math.abs(vf), 9 * dt);
        if (b.boosting && vf < topB) vf = Math.min(topB, vf + 34 * dt);
        if (vf > topB) vf -= 14 * dt;
      }
      vs *= Math.exp(-(b.boosting && Math.abs(st) > .6 ? 4.5 : 9) * dt);
      b.v = add(add([0, 0, 0], b.f, vf), right, vs);
      b.v = add(b.v, flat([0, -G * .55, 0], n), dt);
      b.p = add(b.p, b.v, dt);
      const e = surface(b.p); b.p = add(b.p, e.n, -e.d); b.v = flat(b.v, e.n);
      if (ok && jump) { b.v = add(b.v, e.n, 11.5); b.ground = false; b.jumps = 1; b.jt = 0; this.emit('jump', { id: b.id, team: b.team }); }
      else if ((e.n[1] < .3 && len(b.v) < 8) || (e.n[1] < -.3 && !b.boosting)) { b.v = add(b.v, e.n, 3); b.ground = false; b.jumps = 1; b.jt = 1; }
    } else {
      b.jt += dt; b.v[1] -= G * dt;
      // En el aire: gira con la dirección y, con turbo, levanta el morro para volar.
      const hd = Math.hypot(b.f[0], b.f[2]) > .15 ? norm([b.f[0], 0, b.f[2]]) : norm([b.v[0], 0, b.v[2] + 1e-4]);
      const h2 = rotate(hd, [0, 1, 0], -b.steer * 2.9 * dt), pit = th < -.3 ? 1.05 : b.boosting ? .62 : clamp(b.v[1] * .03, -.35, .3);
      const wf = [h2[0] * Math.cos(pit), Math.sin(pit), h2[2] * Math.cos(pit)], k = Math.min(1, dt * 5.5);
      b.f = norm(add(rotate(b.f, [0, 1, 0], -b.steer * 2.9 * dt), add(wf, b.f, -1), k));
      const wu = norm(flat([0, 1, 0], b.f)); b.u = norm(flat(add(b.u, add(wu, b.u, -1), k), b.f)); if (dot(b.u, wu) < -.98) b.u = norm(add(b.u, cross(b.f, b.u), .3));
      if (b.boosting) b.v = add(b.v, b.f, 47 * dt);
      if (th > 0) b.v = add(b.v, h2, 7 * dt);
      const sp = len(b.v); if (sp > 34) b.v = b.v.map((x) => x * 34 / sp);
      if (ok && jump && b.jumps < 2) {
        const r = cross(h2, [0, 1, 0]), sd = Math.abs(st) > .5 ? Math.sign(st) : 0, fw = sd ? 0 : th < -.3 ? -1 : 1;
        b.jumps = 2; b.flip = 1e-3; b.fa = [fw, sd]; b.v[1] = Math.max(b.v[1], 0) * .45 + 9.2;
        b.v = add(add(b.v, h2, fw * 5), r, sd * 9); this.emit('flip', { id: b.id, team: b.team });
      }
      if (b.flip > 0) { b.flip += dt / FLIP; if (b.flip >= 1) { b.flip = 0; if (has && !b.hot) { b.hot = 2.2; this.emit('trick', { id: b.id, team: b.team }); } } }
      // Imán para el mate: con el balón y yendo hacia el aro, la moto se encarrila sola.
      if (has && ok) {
        const h = hoop(b.team), to = [h[0] - b.p[0], 0, h[2] - b.p[2]], d = len(to), hv = Math.hypot(b.v[0], b.v[2]);
        if (d < 12 && hv > 4 && (b.v[0] * to[0] + b.v[2] * to[2]) / (d * hv + .01) > .35) {
          const sp2 = clamp(hv, 9, 17), a = Math.min(1, dt * 6);
          b.v[0] += (to[0] / d * sp2 - b.v[0]) * a; b.v[2] += (to[2] / d * sp2 - b.v[2]) * a;
          if (d < 8 && b.p[1] < RIM_Y - 1.2 && b.p[1] > 1.6) b.v[1] += 34 * dt;
        }
      }
      b.p = add(b.p, b.v, dt);
      const e = surface(b.p);
      if (e.d <= 0) {
        b.p = add(b.p, e.n, -e.d); const vn = dot(b.v, e.n);
        if (vn < 0) { b.v = flat(b.v, e.n); b.ground = true; b.jumps = 0; b.flip = 0; b.f = norm(flat(b.f, e.n)); this.emit('land', { id: b.id, team: b.team, v: -vn }); }
      }
    }
    // Tablero.
    const s = Math.sign(b.p[2]), c = add(b.p, b.u, .9), dz = c[2] - s * BOARD_Z;
    if (Math.abs(c[0]) < BOARD.hw + .5 && c[1] > BOARD.y0 - .5 && c[1] < BOARD.y1 + .5 && Math.abs(dz) < 1) { const o = Math.sign(dz) || -s; b.p[2] += o * (1 - Math.abs(dz)); if (b.v[2] * o < 0) b.v[2] *= -.3; }

    if (!ok || this.phase !== 'play') { if (!has) b.charge = -1; if (this.phase !== 'play') return; }
    if (ok && has) {
      if (pass && this.pass(b)) return;
      if (act) b.charge = 0;
      else if (b.charge >= 0) { b.charge += dt; if (rel || b.charge > 3) this.shoot(b); }
    } else {
      b.charge = -1;
      if (ok && pass) { b.call = this.t; this.emit('call', { id: b.id, team: b.team }); }
      if (ok && act && b.dashCd <= 0) { b.dash = .24; b.dashCd = 2; if (!b.ground) b.v = add(b.v, b.f, 13); this.emit('dash', { id: b.id, team: b.team }); }
    }
  }

  step(dt, inputs) {
    this.t += dt; const q = this.ball;
    if (this.phase === 'count') {
      this.phaseT -= dt;
      if (this.phaseT <= 0) { this.phase = 'play'; this.emit('go', {}); }
      return;
    }
    if (this.phase === 'goal') {
      this.phaseT -= dt;
      if (this.phaseT <= 0) {
        if (this.golden || (this.time <= 0 && this.score[0] !== this.score[1])) { this.finish(); return; }
        if (this.time <= 0) { this.golden = true; this.emit('golden', {}); }
        // Tras un mate se saca de centro; tras el resto, el balón vuelve al medio y el juego sigue.
        if (this.full || this.golden) { this.reset(); this.phase = 'count'; this.phaseT = 2; this.emit('kickoff', {}); return; }
        Object.assign(q, { p: [0, 6, 0], v: [0, 9, 0], holder: -1, last: -1, from: -1, lastT: 9, dead: false, sure: false, shot: false, hot: false, passTo: -1 });
        this.phase = 'play'; this.emit('throw', {});
      }
    } else if (this.phase === 'play' && !this.golden) {
      this.time = Math.max(0, this.time - dt);
      // El tiro que ya está en el aire cuenta aunque suene la bocina.
      if (this.time <= 0 && !(q.shot && q.lastT < 3)) {
        if (this.score[0] === this.score[1]) { this.golden = true; this.emit('golden', {}); } else this.finish();
      }
    }
    if (this.phase === 'end') inputs = [];
    this.bikes.forEach((b, i) => this.stepBike(b, inputs[i] || {}, dt));
    this.contacts();
    for (const a of this.pads) {
      if (a.t > 0) { a.t -= dt; continue; }
      for (const b of this.bikes) if (b.boost < 100 && Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]) < (a.big ? 2.1 : 1.6) && b.p[1] < 1.6) { b.boost = Math.min(100, b.boost + (a.big ? 100 : 20)); a.t = a.big ? 8 : 4; this.emit('pad', { id: b.id, big: a.big, p: a.p }); break; }
    }
    this.stepBall(dt);
  }
  finish() { if (this.over) return; this.over = true; this.phase = 'end'; this.emit('end', {}); }

  contacts() {
    const q = this.ball, n = this.bikes.length;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = this.bikes[i], b = this.bikes[j], d = add(add(b.p, b.u, .8), add(a.p, a.u, .8), -1), l = len(d);
      if (l > 2.5 || l < 1e-6) continue;
      const nn = d.map((x) => x / l);
      if (a.team !== b.team && this.phase === 'play') for (const [x, y, s] of [[a, b, 1], [b, a, -1]]) {
        if (y.safe > 0 || y.stun > 0 || x.stun > 0) continue;
        const sx = dot(x.v, nn) * s, sy = dot(y.v, nn) * s, has = q.holder === y.id;
        if (x.dash > 0 && has) { q.holder = x.id; q.last = x.team; x.safe = 1.4; x.dash = 0; x.hot = 0; y.charge = -1; y.hot = 0; y.stun = .8; y.safe = 1.8; x.stats.steal++; this.emit('steal', { id: x.id, team: x.team, to: y.id }); }
        else if (len(x.v) > 27 && sx > 14 && sx - sy > 7) { this.pop(y); y.stun = 1.1; y.safe = 2.4; y.v = add(add(y.v, nn, s * 13), [0, 1, 0], 8); y.ground = false; y.jumps = 2; this.emit('demo', { id: x.id, team: x.team, to: y.id }); }
        else if (has && sx - sy > 11) { this.pop(y); y.safe = 1; this.emit('hit', { id: x.id, team: x.team }); }
      }
      if (l < 2) {
        const k = (2 - l) / 2, rv = dot(add(b.v, a.v, -1), nn);
        for (const [x, s] of [[a, -1], [b, 1]]) { x.p = add(x.p, nn, s * k); if (rv < 0) x.v = add(x.v, nn, -s * rv * .5); const e = surface(x.p); if (e.d < 0 || x.ground) x.p = add(x.p, e.n, -e.d); }
      }
    }
  }

  stepBall(dt) {
    const q = this.ball; q.lastT += dt;
    if (q.holder >= 0) {
      const b = this.bikes[q.holder]; q.p = this.carry(b); q.v = b.v.slice(); q.last = b.team; q.from = b.id;
      const e = surface(q.p, BALL_R); if (e.d < 0) q.p = add(q.p, e.n, -e.d);
      const h = hoop(b.team), d = Math.hypot(q.p[0] - h[0], q.p[2] - h[2]);
      if (this.phase === 'play' && !b.ground && b.stun <= 0 && d < 2.1 && q.p[1] > RIM_Y - .1) {
        const pts = 3 + (b.hot > 0 ? 1 : 0);
        this.release(b, h.slice()); q.v = [0, -17, 0]; b.hot = 0; b.v = [b.v[0] * .25, 5, b.v[2] * .25];
        this.score_(b.team, pts, 'dunk', b.id);
      }
      return;
    }
    // Si el balón queda perdido demasiado rato, vuelve al centro.
    if (this.phase === 'play' && q.lastT > 14) Object.assign(q, { p: [0, 6, 0], v: [0, 9, 0], lastT: 9, last: -1, from: -1 });
    const y0 = q.p[1];
    q.v[1] -= BG * dt; q.p = add(q.p, q.v, dt);
    for (const s of [1, -1]) {
      const hz = s * RIM_Z, dx = q.p[0], dz = q.p[2] - hz, d = Math.hypot(dx, dz);
      if (y0 >= RIM_Y && q.p[1] < RIM_Y && d < RIM_R - .25 && !q.dead) {
        q.v[0] *= .15; q.v[2] *= .15; q.v[1] *= .55; q.sure = false;
        if (this.phase === 'play') {
          const team = s === 1 ? 0 : 1, own = q.last !== team, far = !own && q.shot && q.dist > THREE;
          this.score_(team, own ? 2 : (far ? 3 : 2) + (q.hot ? 1 : 0), own ? 'own' : far ? 'three' : 'two', q.from);
        }
        break;
      }
      if (q.sure || q.dead) continue;
      if (d > .01 && Math.abs(q.p[1] - RIM_Y) < BALL_R) {
        const e = add(q.p, [dx / d * RIM_R, RIM_Y, hz + dz / d * RIM_R], -1), l = len(e);
        if (l < BALL_R && l > 0) { const n = e.map((x) => x / l); q.p = add(q.p, n, BALL_R - l); const vn = dot(q.v, n); if (vn < 0) { q.v = add(q.v, n, -1.6 * vn); this.emit('rim', { v: -vn }); } }
      }
      const bz = q.p[2] - s * BOARD_Z;
      if (Math.abs(q.p[0]) < BOARD.hw + .3 && q.p[1] > BOARD.y0 && q.p[1] < BOARD.y1 && Math.abs(bz) < BALL_R + .15) { const o = Math.sign(bz) || -s; q.p[2] = s * BOARD_Z + o * (BALL_R + .15); if (q.v[2] * o < 0) { q.v[2] *= -.62; this.emit('rim', { v: 9 }); } }
    }
    const e = surface(q.p, BALL_R);
    if (e.d < 0) {
      q.p = add(q.p, e.n, -e.d); const vn = dot(q.v, e.n);
      if (vn < 0) { q.v = add(q.v, e.n, -(vn < -2.5 ? 1.7 : 1) * vn); q.v = add(q.v, flat(q.v, e.n), -Math.min(1, dt * 4)); if (vn < -2.5) this.emit('bounce', { v: -vn }); if (e.n[1] > .5) { q.sure = false; q.shot = false; q.hot = false; q.passTo = -1; } }
    }
    if (q.dead || this.phase !== 'play') return;
    let best = null, bd = 1e9;
    for (const b of this.bikes) {
      if (b.stun > 0 || (b.id === q.from && q.lastT < .5)) continue;
      const d = len(add(q.p, add(b.p, b.u, 1.3), -1)), r = b.id === q.passTo ? 3.6 : q.last === b.team && q.shot ? 0 : 2.55;
      if (d < r && d < bd) { bd = d; best = b; }
    }
    if (best) this.take(best);
  }
}

// ---------- Rivales y compañeros ----------
/** s: de 0 (novato) a 1 (muy bueno). */
export class Bot {
  constructor(id, s, rng = Math.random) { Object.assign(this, { id, s, rng, t: rng() * .3, plan: null, hold: 0, in: { steer: 0, throttle: 0 }, goal: [0, 0, 0] }); }
  drive(b, to, inp) {
    const d = flat(add(to, b.p, -1), b.u), dist = len(d), r = cross(b.f, b.u), a = Math.atan2(dot(d, r), dot(d, b.f));
    inp.steer = clamp(a * 2.4, -1, 1);
    inp.throttle = Math.abs(a) > 1.7 && dist < 9 ? .35 : dist < 2 ? .4 : 1;
    inp.boost = Math.abs(a) < .28 && dist > 12 && b.boost > 25 - 20 * this.s && this.s > .15 && b.ground;
    return { a, dist };
  }
  think(m, dt) {
    const b = m.bikes[this.id], q = m.ball, s = this.s, r = this.rng, inp = this.in, h = hoop(b.team), sd = side(b.team), mine = q.holder === b.id;
    this.hold -= dt; if (this.hold <= 0) inp.jump = false;
    inp.pass = false; inp.boost = false;
    const hop = () => { if (!inp.jump && this.hold < -.05) { inp.jump = true; this.hold = .07; } };
    this.t -= dt; const tick = this.t <= 0; if (tick) this.t = .3 - .2 * s + r() * .05;
    if (m.phase !== 'play') { this.plan = null; inp.shoot = false; inp.steer = 0; inp.throttle = m.phase === 'goal' ? .3 : 0; return inp; }
    let near = 99, foe = null; for (const o of m.bikes) if (o.team !== b.team) { const d = len(add(o.p, b.p, -1)); if (d < near) { near = d; foe = o; } }

    if (mine) {
      const d = Math.hypot(h[0] - b.p[0], h[2] - b.p[2]);
      if (!this.plan) this.plan = { dunk: r() < .12 + .3 * s, d: r() < .1 + .3 * s ? THREE + 1 + r() * 4 : 8 + r() * 9, aim: 0, t: 0 };
      const p = this.plan; p.t += dt;
      if (b.charge >= 0) { this.drive(b, [h[0], 0, h[2]], inp); inp.boost = false; if (b.charge > .3 && Math.abs(m.meter(b) - (m.zone(b).c + p.aim)) < .04) inp.shoot = false; return inp; }
      inp.shoot = false;
      const mate = m.size > 1 && tick ? m.mateFor(b) : null;
      if (mate && p.t > .5) {
        const md = len(add(h, mate.p, -1)), asked = mate.call !== undefined && m.t - mate.call < 1.2;
        if (asked || (near < 6 && md < d - 2 && r() < .15 + .4 * s) || (mate.human && md < d - 8 && r() < .12)) { inp.pass = true; return inp; }
      }
      const { a } = this.drive(b, [h[0], 0, h[2]], inp);
      if (d < 16) inp.boost = false;
      if (p.dunk) {
        if (b.ground && d < 11.5 && d > 5 && Math.abs(a) < .35 && len(b.v) > 9 && b.u[1] > .8) hop();
        else if (!b.ground && b.jumps === 1 && b.v[1] < 4.5) hop();
        else if (b.ground && d < 4) { p.dunk = false; p.d = 14; }
      } else if (d < p.d && p.t > .35 && (d > 4 || p.t > 3)) { p.aim = (r() - .5) * 2 * (.46 - .34 * s); inp.shoot = true; }
      if (tick && foe && foe.dash > 0 && near < 6 && b.ground && r() < s * .8) hop();
      return inp;
    }
    this.plan = null; if (inp.shoot && b.dash <= 0) inp.shoot = false;
    const holder = q.holder >= 0 ? m.bikes[q.holder] : null;
    if (tick) {
      // Quién va a por el balón: el que esté más cerca de cada equipo.
      const dq = (x) => len(add(q.p, x.p, -1)) + (x.stun > 0 ? 20 : 0); let rank = 0;
      for (const o of m.bikes) if (o.team === b.team && o !== b && (o.human ? dq(o) * 1.25 : dq(o)) < dq(b)) rank++;
      if (holder && holder.team === b.team) {
        const lado = b.slot % 2 ? 1 : -1; this.goal = [lado * 11 + Math.sin(m.t * .7 + this.id) * 4, 0, clamp(holder.p[2] + sd * 14, -26, 26)];
        if (Math.abs(b.p[2] - h[2]) < 12) this.goal[0] = lado * 13;
      } else if (rank === 0) {
        if (holder) this.goal = add(holder.p, holder.v, clamp(len(add(holder.p, b.p, -1)) / 30, 0, .8) * s);
        else {
          let t = 0, y = q.p[1], v = q.v[1]; if (y > 2.4) t = (v + Math.sqrt(Math.max(0, v * v + 2 * BG * (y - 2)))) / BG;
          this.goal = [clamp(q.p[0] + q.v[0] * t * (.4 + .6 * s), -W + 2, W - 2), q.p[1] < 7 || t < 3 ? 0 : 0, clamp(q.p[2] + q.v[2] * t * (.4 + .6 * s), -L + 2, L - 2)];
        }
      } else { const own = hoop(1 - b.team), k = rank === 1 ? .6 : .8; this.goal = [q.p[0] * (1 - k) + own[0] * k, 0, q.p[2] * (1 - k) + own[2] * k * .85]; }
      this.rank = rank;
      if (holder && holder.team !== b.team) {
        const to = add(holder.p, b.p, -1), d = len(to), al = dot(norm(to), b.f);
        if (d < 5.5 && al > .8 && b.dashCd <= 0 && holder.safe <= 0 && r() < .12 + .5 * s) inp.shoot = true;
        if (!holder.ground && b.ground && d < 7 && al > .4 && r() < s * .7) hop();
      }
      // Sin turbo y con tiempo: pasa por una placa.
      if (b.boost < 20 && rank > 0) { let bp = null, pd = 14; for (const a of m.pads) if (a.t <= 0) { const d = len(add(a.p, b.p, -1)); if (d < pd) { pd = d; bp = a; } } if (bp) this.goal = bp.p; }
    }
    const { dist, a } = this.drive(b, this.goal, inp);
    if (this.rank && dist < 5) inp.throttle = .3;
    // Balón alto y cerca: salta a por él, también para taponar.
    if (!holder && b.ground && q.p[1] > 3 && q.p[1] < 8.5 && Math.hypot(q.p[0] - b.p[0], q.p[2] - b.p[2]) < 4.5 && tick && r() < .2 + .6 * s) hop();
    else if (!b.ground && b.jumps === 1 && b.v[1] < 3 && !holder && q.p[1] > b.p[1] + 2 && Math.hypot(q.p[0] - b.p[0], q.p[2] - b.p[2]) < 3.5 && r() < s * .2) hop();
    if (Math.abs(a) > 2.6 && dist > 6 && b.ground && len(b.v) < 4) inp.throttle = 1;
    return inp;
  }
}
