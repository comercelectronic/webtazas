/* Palazoo — reglas y física del pádel de animales, sin nada de dibujo.
   x: ancho, y: alto, z: largo. El equipo 0 juega en z > 0 (cerca de la cámara) y el 1 en z < 0. */
export const W = 6.6, L = 13, HG = 3.5, NET = .95, SERV = 8.6, RB = .19, G = 11;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const side = (team) => (team ? -1 : 1);
const hyp = Math.hypot;

/** Personajes. Atributos de 1 a 5: velocidad, fuerza, alcance, control y salto. */
export const CAST = [
  { id: 'gorila', st: [2, 5, 3, 2, 2] }, { id: 'rana', st: [4, 3, 3, 3, 5] }, { id: 'zorro', st: [5, 4, 3, 4, 3] }, { id: 'elefante', st: [1, 5, 5, 3, 1] },
  { id: 'pulpo', st: [2, 2, 5, 4, 2] }, { id: 'pinguino', st: [4, 2, 2, 4, 2] }, { id: 'camaleon', st: [3, 3, 3, 5, 4] }, { id: 'panda', st: [3, 4, 2, 3, 2] },
];
export const kindOf = (id) => CAST.find((c) => c.id === id) || CAST[0];
export const NEXT = { gorila: 1, rana: 1, camaleon: 1, panda: 1 }; // poderes que se aplican al siguiente golpe
export const POWER_T = { zorro: 7, elefante: 4, pulpo: 6.8, pinguino: 3.7 };

// ---------- Bola ----------
/** Avanza la bola. Devuelve lo que ha tocado: '', floor, wall, net, cord u out. */
export function ballStep(q, dt) {
  const z0 = q.p[2]; let ev = ''; q.v[1] -= G * dt; q.p = [q.p[0] + q.v[0] * dt, q.p[1] + q.v[1] * dt, q.p[2] + q.v[2] * dt]; const p = q.p, v = q.v;
  if (!q.out) {
    if (z0 * p[2] < 0 || (z0 !== 0 && p[2] === 0)) { // red
      if (p[1] < NET + RB * .2) { p[2] = Math.sign(z0) * .06; v[2] *= -.16; v[0] *= .4; v[1] = Math.min(v[1], 0) * .5; ev = 'net'; }
      else if (p[1] < NET + RB * .9) { v[2] *= .72; v[1] = Math.max(v[1], 1.6); ev = 'cord'; }
    }
    for (const [i, lim] of [[0, W], [2, L]]) if (Math.abs(p[i]) > lim - RB && p[i] * v[i] > 0) {
      if (p[1] < HG) { p[i] = Math.sign(p[i]) * (lim - RB); v[i] *= -.76; v[2 - i] *= .93; v[1] *= .96; ev = 'wall'; } else if (Math.abs(p[i]) > lim + RB) { q.out = true; ev = 'out'; }
    }
  }
  const fl = q.out ? -1.2 : 0;
  if (p[1] < fl + RB && v[1] < 0) { p[1] = fl + RB; const s = q.spin || [.74, .84]; v[1] = -v[1] * (q.n ? .7 : s[0]); const f = q.n ? .8 : s[1]; v[0] *= f; v[2] *= f; q.n = (q.n || 0) + 1; ev = 'floor'; }
  return ev;
}
const STEP = 1 / 120;
/** Recorrido exacto que hará la bola: un punto cada 1/60 s hasta el segundo bote. */
export function predict(ball, n0 = 0) {
  const q = { p: ball.p.slice(), v: ball.v.slice(), spin: ball.spin, out: ball.out, n: ball.n || 0 }, pts = []; let n = n0, land = null;
  for (let i = 0; i < 480; i++) {
    if (i % 2 === 0) pts.push({ p: q.p, v: q.v.slice(), t: i * STEP, n }); const e = ballStep(q, STEP);
    if (e === 'floor') { n++; if (!land) land = { p: q.p.slice(), t: i * STEP }; if (n - n0 >= 2 || q.out || n >= 2) break; } if (e === 'out') break;
  }
  return { pts, land };
}
/** Velocidad para ir de p a (x, z) en T segundos pasando por encima de la red; alarga T si hace falta. */
export function solve(p, x, z, T, clear = .3) {
  for (;; T += .025) {
    const v = [(x - p[0]) / T, (RB - p[1]) / T + G * T / 2, (z - p[2]) / T]; if (p[2] * z >= 0 || T > 2.6) return { v, T };
    const t = -p[2] / v[2], y = p[1] + v[1] * t - G * t * t / 2; if (y > NET + RB + clear) return { v, T };
  }
}

