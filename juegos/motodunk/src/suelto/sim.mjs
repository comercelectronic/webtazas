/* Moto Dunk — reglas y física, sin nada de dibujo.
   x: ancho, y: alto, z: largo. El equipo 0 ataca el aro de +z; el 1, el de -z.
   El balón va suelto. Un golpe normal lo conduce; con la rueda levantada (caballito) lo lanza al aro.
   Los trucos en el aire cargan turbo si se cae bien. La moto mide unas 3 unidades. */
export const W = 59.3, L = 71.6, H = 36.4;              // medias anchura y longitud, y altura
export const RC = 18, RF = 5.2;                          // radio de las esquinas y de la curva suelo-pared
export const RIM_Y = 10.6, RIM_R = 4.5, RIM_Z = 55, RIM_T = .26;
export const BOARD = { z: 60.2, hw: 6.6, y0: 9.4, y1: 18.4, t: .3 };
export const THREE = 40, BALL_R = 1.6;                    // más allá de esta distancia al aro, vale 3
export const G = 13, VMAX = 46, VTHR = 28.2, SONIC = 44, BOOST = 19.83, JUMP = 5.84;
const DT_PRED = 1 / 30, BALL_MAX = 110, BALL_E = .6, HIT = { x: .62, y: .95, z: 1.5 }; // media caja de choque de la moto
export const FLIP_T = .8;

// ---------- Vectores ----------
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const flat = (a, n) => add(a, n, -dot(a, n));
export const rotate = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a), x = cross(k, v), d = dot(k, v) * (1 - c); return [v[0] * c + x[0] * s + k[0] * d, v[1] * c + x[1] * s + k[1] * d, v[2] * c + x[2] * s + k[2] * d]; };
export const side = (team) => (team === 0 ? 1 : -1);
export const hoop = (team) => [0, RIM_Y, side(team) * RIM_Z];
const curve = (t, v) => { for (let i = 1; i < t.length; i++) if (v <= t[i][0]) { const [a, x] = t[i - 1], [b, y] = t[i]; return x + (y - x) * (v - a) / (b - a); } return t[t.length - 1][1]; };
const TURN = [[0, .345], [10, .199], [20, .1175], [30, .0688], [35, .055], [50, .044]]; // curvatura según velocidad
const EXTRA = [[0, .65], [10, .65], [46, .55], [92, .3]];                                // empuje extra del golpe

/** Distancia a la pared, suelo o techo más cercano y su normal hacia dentro. */
export function arena(p) {
  const qx = Math.abs(p[0]) - (W - RC), qz = Math.abs(p[2]) - (L - RC); let a, nx = 0, nz = 0;
  if (qx > 0 && qz > 0) { const l = Math.hypot(qx, qz); a = RC - l; nx = -Math.sign(p[0]) * qx / l; nz = -Math.sign(p[2]) * qz / l; }
  else if (qx > qz) { a = RC - qx; nx = -Math.sign(p[0]); } else { a = RC - qz; nz = -Math.sign(p[2]); }
  const top = p[1] > H / 2, b = top ? H - p[1] : p[1], ny = top ? -1 : 1;
  if (a < RF && b < RF) { const u = RF - a, v = RF - b, l = Math.hypot(u, v) || 1e-6; return { d: RF - l, n: [nx * u / l, ny * v / l, nz * u / l] }; }
  return a < b ? { d: a, n: [nx, 0, nz] } : { d: b, n: [0, ny, 0] };
}
/** Rampas: [x, z, largo, medio ancho, alto, sentido]. Suben en curva y acaban en un labio que te lanza. */
export const RAMPS = [];
for (const k of [1, -1]) { RAMPS.push({ x: 0, z: k * 30, len: 11, hw: 6, h: 3.5, dir: k }); for (const q of [1, -1]) RAMPS.push({ x: q * 34, z: k * 7, len: 9, hw: 5, h: 3, dir: k }); }
const BACK = 3.2, EDGE = 1.6;
/** Altura del suelo en un punto, contando las rampas. */
export function floorY(x, z) {
  for (const a of RAMPS) {
    const t = (z - a.z) * a.dir + a.len / 2, w = a.hw + EDGE - Math.abs(x - a.x); if (t <= 0 || t >= a.len + BACK || w <= 0) continue;
    const up = t < a.len ? a.h * Math.pow(t / a.len, 1.75) : a.h * (1 - (t - a.len) / BACK); return Math.min(up, w * 2.4);
  }
  return 0;
}
/** Superficie por la que rueda una moto o rebota el balón. */
export function ground(p) {
  const a = arena(p); if (p[1] > 9 || p[1] > H / 2) return a;
  const y = floorY(p[0], p[2]); if (y <= 0 && Math.abs(p[0]) > 48) return a;
  const e = .12, gx = (floorY(p[0] + e, p[2]) - floorY(p[0] - e, p[2])) / (2 * e), gz = (floorY(p[0], p[2] + e) - floorY(p[0], p[2] - e)) / (2 * e); if (!y && !gx && !gz) return a;
  const l = Math.hypot(gx, 1, gz), d = (p[1] - y) / l; return d < a.d + .3 ? { d, n: [-gx / l, 1 / l, -gz / l], ramp: true } : a;
}