const NAMES = [0, 15, 30, 40];
export class Match {
  /** cast: lista de personajes, primero los del equipo 0. mod: lo que mejora la pala de quien juega (control, reach o power). */
  constructor({ cast, games = 2, rng = Math.random, mod = '' } = {}) {
    Object.assign(this, { rng, need: games, pts: [0, 0], games: [0, 0], events: [], over: false, t: 0, server: 0, rally: 0, longest: 0, played: 0, fx: [], phase: 'intro', phaseT: 0 });
    const per = cast.length / 2; this.size = per;
    this.men = cast.map((k, i) => { const c = kindOf(k), [sp, po, re, co, ju] = c.st; return { id: i, team: i < per ? 0 : 1, slot: i % per, kind: c.id, speed: 4.3 + sp * .38 + (per === 1 ? 1.3 : 0), power: po, reach: 1.02 + re * .12, control: co, jump: 2.35 + ju * .16, energy: 25, assist: 0, help: 0, stats: { hit: 0, win: 0, smash: 0, fail: 0, pow: 0, best: 0 } }; });
    if (mod) this.men[0][mod] += mod === 'reach' ? .12 : 1; this.ball = { p: [0, 1, 0], v: [0, 0, 0], held: 0 }; this.order = per === 1 ? [0, 1] : [0, 2, 1, 3]; this.sv = 0; this.setup();
  }
  emit(type, d) { this.events.push({ type, ...d }); }
  get serverId() { return this.order[this.sv % this.order.length]; }
  label(t) { const [a, b] = this.pts; return a >= 3 && b >= 3 ? '40' : String(NAMES[Math.min(3, this.pts[t])]); }
  get golden() { return this.pts[0] === 3 && this.pts[1] === 3; }
  /** Coloca a todos para el saque. */
  setup() {
    const s = this.men[this.serverId], n = this.pts[0] + this.pts[1], right = n % 2 === 0 ? 1 : -1; this.boxX = -right * side(s.team); this.receiver = null;
    // Se saca desde la derecha en los puntos pares; la derecha de cada equipo está a un lado distinto.
    const sx = right * side(s.team);
    for (const b of this.men) {
      const sd = side(b.team); let x, z; const mates = this.men.filter((k) => k.team === b.team);
      if (b.team === s.team) { if (b === s) { x = sx * 3; z = 10; } else { x = -sx * 2.6; z = 3.4; } }
      else { const rec = mates.length === 1 ? mates[0] : mates[(n + (b.team ? 1 : 0)) % 2]; if (b === rec) { x = -sx * 3.5; z = 10.6; this.receiver = b.id; } else { x = sx * 3; z = 7; } }
      Object.assign(b, { x, z: z * sd, y: 0, vx: 0, vz: 0, vy: 0, home: Math.sign(x) || 1, want: '', wantT: 0, charge: 0, hitT: 9, swing: null, stun: 0, slow: 0, dive: 0, diveD: [0, 0], rest: 0, sup: false, fast: 0, prev: {}, mood: 0 });
    }
    this.star = null; this.starT = 2.5 + this.rng() * 5; this.fx = []; this.phase = 'serve'; this.phaseT = 0; this.rally = 0; this.last = -1; this.lastId = -1; this.bounces = 0; this.path = null; this.serve = true; this.volleyed = false;
    this.ball = { p: [s.x + .5 * side(s.team), .95, s.z - .3 * side(s.team)], v: [0, 0, 0], held: 1, big: 0, hid: 0, n: 0, spin: null, out: false, team: -1, pow: '' };
  }

  // ---------- Golpes ----------
  /** ¿Puede este equipo golpear ahora? */
  can(team) { return this.phase === 'play' && this.last !== team && !this.ball.out && this.ball.p[2] * side(team) > -.15 && this.bounces < 2 && !(this.serve && this.bounces === 0); }
  give(b, n) { const e = b.energy; b.energy = Math.min(100, e + n); if (e < 100 && b.energy >= 100) this.emit('ready', { id: b.id }); }
  shoot(b, o) {
    const q = this.ball, s = side(b.team), r = this.rng, stretch = clamp(o.d / b.reach, 0, 1.4), ch = clamp(b.charge / .55, 0, 1), still = hyp(b.vx, b.vz) < 5; let kind = b.want || 'hit', mx = clamp(b.ax || 0, -1, 1), mz = (b.az || 0) * -s; // mz > 0: hacia la red
    const high = q.p[1] > 1.95 && kind === 'hit' && !o.dive, net = Math.abs(b.z) < 5, heavy = q.big && q.team !== b.team, sup = b.sup, lunge = o.dive || heavy;
    const perfect = !lunge && ch > .55 && stretch < .72 && still && !b.slow; let x, z, T, clear = .28, spin = [.74, .84]; const pw = b.power * .02 + ch * .2 + (perfect ? .07 : 0);
    // Sin apuntar, la bola va al hueco: al lado contrario de donde está el rival más cercano a ese tiro.
    if (Math.abs(mx) < .2 && !b.bot) { const foes = this.men.filter((k) => k.team !== b.team), cx = foes.reduce((a, k) => a + k.x, 0) / foes.length; mx = clamp(-cx / W, -.45, .45); }
    if (kind === 'lob' && mz > .45) { kind = 'drop'; x = mx * W * .75; z = -s * 2.3; T = .92; clear = .16; spin = [.6, .35]; }
    else if (kind === 'lob') { x = mx * W * .72; z = -s * (10.6 + ch * .7); T = 1.85 + ch * .15; clear = 1.4; spin = [.7, .7]; }
    else if (high) { kind = 'smash'; x = mx * W * .85; z = -s * (net ? 6.2 + ch * 1.4 : 8.3); T = (net ? .5 : .68) - pw * .55; clear = .07; spin = [.86, .95]; if (perfect && Math.abs(b.z) < 3.9 && stretch < .5 && b.power > 2) { spin = [1.32, .72]; z = -s * 5; kind = 'kick'; } }
    else { kind = net && this.bounces === 0 ? 'volley' : 'drive'; x = mx * W * .85; z = -s * (kind === 'volley' ? 8 + ch * 1.6 : 9.2 + ch * 1.6); T = (kind === 'volley' ? .7 : .96) - pw * 1.15; clear = .16; }
    if (lunge) { kind = heavy && !o.dive ? 'heavy' : 'dive'; T = 1.45; z = -s * 7.6; x *= .6; clear = .7; spin = [.74, .8]; }
    if (b.fast > 0 && /drive|volley|smash/.test(kind)) { T *= .78; spin = [.35, .8]; } if (this.serve && this.rally === 0) { kind = 'serve'; }
    let pow = '';
    if (sup) { pow = b.kind; b.sup = false; if (pow === 'gorila') { T = Math.min(T, .62); z = -s * 7.4; spin = [.7, .9]; kind = 'super'; } if (pow === 'rana') { T = Math.min(T, .8); kind = 'super'; } if (pow === 'panda') { T = Math.max(.9, T); spin = [.62, .75]; kind = 'super'; } if (pow === 'camaleon') kind = 'super'; }
    // Puntería: cuanto peor colocado, más se abre. A quien juega se le perdona más que a los rivales.
    const err = ((6 - b.control) * .07 + stretch * .3 + (b.slow ? .3 : 0) - ch * .12) * (b.bot ? .55 + (b.err || 0) : .45); x += (r() - .5) * 2 * err; z += (r() - .5) * 2.4 * err;
    x = clamp(x, -W + .5, W - .5); z = -s * clamp(Math.abs(z), 1.4, L - .8);
    // Fallos de los rivales: más cuanto más forzados llegan y más rápida viene la bola.
    if (b.bot && kind !== 'serve' && r() < b.wild * (.3 + stretch * 1.5 + hyp(...q.v) / 22 + (still ? 0 : .4))) { if (r() < .5) { z -= s * 3; } else { clear = -.5; T *= .72; } }
    const { v } = solve(q.p, x, z, Math.max(.36, T), clear); this.launch(b, v, spin, kind, pow, perfect);
  }
  launch(b, v, spin, kind, pow, perfect) {
    const q = this.ball, sp = hyp(...v); Object.assign(q, { v, spin, held: 0, n: 0, big: pow === 'panda' ? 1 : 0, hid: pow === 'camaleon' ? 1 : 0, pow, team: b.team, out: false });
    this.last = b.team; this.lastId = b.id; this.bounces = 0; this.rally++; if (this.rally > 1) this.serve = false; this.hitAt = this.t; this.path = predict(q); this.pathT = 0; b.stats.hit++; b.stats.best = Math.max(b.stats.best, sp); if (kind === 'smash' || kind === 'kick') b.stats.smash++;
    const h = q.p; b.swing = { kind, side: h[0] >= b.x ? 1 : -1, y: h[1], p: h.slice() }; b.hitT = 0; b.want = ''; b.charge = 0; b.rest = kind === 'dive' ? .55 : kind === 'smash' || kind === 'kick' ? .26 : .14; this.give(b, perfect ? 17 : kind === 'serve' ? 4 : 10);
    this.emit('hit', { id: b.id, team: b.team, kind, pow, perfect, v: sp, p: h.slice() });
  }