// Placas de turbo: seis de carga completa y catorce pequeñas.
const U = 1 / 50, wide = (x) => x * U;
export const PADS = [
  ...[[-2432, 0], [2432, 0], [-2176, 2944], [2176, 2944], [-2176, -2944], [2176, -2944]].map(([x, z]) => ({ p: [wide(x), 0, wide(z)], big: true })),
  ...[[1536, 1024], [-1536, 1024], [1536, -1024], [-1536, -1024], [512, 512], [-512, 512], [512, -512], [-512, -512], [1280, 2050], [-1280, 2050], [1280, -2050], [-1280, -2050], [0, 1700], [0, -1700]].map(([x, z]) => ({ p: [wide(x), 0, wide(z)], big: false })),
];
export const POINTS = { goal: 100, assist: 50, save: 50, epic: 75, shot: 20, clear: 20, center: 10, first: 10, demo: 25, aerial: 15, trick: 5 };

// ---------- Balón ----------
/** Avanza un balón suelto; devuelve el lado (0 o 1) del aro en el que entra, o -1. */
export function ballStep(q, dt, on) {
  q.v[1] -= G * dt; const dr = 1 - .0305 * dt; q.v[0] *= dr; q.v[1] *= dr; q.v[2] *= dr;
  const y0 = q.p[1]; q.p = add(q.p, q.v, dt); q.floor = false;
  const bounce = (n, d, e = BALL_E, mu = .3) => {
    q.p = add(q.p, n, -d); const vn = dot(q.v, n); if (vn >= 0) return;
    const t = flat(q.v, n), tl = len(t), dn = -vn * (1 + (vn < -.9 ? e : 0)); q.v = add(q.v, n, dn);
    if (tl > .01) q.v = add(q.v, t, -Math.min(vn < -1.5 ? .1 : dt * .12, mu * dn / tl)); // el roce frena un poco
    if (n[1] > .7) q.floor = true; if (on && vn < -1.6) on(vn < -1.6 ? 'bounce' : '', -vn, n);
  };
  for (const s of [1, -1]) {
    const cz = s * RIM_Z, dx = q.p[0], dz = q.p[2] - cz, r = Math.hypot(dx, dz);
    if (r > 14) continue;
    if (y0 >= RIM_Y && q.p[1] < RIM_Y && r < RIM_R - .5) return s === 1 ? 0 : 1; // entra por arriba: canasta
    if (r > .01 && Math.abs(q.p[1] - RIM_Y) < 3) { // borde del aro
      const e = sub(q.p, [dx / r * RIM_R, RIM_Y, cz + dz / r * RIM_R]), l = len(e), m = BALL_R + RIM_T;
      if (l < m && l > 0) { const vn = dot(q.v, mul(e, 1 / l)); bounce(mul(e, 1 / l), l - m, .5, .1); if (on && vn < -2) on('rim', -vn, null, s); }
    }
    const bz = q.p[2] - s * BOARD.z, c = [clamp(q.p[0], -BOARD.hw, BOARD.hw), clamp(q.p[1], BOARD.y0, BOARD.y1), s * BOARD.z + clamp(bz, -BOARD.t, BOARD.t)], e = sub(q.p, c), l = len(e);
    if (l < BALL_R && l > 1e-6) { const vn = dot(q.v, mul(e, 1 / l)); bounce(mul(e, 1 / l), l - BALL_R, .55, .1); if (on && vn < -2) on('board', -vn, null, s); }
  }
  const a = arena(q.p); if (a.d < BALL_R) bounce(a.n, a.d - BALL_R);
  if (q.p[1] < 7 && Math.abs(q.p[0]) < 42 && Math.abs(q.p[2]) < 40) { const k = ground([q.p[0], q.p[1], q.p[2]]); if (k.ramp && k.d < BALL_R) bounce(k.n, k.d - BALL_R, .5, .2); }
  const sp = len(q.v); if (sp > BALL_MAX) q.v = mul(q.v, BALL_MAX / sp);
  return -1;
}
/** Trayectoria prevista: posiciones cada 1/30 s y si acaba en canasta. */
export function predict(ball, secs = 4) {
  const q = { p: ball.p.slice(), v: ball.v.slice() }, pts = [], n = Math.round(secs / DT_PRED); let goal = -1, at = 0;
  for (let i = 0; i < n; i++) { pts.push({ p: q.p, v: q.v.slice(), t: i * DT_PRED }); goal = ballStep(q, DT_PRED); if (goal >= 0) { at = i * DT_PRED; break; } }
  return { pts, goal, at };
}
/** Velocidad necesaria para que el balón caiga en el aro manteniendo su velocidad horizontal. */
export function toHoop(p, team, speed) {
  const h = hoop(team), d = [h[0] - p[0], 0, h[2] - p[2]], dist = Math.hypot(d[0], d[2]) || 1, sp = clamp(speed, 11, 46), t = dist / sp;
  // Que entre cayendo: si no, se alarga el vuelo.
  let tt = t; const need = (x) => (RIM_Y - p[1]) / x + G * x / 2; while (need(tt) - G * tt > -8.5 && tt < 6) tt += .05;
  // Solución exacta contando el roce del aire.
  const k = .0305, e = (1 - Math.exp(-k * tt)) / k; return [d[0] / e, (RIM_Y - p[1] + G * tt / k) / e - G / k, d[2] / e];
}