  // ---------- Poderes ----------
  power(b) {
    if (b.energy < 100 || b.sup || this.phase !== 'play') return false; b.energy = 0; b.stats.pow++; const foes = this.men.filter((k) => k.team !== b.team), t = POWER_T[b.kind]; this.emit('power', { id: b.id, team: b.team, kind: b.kind });
    if (NEXT[b.kind]) b.sup = true;
    else if (b.kind === 'zorro') b.fast = t;
    else if (b.kind === 'pulpo') for (const k of [...foes, null]) this.fx.push({ type: 'ink', team: 1 - b.team, t, x: k ? clamp(k.x + (this.rng() - .5) * 2, -W + 1.4, W - 1.4) : (this.rng() - .5) * 7, z: k ? clamp(k.z, -L + 1.6, L - 1.6) : -side(b.team) * 7, r: 1.9 });
    else this.fx.push({ type: b.kind === 'elefante' ? 'wind' : 'ice', team: 1 - b.team, t, x: 0, z: 0, r: 0 });
    return true;
  }

  // ---------- Movimiento ----------
  move(b, inp, dt) {
    b.hitT += dt; b.rest = Math.max(0, b.rest - dt); b.fast = Math.max(0, b.fast - dt); b.stun = Math.max(0, b.stun - dt); const s = side(b.team); let mx = inp.mx || 0, mz = inp.mz || 0; const l = hyp(mx, mz); if (l > 1) { mx /= l; mz /= l; } b.ax = inp.ax === undefined ? mx : inp.ax; b.az = inp.az === undefined ? mz : inp.az;
    b.slow = this.fx.some((f) => f.type === 'ink' && f.team === b.team && hyp(b.x - f.x, b.z - f.z) < f.r) ? 1 : 0; const ice = this.fx.some((f) => f.type === 'ice' && f.team === b.team), wind = this.fx.find((f) => f.type === 'wind' && f.team === b.team);
    const free = this.phase === 'play' || this.phase === 'point';
    if (inp.power && !b.prev.power) this.power(b); b.prev.power = !!inp.power;
    // Botones: se puede mantener para cargar; al soltar queda un momento en espera.
    for (const k of ['hit', 'lob']) { if (inp[k] && !b.prev[k] && b.stun <= 0) { b.want = k; b.wantT = 0; b.charge = 0; } if (!inp[k] && b.prev[k] && b.want === k) b.wantT = 1e-3; b.prev[k] = !!inp[k]; }
    if (b.want) { b.charge += dt; if (!b.prev[b.want] && (b.wantT += dt) > .5) { b.want = ''; b.charge = 0; } }
    if (this.phase === 'serve') { if (b.id === this.serverId) { b.x = clamp(b.x + mx * 3 * dt, Math.sign(b.x) > 0 ? .7 : -W + .8, Math.sign(b.x) > 0 ? W - .8 : -.7); } return; }
    let sp = b.speed * (b.fast > 0 ? 1.75 : 1) * (b.slow ? .42 : 1) * (b.want && b.charge > .1 ? .8 : 1) * (b.rest > 0 ? .35 : 1) * (this.phase === 'point' ? .35 : 1); if (b.stun > 0 || !free) sp = 0;
    let tx = mx * sp, tz = mz * sp;
    if (b.dive > 0) { b.dive -= dt; tx = b.diveD[0]; tz = b.diveD[1]; b.vx = tx; b.vz = tz; } else { const a = (ice ? 5 : b.y > 0 ? 14 : 52) * dt, dx = tx - b.vx, dz = tz - b.vz, d = hyp(dx, dz); if (d <= a) { b.vx = tx; b.vz = tz; } else { b.vx += dx / d * a; b.vz += dz / d * a; } }
    if (wind) b.vz += s * 30 * dt * (b.kind === 'elefante' ? .4 : 1);
    b.x += b.vx * dt; b.z += b.vz * dt; if (b.y > 0 || b.vy > 0) { b.vy -= 17 * dt; b.y = Math.max(0, b.y + b.vy * dt); if (b.y === 0) { b.vy = 0; this.emit('land', { id: b.id }); } }
    b.x = clamp(b.x, -W + .45, W - .45); const z = clamp(b.z * s, .55, L - .45); if (z !== b.z * s && ice) b.vz *= -.4; b.z = z * s;
    const v = hyp(b.vx, b.vz); b.run = v; if (free && this.phase === 'play') this.reachBall(b, dt);
  }
  /** Busca el momento bueno para golpear, y salta o se tira si hace falta. */
  reachBall(b) {
    if (!b.want || b.stun > 0 || b.rest > .2 || !this.can(b.team)) return; const q = this.ball, s = side(b.team), pts = this.path && this.path.pts; if (!pts) return;
    const now = this.t - this.hitAt, i0 = Math.max(0, Math.round((now - this.pathT) * 60)); const cz = b.z - s * .35;
    if (b.sup && b.kind === 'rana') { const d = hyp(q.p[0] - b.x, q.p[2] - b.z); if (d < 6.6 && (this.bounces > 0 || d < 4)) { this.emit('tongue', { id: b.id, p: q.p.slice() }); this.shoot(b, { d: 0 }); } return; }
    const dist = (p, y = b.y) => { const h = p[1] - y, up = h > 1.75 ? h - 1.75 : h < .35 ? (.35 - h) * .5 : 0; return hyp(p[0] - b.x, p[2] - cz, up * 1.2); };
    // Salto: si la bola va a pasar alta y cerca.
    if (b.want === 'hit' && b.y === 0 && b.vy === 0 && b.dive <= 0) for (let i = i0 + 5; i < Math.min(pts.length, i0 + 17); i++) {
      const p = pts[i].p; if (p[1] < 2.05 || p[1] > b.jump + 1.05 || p[2] * s < 0) continue; if (hyp(p[0] - b.x - b.vx * .15, p[2] - cz - b.vz * .15) > b.reach * .8) continue;
      const t = (i - i0) / 60, h = clamp(p[1] - 1.75, .15, 2); if (pts[i].v[1] > 1.5 && p[1] < 2.6) continue; b.vy = Math.min(8.2, h / t + 8.5 * t); this.emit('jump', { id: b.id }); break;
    }
    const d = dist(q.p), nx = pts[i0 + 1], dn = nx ? dist(nx.p, Math.max(0, b.y + b.vy / 60)) : 9;
    if (d < b.reach && (dn >= d - .004 || d < .42)) { // el mejor instante es el de mayor cercanía
      if (q.p[1] > 1.95 && b.y === 0 && b.want === 'hit' && b.vy <= 0 && q.v[1] > 0) return; this.shoot(b, { d, dive: b.dive > 0 }); return;
    }
    // Plancha: la bola se escapa por poco.
    if (b.dive <= 0 && b.y === 0) { let m = 99, bi = 0; for (let i = i0; i < Math.min(pts.length, i0 + 26); i++) { if (pts[i].p[2] * s < 0 || pts[i].n > 1) break; const e = dist(pts[i].p); if (e < m) { m = e; bi = i; } } const t = (bi - i0) / 60;
      if (m < 90 && t > .05 && t < .3 && bi < i0 + 25) { const p = pts[bi].p, dx = p[0] - b.x, dz = p[2] - cz, l = hyp(dx, dz), reachable = b.reach * .85 + b.run * t; if (l > reachable && l < b.reach + 2.5 && p[1] < 1.9) { const k = Math.min(13, l / Math.max(.12, t)); b.dive = Math.max(t, .16) + .04; b.diveD = [dx / l * k, dz / l * k]; this.emit('dive', { id: b.id }); } }
    }
  }

  // ---------- Árbitro ----------
  point(team, why) {
    if (this.phase !== 'play') return; const b = this.men[this.lastId]; this.longest = Math.max(this.longest, this.rally); this.played++; if (b) { if (b.team === team) b.stats.win++; else b.stats.fail++; }
    this.men.forEach((k) => { k.mood = k.team === team ? 1 : -1; k.sup = false; this.give(k, k.team === team ? 6 : 16); }); this.pts[team]++; let game = false; const g = this.pts[team] >= 4;
    if (g) { game = true; this.games[team]++; this.pts = [0, 0]; } this.phase = 'point'; this.phaseT = game ? 2.8 : 2.1; this.won = team; const end = this.games[team] >= this.need;
    this.emit('point', { team, why, id: b ? b.id : -1, by: b ? b.team : -1, rally: this.rally, game, end, p: this.ball.p.slice() }); if (end) { this.over = true; this.phaseT = 3; } this.newGame = game;
  }
  touch(ev) {
    const q = this.ball, lt = this.last, sd = q.p[2] > 0 ? 0 : 1; // campo en el que está la bola
    if (ev === 'net' || ev === 'cord') { this.path = predict(q, this.bounces); this.pathT = this.t - this.hitAt; this.emit(ev, { p: q.p.slice() }); return; }
    if (ev === 'out') { this.emit('over', { p: q.p.slice() }); if (this.bounces) this.point(lt, 'over'); else this.point(1 - lt, 'out'); return; }
    if (ev === 'wall') { this.emit('wall', { p: q.p.slice(), v: hyp(...q.v) }); if (sd !== lt && this.bounces === 0) this.point(1 - lt, 'glass'); return; }
    this.bounces++; this.emit('bounce', { p: q.p.slice(), v: Math.abs(q.v[1]), n: this.bounces, side: sd });
    if (q.pow === 'gorila' && this.bounces === 1) { q.pow = ''; this.emit('quake', { p: q.p.slice() }); for (const k of this.men) if (k.team !== lt && k.y < .3 && hyp(k.x - q.p[0], k.z - q.p[2]) < 4.3) { k.stun = .55; k.want = ''; } }
    if (this.phase !== 'play') return;
    if (this.bounces === 1) { if (sd === lt) this.point(1 - lt, 'net'); } else this.point(lt, sd === lt ? 'back' : 'double');
  }
  step(dt, inputs) {
    this.t += dt; this.phaseT += this.phase === 'serve' ? dt : -dt; const q = this.ball; for (const f of this.fx) f.t -= dt; if (this.fx.length) this.fx = this.fx.filter((f) => f.t > 0);
    this.men.forEach((b, i) => this.move(b, inputs[i] || {}, dt));
    if (this.phase === 'serve') {
      const b = this.men[this.serverId], s = side(b.team); q.p = [b.x + .42 * s, .95, b.z - .35 * s];
      if ((this.phaseT > .5 && b.want) || this.phaseT > (b.bot ? 2 : 9)) {
        // Saque cruzado: apunta dentro del cuadro y puede cargarse.
        const ax = clamp(b.ax || 0, -1, 1), ch = clamp(b.charge / .5, 0, 1); if (b.prev[b.want] && b.charge < .5) return; const X = Math.sign(this.boxX) * clamp(3 + ax * Math.sign(this.boxX) * 2.1, .8, 5.2); b.want = 'hit'; this.phase = 'play'; this.phaseT = 0;
        const { v } = solve(q.p, X, -s * (5.6 + ch * 1.5), 1.08 - ch * .2 - b.power * .015, .18); this.launch(b, v, [.72, .86], 'serve', '', false); this.serve = true;
      }
      return;
    }
    if (this.phase === 'play') { // Estrella: aparece sobre la red y llena media barra a quien haga pasar la bola por ella
      const e = this.star; if (e) { e.t -= dt; if (this.last >= 0 && hyp(q.p[0] - e.x, q.p[1] - e.y, q.p[2] - e.z) < .82 + (q.big ? .3 : 0)) { this.star = null; this.starT = 7 + this.rng() * 6; this.give(this.men[this.lastId], 50); this.emit('star', { id: this.lastId, team: this.last, p: [e.x, e.y, e.z] }); } else if (e.t <= 0) { this.star = null; this.starT = 5 + this.rng() * 5; } }
      else if (this.rally > 1 && (this.starT -= dt) <= 0) { this.star = { x: (this.rng() - .5) * 8.4, y: 1.75 + this.rng() * .8, z: 0, t: 9 }; this.emit('starOn', { p: [this.star.x, this.star.y, 0] }); }
    }
    if (this.phase === 'play' || (this.phase === 'point' && !q.held)) { const e = ballStep(q, dt); if (e) this.touch(e); if (this.phase === 'play' && this.t - this.hitAt > 6) this.point(this.last, 'double'); }
    if (this.phase === 'point' && this.phaseT <= 0) { if (this.over) { this.phase = 'end'; this.emit('end', {}); return; } if (this.newGame) this.sv++; this.setup(); this.emit('setup', {}); }
  }
}