export class Match {
  /** size: motos por equipo. humans: ids de motos que lleva una persona. */
  constructor({ size = 2, time = 180, rng = Math.random, count = 3, free = false } = {}) {
    Object.assign(this, { size, time, rng, free, score: [0, 0], events: [], over: false, golden: false, extra: 0, phase: 'count', phaseT: count, t: 0, touch: [], pred: null, predT: 0 });
    this.bikes = []; const n = free ? 1 : size * 2;
    for (let i = 0; i < n; i++) this.bikes.push({ id: i, team: i < size ? 0 : 1, slot: i % size, assist: .6, power: 1, stats: { pts: 0, goal: 0, assist: 0, save: 0, shot: 0, demo: 0, basket: 0, tricks: 0 } });
    this.pads = PADS.map((a) => ({ ...a, t: 0 })); this.reset();
  }
  emit(type, data) { this.events.push({ type, ...data }); }
  spawn(b, back) {
    const s = side(b.team), n = this.size; let x, z;
    if (back) { x = (this.rng() < .5 ? -1 : 1) * 44; z = -30 - this.rng() * 6; } else { x = n === 1 ? 0 : n === 2 ? (b.slot ? 16 : -16) : [0, -21, 21][b.slot]; z = n !== 2 && !b.slot ? -42 : -34; }
    Object.assign(b, { p: [x * s, 0, z * s], v: [0, 0, 0], f: norm([-x * s, 0, -z * s]), u: [0, 1, 0], w: [0, 0, 0], ground: true, whl: 0, trick: 0, tk: 0, crash: 0, chain: 0, jumps: 0, jt: 9, hold: 0, flip: 0, ax: [1, 0, 0], boost: 33, boosting: false, steer: 0, slide: false, sonic: false, dead: 0, touchT: -9, bump: 0, prev: {} });
  }
  reset() {
    this.bikes.forEach((b) => this.spawn(b)); this.touch = []; this.first = true; this.pred = null; this.dead = 0;
    this.ball = { p: [0, BALL_R + .02, 0], v: [0, 0, 0], dead: false, last: -1, lastT: 0 }; this.pads.forEach((a) => { a.t = 0; });
  }
  award(b, kind, n = 1) { if (!b || this.free) return; b.stats.pts += POINTS[kind] * n; this.emit('award', { id: b.id, team: b.team, kind, pts: POINTS[kind] * n }); }

  // ---------- Moto ----------
  stepBike(b, inp, dt) {
    if (b.dead > 0) { b.dead -= dt; if (b.dead <= 0) { this.spawn(b, true); this.emit('respawn', { id: b.id, team: b.team }); } return; }
    const jump = inp.jump && !b.prev.jump, th = clamp(inp.throttle || 0, -1, 1), st = clamp(inp.steer || 0, -1, 1); b.prev = { jump: !!inp.jump }; b.bump = Math.max(0, b.bump - dt);
    b.boosting = !!(inp.boost && b.boost > 0); if (b.boosting && !this.free) b.boost = Math.max(0, b.boost - 33.3 * dt); if (this.free) b.boost = 100;
    if (b.crash > 0) { b.crash -= dt; inp = {}; }
    b.steer += (st - b.steer) * Math.min(1, dt * 14); b.jt += dt;
    // Caballito: rueda delantera arriba; carga turbo despacio y convierte el golpe en tiro.
    const wh = b.ground && inp.trick && b.crash <= 0 && dot(b.v, b.f) > 2; b.whl += ((wh ? 1 : 0) - b.whl) * Math.min(1, dt * (wh ? 9 : 7)); if (wh && b.whl > .7 && !b.boosting) b.boost = Math.min(100, b.boost + 7 * dt);
    if (b.ground) this.roll(b, inp, b.crash > 0 ? 0 : th, b.crash > 0 ? 0 : st, b.crash <= 0 && jump, dt); else this.fly(b, inp, th, st, jump, dt);
    const sp = len(b.v), was = b.sonic; if (sp > VMAX) b.v = mul(b.v, VMAX / sp); b.sonic = sp >= (was ? SONIC - 2 : SONIC); if (b.sonic && !was) this.emit('sonic', { id: b.id, team: b.team });
  }
  roll(b, inp, th, st, jump, dt) {
    const s = ground(b.p), n = s.n; b.u = norm(add(b.u, sub(n, b.u), Math.min(1, dt * 20))); b.f = norm(flat(b.f, n)); b.w = [0, 0, 0];
    let r = cross(b.f, n), vf = dot(b.v, b.f), vs = dot(b.v, r); const slide = !!inp.drift && Math.abs(vf) > 3; b.slide = slide;
    const thr = b.boosting ? Math.max(th, 1) : th, av = Math.abs(vf);
    let a = 0; if (thr) { if (vf * thr < -.2) a = 70 * thr; else a = thr * (av < VTHR ? curve([[0, 32], [28, 3.2], [28.2, 0]], av) : 0); } else a = -Math.sign(vf) * Math.min(av / dt, 10.5);
    if (b.boosting) a += BOOST; if (av > VTHR && !b.boosting) a -= Math.sign(vf) * (thr ? 1.2 : 4); vf += a * dt; if (slide) vf *= 1 - .35 * dt;
    const yaw = b.steer * vf * curve(TURN, Math.abs(vf)) * (slide ? 1.75 : 1.12);
    b.f = norm(rotate(b.f, n, -yaw * dt)); r = cross(b.f, n); vs *= Math.exp(-(slide ? 1.5 : 13) * dt);
    // Al girar con agarre la velocidad acompaña al morro; derrapando conserva la inercia.
    b.v = slide ? add(add(b.v, r, 0), b.f, a * dt) : add(mul(b.f, vf), r, vs); if (slide) { const side_ = dot(b.v, r); b.v = add(b.v, r, -side_ * (1 - Math.exp(-1.9 * dt))); }
    b.v = add(b.v, flat([0, -G * .6, 0], n), dt); b.p = add(b.p, b.v, dt);
    const e = ground(b.p);
    // En el labio de una rampa la moto sale volando con la inclinación que llevaba.
    if (e.d > .35 || (dot(n, e.n) < .82 && dot(b.v, e.n) > 2)) { b.ground = false; b.jumps = 0; b.jt = 0; b.hold = 1; return; }
    b.p = add(b.p, e.n, -e.d); const vn = dot(b.v, e.n); b.v = add(b.v, e.n, -vn);
    if (jump) { b.v = add(b.v, e.n, JUMP); b.ground = false; b.jumps = 1; b.jt = 0; b.hold = 0; b.jn = e.n; this.emit('jump', { id: b.id, team: b.team }); }
    else if ((e.n[1] < .3 && len(b.v) < 7) || (e.n[1] < -.35 && !b.boosting && b.assist > 0)) { b.v = add(b.v, e.n, 2); b.ground = false; b.jumps = 0; b.jt = 0; b.hold = 1; }
  }
  fly(b, inp, th, st, jump, dt) {
    if (b.jumps === 1 && !b.hold) { if (inp.jump && b.jt < .2) b.v = add(b.v, b.jn || b.u, 29.2 * dt); else b.hold = 1; }
    b.v[1] -= G * dt; if (b.boosting) b.v = add(b.v, b.f, (BOOST + 1.33) * dt); else if (th) b.v = add(b.v, b.f, 1.33 * th * dt);
    const pit = inp.pitch === undefined ? -th : inp.pitch, yaw = inp.yaw === undefined ? st : inp.yaw, rol = inp.roll || 0, r = cross(b.f, b.u);
    if (jump && b.jumps < 2 && (b.jumps === 0 || b.jt < 1.25)) {
      const fw = inp.dodge ? inp.dodge[0] : -pit, sd = inp.dodge ? inp.dodge[1] : yaw, l = Math.hypot(fw, sd); b.jumps = 2;
      if (l > .4) { // voltereta: impulso hacia donde apuntas y giro completo
        const hf = norm(flat(b.f, [0, 1, 0])), hr = cross(hf, [0, 1, 0]), k = Math.abs(dot(b.v, hf)) / VMAX, d = norm(add(mul(hf, fw / l), hr, sd / l)), back = fw < 0 ? 1.07 * (1 + 1.5 * k) : 1;
        b.v = add(add(b.v, hf, 10 * fw / l * back), hr, 10 * sd / l * (1 + .9 * k)); b.flip = 1e-4; b.ax = norm(cross([0, 1, 0], d)); b.w = [0, 0, 0]; this.emit('flip', { id: b.id, team: b.team });
      } else { b.v = add(b.v, b.u, JUMP); this.emit('jump', { id: b.id, team: b.team, two: true }); }
    }
    // Truco de motocross: hay que aguantarlo y soltarlo antes de tocar el suelo.
    if (inp.trick && !b.flip && b.crash <= 0 && b.jt > .12) { if (!b.trick) { b.trick = 1 + (Math.abs(yaw) > .5 ? (yaw > 0 ? 1 : 2) : pit > .5 ? 3 : 0); b.tk = 0; this.emit('trickOn', { id: b.id, team: b.team, k: b.trick }); } b.tk += dt; if (b.tk > .55 && b.tk - dt <= .55) { b.chain += 1; this.emit('trick', { id: b.id, team: b.team, k: b.trick, n: b.chain }); } }
    else if (b.trick) { b.tk = Math.min(b.tk, .3) - dt * 1.6; if (b.tk <= 0) { b.trick = 0; b.tk = 0; } }
    if (b.flip > 0) {
      const t0 = b.flip, t1 = Math.min(1, t0 + dt / FLIP_T), e = (x) => x * (1.35 - .35 * x), a = (e(t1) - e(t0)) * Math.PI * 2; b.f = norm(rotate(b.f, b.ax, a)); b.u = norm(rotate(b.u, b.ax, a)); b.flip = t1 >= 1 ? 0 : t1; if (t1 >= 1) { b.chain += 1; this.emit('trick', { id: b.id, team: b.team, k: 0, n: b.chain }); }
      const s = t1 * FLIP_T; if (s < .15 && b.v[1] < 0) b.v[1] *= 1 - 6 * dt; else if (s > .15 && s < .21) b.v[1] *= Math.pow(.65, dt * 120 * .5);
    } else {
      const aim = b.assist > 0 && !rol && !(inp.free) ? this.aim(b, st, pit) : null;
      if (aim) { const e = add(cross(b.f, aim.f), cross(b.u, aim.u), .7), w = mul(e, aim.k); b.w = add(b.w, sub(w, b.w), Math.min(1, dt * 9)); }
      else {
        // Control aéreo completo: cabeceo, guiñada y alabeo con inercia.
        const p = dot(b.w, r), y = dot(b.w, b.u), o = dot(b.w, b.f), ip = -pit, iy = -yaw; // girar a la derecha es negativo sobre «arriba»
        b.w = add(add(add([0, 0, 0], r, p + (-ip * 12.46 - p * 2.8 * (1 - Math.abs(ip))) * dt), b.u, y + (iy * 9.11 - y * 1.89 * (1 - Math.abs(iy))) * dt), b.f, o + (rol * 38 - o * 4.47) * dt);
      }
      const wl = len(b.w); if (wl > 5.5) b.w = mul(b.w, 5.5 / wl); if (wl > 1e-4) { const k = mul(b.w, 1 / wl), a = Math.min(wl, 5.5) * dt; b.f = norm(rotate(b.f, k, a)); b.u = norm(flat(rotate(b.u, k, a), b.f)); }
    }
    b.p = add(b.p, b.v, dt);
    const e = ground(b.p);
    if (e.d <= .02 && dot(b.u, e.n) > .55 && dot(b.v, e.n) < 1) {
      b.p = add(b.p, e.n, -e.d); const vn = dot(b.v, e.n); if (vn < 0) b.v = add(b.v, e.n, -vn); if (b.jt > .06) { this.touchdown(b, -vn); b.ground = true; b.jumps = 0; b.flip = 0; b.f = norm(flat(b.f, e.n)); this.emit('land', { id: b.id, team: b.team, v: -vn }); }
    } else {
      // Golpe con el cuerpo: rebota y se endereza.
      const c = add(b.p, b.u, .95), k = ground(c); if (k.d < .95) {
        b.p = add(b.p, k.n, .95 - k.d); const vn = dot(b.v, k.n); if (vn < 0) b.v = add(b.v, k.n, -1.25 * vn); if (vn < -4) this.emit('land', { id: b.id, team: b.team, v: -vn * .8 });
        if (b.flip > .15) b.flip = 0; const q = Math.min(1, dt * 7); b.u = norm(add(b.u, k.n, q)); b.f = norm(flat(b.f, b.u)); if (dot(b.u, k.n) < -.9) b.u = norm(add(b.u, cross(b.f, b.u), .2));
      }
    }
  }
  /** Al caer: los trucos completos dan turbo; si te pilla a medias, te estrellas. */
  touchdown(b, v) {
    if (b.trick && b.tk > .12) { b.crash = 1; b.v = mul(b.v, .35); b.chain = 0; this.emit('crash', { id: b.id, team: b.team }); }
    else if (b.chain) { const g = [0, 18, 40, 70, 100][Math.min(4, b.chain)]; b.boost = Math.min(100, b.boost + g); b.stats.tricks += b.chain; this.award(b, 'trick', b.chain); this.emit('stick', { id: b.id, team: b.team, n: b.chain, g, v }); }
    b.trick = 0; b.tk = 0; b.chain = 0;
  }
  /** Ayuda en el aire: nivela la moto y, con turbo, apunta el morro al balón. */
  aim(b, st, pit) {
    let hd = flat(b.f, [0, 1, 0]); if (len(hd) < .2) hd = flat(b.v, [0, 1, 0]); hd = rotate(norm(hd), [0, 1, 0], -st * .75); let f = hd, k = 6; const g = ground(b.p), near = g.d < 6 && dot(b.v, g.n) < -2;
    if (b.target) { f = b.target; k = 8; }
    else if (b.boosting) {
      const q = this.ball, d = sub(q.p, add(b.p, b.u, .9)), l = len(d), t = clamp(l / 34, 0, 1.4), to = norm(add(add(d, sub(q.v, b.v), t * .55), [0, G * t * .3, 0])); f = norm(add(hd, [0, 1, 0], .55));
      if (!this.ball.dead && l < 45 && q.p[1] > b.p[1] + .5 && dot(norm(flat(d, [0, 1, 0])), hd) > .35) { f = to; k = 8; }
    } else if (pit > .3) f = norm(add(hd, [0, 1, 0], .9));
    const u = near ? g.n : [0, 1, 0]; return { f: near && !b.boosting ? norm(flat(f, u)) : f, u: norm(flat(u, f)), k };
  }

  // ---------- Golpe al balón ----------
  hit(b, dt) {
    const q = this.ball; if (q.dead || b.dead > 0 || this.t < (b.free || 0)) return;
    const r = cross(b.f, b.u), c = add(b.p, b.u, HIT.y), d = sub(q.p, c), lx = dot(d, r), ly = dot(d, b.u), lz = dot(d, b.f);
    const e = [lx - clamp(lx, -HIT.x, HIT.x), ly - clamp(ly, -HIT.y, HIT.y), lz - clamp(lz, -HIT.z, HIT.z)], l = Math.hypot(...e); if (l > BALL_R) return;
    const n = l > 1e-4 ? add(add(mul(r, e[0] / l), b.u, e[1] / l), b.f, e[2] / l) : [0, 1, 0]; q.p = add(q.p, n, BALL_R - l);
    const rel = sub(b.v, q.v), vn = dot(rel, n); if (vn <= 0) return;
    const before = q.v; q.v = add(q.v, n, vn * 1.0 * 180 / 210 * 1.12); b.v = add(b.v, n, -vn * 30 / 210);
    if (this.t - b.touchT < .16) { b.touchT = this.t; return; }
    const vr = add(rel, b.flip > 0 && b.flip < .7 ? norm(flat(b.v, [0, 1, 0])) : [0, 0, 0], 9), sp = Math.min(92, len(vr));
    let dir = [d[0], d[1] * (b.ground ? .54 : .35), d[2]]; dir = norm(dir); dir = norm(add(dir, b.f, -dot(dir, b.f) * .35));
    q.v = add(q.v, dir, sp * curve(EXTRA, sp) * b.power);
    const kind = this.guide(b, sp), big = len(sub(q.v, before)); q.last = b.team; q.lastT = 0; b.touchT = this.t;
    this.touched(b, big); this.emit('touch', { id: b.id, team: b.team, v: big, p: add(q.p, n, -BALL_R), n, kind });
  }
  /** Tiro: con la rueda levantada el golpe sale en parábola hacia el aro; en el aire y cerca, es un mate. */
  guide(b, sp) {
    const q = this.ball, h = hoop(b.team), to = [h[0] - q.p[0], 0, h[2] - q.p[2]], d = Math.hypot(to[0], to[2]), hv = Math.hypot(q.v[0], q.v[2]); if (d < .5) return 0;
    const c = (q.v[0] * to[0] + q.v[2] * to[2]) / ((hv || 1) * d), wheel = b.ground && b.whl > .45, dunk = !b.ground && q.p[1] > RIM_Y - 1.5 && d < 15, k = b.assist; let w = 0;
    if (dunk) w = c > -.2 ? .55 + k * .45 : 0;
    else if (wheel) w = clamp((c - .55) / .3, 0, 1) * (.35 + k * .65) * (d > 78 ? .5 : 1);
    else if (!b.ground) w = clamp((c - .75) / .2, 0, 1) * k * .75; else if (b.flip > 0) w = clamp((c - .8) / .15, 0, 1) * k * .6;
    if (wheel && w < .3) q.v[1] = Math.max(q.v[1], 13);
    if (w <= 0) return 0; const want = toHoop(q.p, b.team, dunk ? 15 : clamp(hv, 17, 34)); if (dunk && q.p[1] > RIM_Y + .4) want[1] = Math.min(want[1], 1.5);
    // Un tiro limpio sale con la parábola buena; cuanto peor encarado o más lejos, más se desvía.
    const shot = dunk || (wheel && w > .4), err = shot ? (1 - w) * .3 + (1 - k) * .14 + d * .0007 : (1 - k) * .1, jit = () => 1 + (this.rng() - .5) * err; if (shot) { w = 1; b.free = this.t + .4; }
    q.v = add(q.v, sub([want[0] * jit(), want[1] * jit(), want[2] * jit()], q.v), clamp(w, 0, 1)); return dunk ? 2 : shot ? 1 : 0;
  }
  touched(b, power) {
    const q = this.ball, was = this.pred, wasIn = was && was.goal === 1 - b.team, own = Math.hypot(q.p[0], q.p[2] + side(b.team) * RIM_Z);
    if (this.first) { this.first = false; this.award(b, 'first'); }
    const now = (this.pred = predict(q, 3.6)); this.predT = 0;
    const lt = this.touch[0]; this.touch.unshift({ id: b.id, team: b.team, t: this.t, p: q.p, air: !b.ground && b.p[1] > 2.5, h: q.p[1], sp: len(q.v) }); if (this.touch.length > 6) this.touch.pop();
    if (wasIn && now.goal !== 1 - b.team) { const left = was.at - this.sincePred; this.award(b, left < .65 ? 'epic' : 'save'); b.stats.save++; this.emit('save', { id: b.id, team: b.team, epic: left < .65 }); }
    else if (now.goal === b.team && !(lt && lt.id === b.id && this.t - lt.t < 1.2 && this.shotBy === b.id)) { b.stats.shot++; this.award(b, 'shot'); this.shotBy = b.id; }
    else if (own < 34 && power > 14 && q.v[2] * side(b.team) > 14 && this.t - (b.clearT || -9) > 6) { b.clearT = this.t; this.award(b, 'clear'); }
    else if (now.goal < 0 && this.t - (b.cenT || -9) > 8 && now.pts.length > 30) { const e = now.pts[Math.min(45, now.pts.length - 1)].p, h = hoop(b.team); if (Math.abs(q.p[0]) > 26 && Math.hypot(e[0], e[2] - h[2]) < 22) { b.cenT = this.t; this.award(b, 'center'); } }
    if (!b.ground && b.p[1] > 7 && this.t - (b.airT || -9) > 5) { b.airT = this.t; this.award(b, 'aerial'); }
    this.sincePred = 0;
  }

  // ---------- Choques entre motos ----------
  contacts() {
    const n = this.bikes.length;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const a = this.bikes[i], b = this.bikes[j]; if (a.dead > 0 || b.dead > 0) continue; const d = sub(add(b.p, b.u, .9), add(a.p, a.u, .9)), l = len(d); if (l > 2.7 || l < 1e-6) continue; const nn = mul(d, 1 / l), rv = dot(sub(b.v, a.v), nn);
      if (a.team !== b.team) for (const [x, y, s] of [[a, b, 1], [b, a, -1]]) if (x.sonic && dot(x.f, nn) * s > .55 && dot(x.v, nn) * s - dot(y.v, nn) * s > 18) {
        y.dead = 3; x.stats.demo++; this.award(x, 'demo'); this.emit('demo', { id: x.id, team: x.team, to: y.id, p: add(y.p, y.u, 1), v: y.v.slice() }); break;
      }
      if (a.dead > 0 || b.dead > 0) continue; const k = (2.7 - l) / 2;
      for (const [x, s] of [[a, -1], [b, 1]]) { x.p = add(x.p, nn, s * k); if (rv < 0) x.v = add(x.v, nn, -s * rv * .62); if (x.ground) { const e = ground(x.p); x.p = add(x.p, e.n, -e.d); } }
      if (rv < -14) { for (const x of [a, b]) if (x.ground && x.bump <= 0) { x.v = add(x.v, [0, 1, 0], 3.5); x.ground = false; x.jumps = 0; x.jt = 0; x.hold = 1; x.bump = .5; } this.emit('hit', { id: a.id, p: add(a.p, d, .5), v: -rv }); }
    }
  }

  // ---------- Partido ----------
  basket(team) {
    const q = this.ball, by = this.touch.find((t) => t.team === team), last = this.touch[0], b = by ? this.bikes[by.id] : null; q.dead = true;
    const own = !by || (last && last.team !== team && this.t - by.t > 3), from = by && !own ? by : last, h = hoop(team), dist = from ? Math.hypot(from.p[0], from.p[2] - h[2]) : 0;
    const dunk = !own && by.air && by.h > RIM_Y - 1.6 && dist < 15, three = !own && !dunk && dist > THREE, pts = three ? 3 : 2; let as = null;
    this.score[team] += pts;
    if (!own) { b.stats.goal++; b.stats.basket += pts; this.award(b, 'goal'); const p = this.touch.find((t) => t.team === team && t.id !== by.id); if (p && by.t - p.t < 5) { as = this.bikes[p.id]; as.stats.assist++; this.award(as, 'assist'); } }
    const at = q.p.slice(); for (const k of this.bikes) if (k.dead <= 0) { const d = sub(add(k.p, [0, 1, 0]), [at[0], 0, at[2]]), l = len(d); if (l < 34) { k.v = add(k.v, norm(add(d, [0, 5, 0])), (1 - l / 34) * 30); if (k.ground) { k.ground = false; k.jumps = 0; k.jt = 0; k.hold = 1; } } }
    this.phase = 'goal'; this.phaseT = 2.6; this.emit('basket', { team, pts, kind: own ? 'own' : dunk ? 'dunk' : three ? 'three' : 'two', id: own ? -1 : by.id, as: as ? as.id : -1, speed: len(q.v), dist, p: at });
  }
  step(dt, inputs) {
    this.t += dt; const q = this.ball;
    if (this.phase === 'count') { this.phaseT -= dt; if (this.phaseT <= 0) { this.phase = 'play'; this.emit('go', {}); } return; }
    if (this.phase === 'goal') { this.phaseT -= dt; if (this.phaseT <= 0) { if (this.golden || this.time <= 0) { if (this.score[0] !== this.score[1]) { this.finish(); return; } } this.reset(); this.phase = 'count'; this.phaseT = this.free ? .01 : 3; this.emit('kickoff', {}); return; } }
    else if (this.phase === 'play' && !this.free) {
      if (this.golden) this.extra += dt; else this.time = Math.max(0, this.time - dt);
      // Con el reloj a cero se sigue hasta que el balón toca el suelo.
      if (this.time <= 0 && !this.golden && q.floor) { if (this.score[0] === this.score[1]) { this.golden = true; this.reset(); this.phase = 'count'; this.phaseT = 3; this.emit('golden', {}); return; } this.finish(); }
    }
    if (this.phase === 'end') inputs = [];
    this.bikes.forEach((b, i) => this.stepBike(b, inputs[i] || {}, dt)); this.contacts();
    for (const a of this.pads) {
      if (a.t > 0) { a.t -= dt; continue; }
      for (const b of this.bikes) if (b.dead <= 0 && b.boost < 100 && b.p[1] < 2.6 && Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]) < (a.big ? 4.2 : 3)) { b.boost = Math.min(100, b.boost + (a.big ? 100 : 12)); a.t = a.big ? 10 : 4; this.emit('pad', { id: b.id, big: a.big, p: a.p }); break; }
    }
    if (q.dead) return; q.lastT += dt; this.sincePred = (this.sincePred || 0) + dt;
    for (const b of this.bikes) this.hit(b, dt);
    const g = ballStep(q, dt, (type, v, n, s) => this.emit(type, { v, n, s, p: q.p }));
    if (g >= 0) { if (this.phase === 'play') this.basket(g); else q.v = [0, 14, 0]; }
    if (this.sincePred > .12) { this.pred = predict(q, 3.6); this.sincePred = 0; }
  }
  finish() { if (this.over) return; this.over = true; this.phase = 'end'; this.emit('end', {}); }
}
