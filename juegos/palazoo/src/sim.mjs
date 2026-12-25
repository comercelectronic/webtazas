/* Palazoo — reglas y física del pádel de animales, sin nada de dibujo.
   x: ancho, y: alto, z: largo. El equipo 0 juega en z > 0 (cerca de la cámara) y el 1 en z < 0. */
export const W = 6.6, L = 13, HG = 3.5, NET = .95, SERV = 8.6, RB = .19;
let G = 11; // la gravedad cambia con la regla «poca gravedad»
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const side = (team) => (team ? -1 : 1);
const hyp = Math.hypot;

/** Personajes. Atributos de 1 a 5: velocidad, fuerza, alcance, control y salto. */
export const CAST = [
  { id: 'gorila', st: [2, 5, 3, 2, 2] }, { id: 'rana', st: [4, 3, 3, 3, 5] }, { id: 'zorro', st: [5, 4, 3, 4, 3] }, { id: 'elefante', st: [1, 5, 5, 3, 1] },
  { id: 'pulpo', st: [2, 2, 5, 4, 2] }, { id: 'lobo', st: [4, 2, 2, 4, 2] }, { id: 'camaleon', st: [3, 3, 3, 5, 4] }, { id: 'toro', st: [3, 4, 2, 3, 2] },
];
export const kindOf = (id) => CAST.find((c) => c.id === id) || CAST[0];
export const NEXT = { gorila: 1, rana: 1, camaleon: 1, toro: 1 }; // poderes que se aplican al siguiente golpe
/** Cambios de reglas: hielo, poca gravedad, turbo, gigantes, minis, bola bomba, bola gorda, lluvia de cocos y plátanos. */
export const MUTS = ['ice', 'moon', 'turbo', 'giant', 'mini', 'bomb', 'fat', 'coco', 'ban'];
/** Cajas sorpresa que salen sobre la red. */
export const ITEMS = ['star', 'bomb', 'big', 'small', 'ban', 'x2', 'coco'];
/** Lo que tiene de especial cada pista: portales, olas, setas trampolín, bolas de nieve que ruedan y topes de pinball sobre la red. */
export const GIMS = { azotea: 'portal', playa: 'ola', selva: 'seta', nieve: 'bola', feria: 'pin' };
const RF = (k) => (k > 1 ? 1 + (k - 1) * .55 : .5 + k * .5), SF = (k) => (k > 1 ? 1 - (k - 1) * .1 : 1 + (1 - k) * .3); // alcance y velocidad según el tamaño
export const POWER_T = { zorro: 7, elefante: 4, pulpo: 6.8, lobo: 3.7 };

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
  constructor({ cast, games = 2, rng = Math.random, mod = '', home = cast.length / 2, rule = { type: 'sets' }, mut = '', items = ['star'], gim = '', pro = 0 } = {}) {
    const N = [home, cast.length - home], many = /target|coins|rally|score/.test(rule.type), boss = rule.type === 'boss';
    Object.assign(this, { rule, many, items: items === 1 ? ITEMS : items, count: 0, goal: rule.to || 0, clock: rule.time || 0, hp: [3, rule.hp || 0], win: -1, haz: [], coins: [], tgts: [], fuse: 0, x2: 1, atk: 5, rain: 2, spun: 0, mult: 1, lastBall: false });
    Object.assign(this, { rng, need: games, pts: [0, 0], games: [0, 0], events: [], over: false, t: 0, server: 0, rally: 0, longest: 0, played: 0, fx: [], phase: 'intro', phaseT: 0 });
    this.size = home; this.gim = gim; this.gz = []; this.wave = null; this.gt = 3;
    this.men = cast.map((k, i) => { const c = kindOf(k), [sp, po, re, co, ju] = c.st; const team = i < home ? 0 : 1; return { id: i, team, slot: team ? i - home : i, sz: 1, sz0: 1, szT: 0, slip: 0, combo: 0, boss: boss && team ? 1 : 0, kind: c.id, speed: 4.3 + sp * .38 + (N[team] === 1 ? 1.3 : 0), power: po, reach: 1.02 + re * .12, control: co, jump: 2.35 + ju * .16, energy: 25, assist: 0, help: 0, stats: { hit: 0, win: 0, smash: 0, fail: 0, pow: 0, best: 0 } }; });
    if (mod) this.men[0][mod] += mod === 'reach' ? .12 : 1; this.men[0].pro = pro > 0 ? 1 : 0; this.men[0].quick = pro > 1 ? 1.25 : 1; this.ball = { p: [0, 1, 0], v: [0, 0, 0], held: 0 }; this.order = many ? cast.map((_, i) => i).slice(home) : Array.from({ length: Math.max(...N) * 2 }, (_, i) => (i % 2 ? home + (i >> 1) % N[1] : (i >> 1) % N[0])); this.sv = 0; this.setMut(mut, true); this.setup();
  }
  emit(type, d) { this.events.push({ type, ...d }); }
  /** Cambia el tamaño: los grandes llegan más lejos y los pequeños corren más. */
  resize(b, k, t = 0) { b.reach *= RF(k) / RF(b.sz); b.speed *= SF(k) / SF(b.sz); b.sz = k; b.szT = t; }
  setMut(k, quiet) { this.mut = k; G = k === 'moon' ? 6 : 11; for (const b of this.men) { b.sz0 = (b.boss ? 1.85 : 1) * (k === 'giant' ? 1.5 : k === 'mini' ? .62 : 1); this.resize(b, b.sz0); } if (!quiet) this.emit('mut', { k }); }
  /** Cuánto se ha calentado el peloteo: de 0 a 1. Cuanto más largo, más rápida va la bola. */
  get heat() { return this.rule.type === 'rally' ? clamp(this.count / this.goal, 0, 1) : clamp((this.rally - 3) / 10, 0, 1); }
  /** Estrellas del nivel al ganarlo. */
  get stars() { const { type, to, time } = this.rule; if (this.win !== 0 || type === 'score') return 0; if (type === 'points') return this.pts[1] <= to * .34 ? 3 : this.pts[1] <= to * .67 ? 2 : 1; if (type === 'boss' || type === 'rally') return clamp(this.hp[0], 1, 3); if (this.many) return this.clock >= time * .4 ? 3 : this.clock >= time * .18 ? 2 : 1; return 3; }
  get serverId() { return this.order[this.sv % this.order.length]; }
  label(t) { if (this.rule.type !== 'sets') return String(this.pts[t]); const [a, b] = this.pts; return a >= 3 && b >= 3 ? '40' : String(NAMES[Math.min(3, this.pts[t])]); }
  get golden() { return this.rule.type === 'sets' && this.pts[0] === 3 && this.pts[1] === 3; }
  /** Coloca a todos para el saque. */
  setup() {
    let wheel = false; if (this.rule.wheel && this.played && this.played % 2 === 0 && this.spun !== this.played) { this.spun = this.played; const l = MUTS.filter((k) => k !== this.mut && !(this.past || []).includes(k)); const k = l[Math.floor(this.rng() * l.length)]; this.past = [...(this.past || []), k].slice(-5); this.setMut(k); wheel = true; }
    const s = this.men[this.serverId], n = this.rule.type === 'sets' ? this.pts[0] + this.pts[1] : this.played, right = n % 2 === 0 ? 1 : -1; this.boxX = -right * side(s.team); this.receiver = null;
    // Se saca desde la derecha en los puntos pares; la derecha de cada equipo está a un lado distinto.
    const sx = right * side(s.team);
    for (const b of this.men) {
      const sd = side(b.team); let x, z; const mates = this.men.filter((k) => k.team === b.team);
      if (b.team === s.team) { if (b === s) { x = sx * 3; z = 10; } else { x = -sx * 2.6; z = 3.4; } }
      else { const rec = mates.length === 1 ? mates[0] : mates[(n + (b.team ? 1 : 0)) % 2]; if (b === rec) { x = -sx * 3.5; z = 10.6; this.receiver = b.id; } else { x = sx * 3; z = 7; } }
      Object.assign(b, { x, z: z * sd, y: 0, vx: 0, vz: 0, vy: 0, home: Math.sign(x) || 1, want: '', wantT: 0, charge: 0, hitT: 9, swing: null, stun: 0, slow: 0, dive: 0, diveD: [0, 0], rest: 0, sup: false, fast: 0, prev: {}, mood: 0, slip: 0, combo: b.combo || 0 }); if (b.sz !== b.sz0) this.resize(b, b.sz0);
    }
    this.haz = []; this.x2 = 1; this.fuse = this.mut === 'bomb' ? 7 + this.rng() * 5 : 0; this.fuse0 = this.fuse; this.rain = 1.6; this.rainOn = 0; this.atk = 3.5 + this.rng() * 2; if (this.mut === 'ban') for (const t of [0, 1]) this.bananas(t, 3);
    { const r = this.rng; this.gz = []; this.wave = null; this.gt = 2.2 + r() * 2.5; if (this.gim === 'seta') for (const t of [0, 1]) for (const h of [-1, 1]) this.gz.push({ k: 'seta', x: h * (1.5 + r() * 3.4), z: side(t) * (4 + r() * 5.4), s: 9 }); if (this.gim === 'pin') for (const i of [0, 1]) this.gz.push({ k: 'pin', x0: (i ? 1 : -1) * 2.9, x: (i ? 1 : -1) * 2.9, y: 1.75 + r() * .35, z: 0, f: r() * 6, s: 9 }); if (this.gim === 'portal') for (const i of [0, 1]) this.gz.push({ k: 'por', x0: (i ? 1 : -1) * 3.3, x: (i ? 1 : -1) * 3.3, y: 1.7 + r() * .3, z: 0, f: r() * 6, s: 9 }); }
    this.star = null; this.starT = this.rule.type === 'sets' ? 2.5 + this.rng() * 5 : 1.2 + this.rng() * 2; this.fx = []; this.phase = 'serve'; this.phaseT = wheel ? -1.5 : 0; this.rally = 0; this.last = -1; this.lastId = -1; this.bounces = 0; this.path = null; this.serve = true; this.volleyed = false;
    this.ball = { p: [s.x + .5 * side(s.team), .95, s.z - .3 * side(s.team)], v: [0, 0, 0], held: 1, big: 0, hid: 0, n: 0, spin: null, out: false, team: -1, pow: '' };
  }

  // ---------- Golpes ----------
  /** ¿Puede este equipo golpear ahora? */
  can(team) { return this.phase === 'play' && this.last !== team && !this.ball.out && this.ball.p[2] * side(team) > -.15 && this.bounces < 2 && !(this.serve && this.bounces === 0); }
  give(b, n) { const e = b.energy; b.energy = Math.min(100, e + n * (b.quick || 1)); if (e < 100 && b.energy >= 100) this.emit('ready', { id: b.id }); }
  shoot(b, o) {
    const q = this.ball, s = side(b.team), r = this.rng, stretch = clamp(o.d / b.reach, 0, 1.4), ch = clamp(b.charge / .55, 0, 1), still = hyp(b.vx, b.vz) < 5; let kind = b.want || 'hit', mx = clamp(b.ax || 0, -1, 1), mz = (b.az || 0) * -s; // mz > 0: hacia la red
    const high = q.p[1] > 1.95 && kind === 'hit' && !o.dive, net = Math.abs(b.z) < 5, heavy = q.big && q.team !== b.team, sup = b.sup, lunge = o.dive || heavy;
    const perfect = !lunge && ch > .55 && stretch < .72 && still && !b.slow; let x, z, T, clear = .28, spin = [.74, .84]; const pw = b.power * .02 + ch * .2 + (perfect ? .07 : 0);
    // Sin apuntar, la bola va al hueco: al lado contrario de donde está el rival más cercano a ese tiro.
    if (Math.abs(mx) < .2 && !b.bot) { const foes = this.men.filter((k) => k.team !== b.team), cx = foes.reduce((a, k) => a + k.x, 0) / foes.length; mx = clamp(-cx / W, -.45, .45); if (this.tgts.length) { const g = this.tgts.reduce((a, k) => (Math.abs(k.x - b.x) < Math.abs(a.x - b.x) ? k : a)); mx = clamp(g.x / (W * .85), -.95, .95); } else if (this.star && this.star.t > .5 && this.rule.type !== 'sets') { const f = Math.abs(q.p[2]) / (Math.abs(q.p[2]) + 8.8); mx = clamp((q.p[0] + (this.star.x - q.p[0]) / Math.max(.2, f)) / (W * .85), -.95, .95); } }
    if (kind === 'lob' && mz > .45) { kind = 'drop'; x = mx * W * .75; z = -s * 2.3; T = .92; clear = .16; spin = [.6, .35]; }
    else if (kind === 'lob') { x = mx * W * .72; z = -s * (10.6 + ch * .7); T = 1.85 + ch * .15; clear = 1.4; spin = [.7, .7]; }
    else if (high) { kind = 'smash'; x = mx * W * .85; z = -s * (net ? 6.2 + ch * 1.4 : 8.3); T = (net ? .5 : .68) - pw * .55; clear = .07; spin = [.86, .95]; if (perfect && Math.abs(b.z) < 3.9 && stretch < .5 && b.power > 2) { spin = [1.32, .72]; z = -s * 5; kind = 'kick'; } }
    else { kind = net && this.bounces === 0 ? 'volley' : 'drive'; x = mx * W * .85; z = -s * (kind === 'volley' ? 8 + ch * 1.6 : 9.2 + ch * 1.6); T = (kind === 'volley' ? .7 : .96) - pw * 1.15; clear = .16; }
    if (lunge) { kind = heavy && !o.dive ? 'heavy' : 'dive'; T = 1.45; z = -s * 7.6; x *= .6; clear = .7; spin = [.74, .8]; }
    if (b.fast > 0 && /drive|volley|smash/.test(kind)) { T *= .78; spin = [.35, .8]; } if (this.serve && this.rally === 0) { kind = 'serve'; }
    // El peloteo se calienta y cada regla cambia el ritmo.
    if (!lunge && kind !== 'serve') { const lb = kind === 'lob' || kind === 'drop'; if (!lb) T *= 1 - this.heat * (this.rule.type === 'sets' ? .22 : .32); T *= this.mut === 'turbo' ? (lb ? .92 : .8) : this.mut === 'moon' ? 1.16 : this.mut === 'fat' ? 1.1 : 1; }
    let pow = ''; if (!b.bot && kind !== 'serve') { b.combo = perfect ? b.combo + 1 : 0; if (b.combo >= 3 && !sup && !/lob|drop/.test(kind)) { b.combo = 0; pow = 'fuego'; T *= .74; spin = [.55, .88]; clear = Math.min(clear, .12); this.emit('fire', { id: b.id }); } }
    if (sup) { pow = b.kind; b.sup = false; if (pow === 'gorila') { T = Math.min(T, .62); z = -s * 7.4; spin = [.7, .9]; kind = 'super'; } if (pow === 'rana') { T = Math.min(T, .8); kind = 'super'; } if (pow === 'toro') { T = Math.max(.9, T); spin = [.62, .75]; kind = 'super'; } if (pow === 'camaleon') kind = 'super'; if (b.pro && /rana|toro|camaleon/.test(pow)) T *= .84; }
    // Puntería: cuanto peor colocado, más se abre. A quien juega se le perdona más que a los rivales.
    const err = ((6 - b.control) * .07 + stretch * .3 + (b.slow ? .3 : 0) - ch * .12) * (b.bot ? .55 + (b.err || 0) : .45); x += (r() - .5) * 2 * err; z += (r() - .5) * 2.4 * err;
    x = clamp(x, -W + .5, W - .5); z = -s * clamp(Math.abs(z), 1.4, L - .8);
    // Fallos de los rivales: más cuanto más forzados llegan y más rápida viene la bola.
    if (b.bot && kind !== 'serve' && r() < b.wild * (.3 + stretch * 1.5 + hyp(...q.v) / 22 + (still ? 0 : .4))) { if (r() < .5) { z -= s * 3; } else { clear = -.5; T *= .72; } }
    const { v } = solve(q.p, x, z, Math.max(.36, T), clear); this.launch(b, v, spin, kind, pow, perfect);
  }
  launch(b, v, spin, kind, pow, perfect) {
    const q = this.ball, sp = hyp(...v); Object.assign(q, { v, spin, held: 0, n: 0, big: pow === 'toro' ? 1 : 0, hid: pow === 'camaleon' ? 1 : 0, pow, team: b.team, out: false });
    this.last = b.team; this.lastId = b.id; this.bounces = 0; this.rally++; if (this.rally > 1) this.serve = false; this.hitAt = this.t; this.path = predict(q); this.pathT = 0; b.stats.hit++; b.stats.best = Math.max(b.stats.best, sp); if (kind === 'smash' || kind === 'kick') b.stats.smash++;
    if (this.rule.type === 'rally' && !b.team) { this.count++; } if (!b.id && kind !== 'serve') this.gain(perfect ? 25 : 10, q.p); const h = q.p; b.swing = { kind, side: h[0] >= b.x ? 1 : -1, y: h[1], p: h.slice() }; b.hitT = 0; b.want = ''; b.charge = 0; b.rest = kind === 'dive' ? .55 : kind === 'smash' || kind === 'kick' ? .26 : .14; this.give(b, perfect ? 17 : kind === 'serve' ? 4 : 10);
    this.emit('hit', { id: b.id, team: b.team, kind, pow, perfect, v: sp, p: h.slice() }); if (this.rule.type === 'rally' && this.count >= this.goal) this.finish(1);
  }

  // ---------- Cajas, trampas y retos ----------
  bananas(team, n) { for (let i = 0; i < n; i++) this.haz.push({ k: 'ban', team, x: (this.rng() - .5) * 10, z: side(team) * (2.5 + this.rng() * 8), t: 30 }); }
  drop(team, x, z, t = 1.15) { this.haz.push({ k: 'coco', team, x: clamp(x, -W + .6, W - .6), z: clamp(Math.abs(z), .8, L - .7) * side(team), t, t0: t }); }
  take(k, b, p) {
    const foes = this.men.filter((m) => m.team !== b.team), ours = this.men.filter((m) => m.team === b.team); this.emit(k === 'star' ? 'star' : 'item', { k, id: b.id, team: b.team, p }); if (!b.team) this.gain(30, p);
    if (k === 'star') this.give(b, 50); if (k === 'bomb' && !this.fuse) this.fuse = this.fuse0 = 5.5 + this.rng() * 2; if (k === 'x2') this.x2 = 2; if (k === 'ban') this.bananas(1 - b.team, 5); if (k === 'coco') { this.rainOn = 5; this.rainTeam = 1 - b.team; this.rain = .1; }
    if (k === 'big') for (const m of ours) this.resize(m, m.sz0 * 1.5, 9); if (k === 'small') for (const m of foes) this.resize(m, m.sz0 * .58, 9);
  }
  world(dt) {
    const q = this.ball, r = this.rng;
    for (const b of this.men) if (b.szT > 0 && (b.szT -= dt) <= 0) { this.resize(b, b.sz0); this.emit('back', { id: b.id }); }
    // Plátanos y cocos
    for (const h of this.haz) { h.t -= dt; if (h.k === 'bola') { if (h.w > 0) h.w -= dt; else h.x += h.v * dt; if (h.x * h.v > (W + 1.2) * Math.abs(h.v)) h.t = 0; if (h.w <= 0) for (const b of this.men) if (h.t > 0 && b.y < .6 && b.stun <= 0 && hyp(b.x - h.x, b.z - h.z) < .95) { h.t = 0; b.stun = b.boss ? .3 : .85; b.slip = b.boss ? 0 : .85; b.want = ''; this.emit('crash', { id: b.id, p: [h.x, .6, h.z] }); } } else if (h.k === 'ban') { for (const b of this.men) if (h.t > 0 && b.team === h.team && b.y < .2 && b.slip <= 0 && hyp(b.x - h.x, b.z - h.z) < .55) { h.t = 0; b.stun = .85; b.slip = .85; b.want = ''; this.emit('slip', { id: b.id }); } } else if (h.t <= 0) { this.emit('coco', { p: [h.x, .2, h.z] }); for (const b of this.men) if (b.team === h.team && hyp(b.x - h.x, b.z - h.z) < 1.15) { b.stun = b.boss ? .4 : .9; b.want = ''; this.emit('bonk', { id: b.id }); } } }
    if (this.gim) this.place(dt);
    if (this.haz.length) this.haz = this.haz.filter((h) => h.t > 0);
    if (this.rainOn > 0) this.rainOn -= dt; if ((this.mut === 'coco' || this.rainOn > 0) && (this.rain -= dt) <= 0) { const l = this.rainOn > 0 ? this.men.filter((b) => b.team === this.rainTeam) : this.men, b = l[Math.floor(r() * l.length)]; this.rain = this.rainOn > 0 ? .55 : 1.1 + r() * .6; this.drop(b.team, b.x + b.vx * .5 + (r() - .5) * 2.4, b.z + (r() - .5) * 2.4); }
    // El jefe tira cosas al campo de quien juega
    if (this.rule.type === 'boss' && (this.atk -= dt) <= 0) { const boss = this.men.find((b) => b.boss); this.atk = 4.6 - (1 - this.hp[1] / this.rule.hp) * 1.8 + r(); this.emit('atk', { id: boss.id }); for (const b of this.men) if (!b.team) for (let i = 0; i < 2; i++) this.drop(0, b.x + (r() - .5) * (i ? 6 : 1.6), b.z + (r() - .5) * (i ? 5 : 1.6), 1.2 + i * .35); }
    // Bomba: explota en el campo en el que esté
    if (this.fuse > 0 && (this.fuse -= dt) <= 0) { const t = q.p[2] > 0 ? 0 : 1; this.fuse = 0; this.emit('boom', { p: q.p.slice(), team: t }); for (const b of this.men) if (b.team === t) b.stun = 1; this.point(1 - t, 'boom'); return; }
    // Monedas y globos
    if (this.rule.type === 'coins') { while (this.coins.length < 3) { let c, n = 0; do c = { x: (r() - .5) * 11, z: 1.6 + r() * 9.4, t: 0 }; while (n++ < 12 && (hyp(c.x - this.men[0].x, c.z - this.men[0].z) < 3.4 || this.coins.some((k) => hyp(k.x - c.x, k.z - c.z) < 2.5))); this.coins.push(c); } for (const c of this.coins) { c.t += dt; if (c.t > .3) for (const b of this.men) if (!b.team && !c.got && hyp(b.x - c.x, b.z - c.z) < .85) { c.got = 1; this.score(c, 'coin', [c.x, .8, c.z]); } } this.coins = this.coins.filter((c) => !c.got); }
    if (this.rule.type === 'target') { while (this.tgts.length < 4) { const x = (r() - .5) * 10; this.tgts.push({ x, x0: x, y: .9 + r() * 1.5, z: -3 - r() * 7.5, c: Math.floor(r() * 5), s: r() * 6, t: 0 }); } for (const g of this.tgts) { g.t += dt; if (this.rule.move) g.x = clamp(g.x0 + Math.sin(g.t * 1.1 + g.s) * 1.6, -W + .7, W - .7); if (this.last === 0 && g.t > .3 && hyp(q.p[0] - g.x, q.p[1] - g.y, q.p[2] - g.z) < 1.2) { g.got = 1; this.score(g, 'popped', [g.x, g.y, g.z]); } } this.tgts = this.tgts.filter((g) => !g.got); }
    if (this.clock > 0 && (this.clock -= dt) <= 0) { this.clock = 0; if (this.rule.type === 'score') { this.lastBall = true; this.emit('lastBall', {}); } else this.finish(0); }
  }
  /** Lo propio de cada pista. Todo avisa antes de molestar. */
  place(dt) {
    const q = this.ball, r = this.rng; for (const g of this.gz) g.s += dt;
    if (this.gim === 'ola') { const w = this.wave; if (!w) { if ((this.gt -= dt) <= 0) { const d = r() < .5 ? 1 : -1; this.wave = { d, x: -d * (W + .6), t: 0, wet: [] }; this.emit('wave', { d }); } } else { w.t += dt; if (w.t > 1.1) w.x += w.d * 5.4 * dt; for (const b of this.men) if (!w.wet.includes(b.id) && this.soaked(b)) { w.wet.push(b.id); this.emit('splash', { id: b.id }); } if (w.x * w.d > W + .6) { this.wave = null; this.gt = 5 + r() * 4; } } }
    if (this.gim === 'bola' && (this.gt -= dt) <= 0) { const b = this.men[Math.floor(r() * this.men.length)], d = r() < .5 ? 1 : -1; this.gt = 2.6 + r() * 2.2; this.haz.push({ k: 'bola', team: b.team, x: -d * (W + 1.1), z: clamp(Math.abs(b.z) + (r() - .5) * 2, 1.4, L - 1.2) * side(b.team), v: d * 6.6, w: 1.05, t: 9 }); this.emit('roll', { d }); }
    if (this.gim === 'seta') for (const b of this.men) { b.hop = Math.max(0, (b.hop || 0) - dt); if (b.hop === 0 && b.y === 0 && b.vy === 0 && b.dive <= 0 && b.stun <= 0) for (const g of this.gz) if (hyp(b.x - g.x, b.z - g.z) < .62) { b.vy = 6.4; b.hop = 1.4; g.s = 0; this.emit('boing', { id: b.id, p: [g.x, .5, g.z] }); break; } }
    if (this.gim === 'portal') for (const [i, g] of this.gz.entries()) { g.x = g.x0 + Math.sin(this.t * .7 + g.f) * 1.5; if (g.s > .7 && this.bounces === 0 && this.last >= 0 && hyp(q.p[0] - g.x, q.p[1] - g.y, q.p[2]) < .85 + (q.big ? .25 : 0)) { // entra por un aro y sale por el otro, más rápida
      const o = this.gz[1 - i], d = Math.sign(q.v[2]) || 1, a = q.p.slice(); g.s = o.s = 0; q.p = [o.x, o.y, d * .12]; const { v } = solve(q.p, clamp(o.x * .55 + (r() - .5) * 6, -W + .6, W - .6), d * (6 + r() * 4.6), .72, .12); q.v = v; q.spin = [.7, .86]; this.redo(); this.give(this.men[this.lastId], 14); this.emit('warp', { id: this.lastId, p: a, p2: q.p.slice(), i }); if (!this.last) this.gain(30, a); break; } }
    if (this.gim === 'pin') for (const g of this.gz) { g.x = g.x0 + Math.sin(this.t * .8 + g.f) * 2.3; if (g.s > .5 && this.bounces === 0 && this.last >= 0 && hyp(q.p[0] - g.x, q.p[1] - g.y, q.p[2]) < .72 + (q.big ? .25 : 0)) { g.s = 0; // manda la bola a otro sitio bueno del campo al que iba
      const s = Math.sign(q.v[2]) || 1, { v } = solve(q.p, (r() - .5) * 9.4, s * (5 + r() * 5), .95, .12); q.v = v; q.spin = [.74, .84]; this.redo(); this.give(this.men[this.lastId], 14); this.emit('ping', { id: this.lastId, p: [g.x, g.y, 0] }); if (!this.last) this.gain(30, [g.x, g.y, 0]); } }
  }
  soaked(b) { const w = this.wave; return !!w && w.t > 1.1 && b.y < .5 && Math.abs(b.x - w.x) < 1.05; }
  redo() { this.path = predict(this.ball, this.bounces); this.pathT = this.t - this.hitAt; }
  /** Contrarreloj: suma puntos, multiplicados por los tantos seguidos que lleva quien juega. */
  gain(n, p) { if (this.rule.type !== 'score' || this.over) return; const k = Math.round(n * this.mult / 5) * 5; this.count += k; this.emit('sc', { n: k, p: p.slice(), m: this.mult }); }
  score(o, type, p) { this.count++; this.emit(type, { p, c: o.c }); if (this.count >= this.goal) this.finish(1); }
  /** Acaba un reto que no va a puntos. */
  finish(ok) { if (this.over) return; this.over = true; this.win = ok ? 0 : 1; this.phase = 'point'; this.phaseT = 1.9; this.longest = Math.max(this.longest, this.rally); this.men.forEach((k) => { k.mood = k.team === this.win ? 1 : -1; }); this.emit('point', { team: this.win, why: ok && this.rule.type !== 'score' ? 'goal' : 'time', id: -1, by: -1, rally: this.rally, game: false, end: true, p: this.ball.p.slice() }); }

  // ---------- Poderes ----------
  power(b) {
    if (b.energy < 100 || b.sup || this.phase !== 'play') return false; b.energy = 0; b.stats.pow++; const foes = this.men.filter((k) => k.team !== b.team), t = POWER_T[b.kind]; this.emit('power', { id: b.id, team: b.team, kind: b.kind });
    if (NEXT[b.kind]) b.sup = true;
    else if (b.kind === 'zorro') b.fast = t * (b.pro ? 1.45 : 1);
    else if (b.kind === 'pulpo') for (const k of [...foes, null]) this.fx.push({ type: 'ink', team: 1 - b.team, t, x: k ? clamp(k.x + (this.rng() - .5) * 2, -W + 1.4, W - 1.4) : (this.rng() - .5) * 7, z: k ? clamp(k.z, -L + 1.6, L - 1.6) : -side(b.team) * 7, r: b.pro ? 2.35 : 1.9 });
    else this.fx.push({ type: b.kind === 'elefante' ? 'wind' : 'ice', team: 1 - b.team, t: t * (b.pro ? 1.4 : 1), x: 0, z: 0, r: 0 });
    return true;
  }

  // ---------- Movimiento ----------
  move(b, inp, dt) {
    b.hitT += dt; b.rest = Math.max(0, b.rest - dt); b.fast = Math.max(0, b.fast - dt); b.stun = Math.max(0, b.stun - dt); b.slip = Math.max(0, b.slip - dt); const s = side(b.team); let mx = inp.mx || 0, mz = inp.mz || 0; const l = hyp(mx, mz); if (l > 1) { mx /= l; mz /= l; } b.ax = inp.ax === undefined ? mx : inp.ax; b.az = inp.az === undefined ? mz : inp.az;
    b.slow = this.fx.some((f) => f.type === 'ink' && f.team === b.team && hyp(b.x - f.x, b.z - f.z) < f.r) ? 1 : 0; const ice = this.mut === 'ice' || b.slip > 0 || this.fx.some((f) => f.type === 'ice' && f.team === b.team), wind = this.fx.find((f) => f.type === 'wind' && f.team === b.team);
    const free = this.phase === 'play' || this.phase === 'point';
    if (inp.power && !b.prev.power) this.power(b); b.prev.power = !!inp.power;
    // Botones: se puede mantener para cargar; al soltar queda un momento en espera.
    for (const k of ['hit', 'lob']) { if (inp[k] && !b.prev[k] && b.stun <= 0) { b.want = k; b.wantT = 0; b.charge = 0; } if (!inp[k] && b.prev[k] && b.want === k) b.wantT = 1e-3; b.prev[k] = !!inp[k]; }
    if (b.want) { b.charge += dt; if (!b.prev[b.want] && (b.wantT += dt) > .5) { b.want = ''; b.charge = 0; } }
    if (this.phase === 'serve') { if (b.id === this.serverId) { b.x = clamp(b.x + mx * 3 * dt, Math.sign(b.x) > 0 ? .7 : -W + .8, Math.sign(b.x) > 0 ? W - .8 : -.7); } return; }
    let sp = b.speed * (b.fast > 0 ? 1.75 : 1) * (b.slow ? .42 : 1) * (b.want && b.charge > .1 ? .8 : 1) * (b.rest > 0 ? .35 : 1) * (this.phase === 'point' ? .35 : 1); if (b.stun > 0 || !free) sp = 0; const wet = this.wave && this.soaked(b); if (wet) sp *= .55;
    let tx = mx * sp, tz = mz * sp;
    if (b.dive > 0) { b.dive -= dt; tx = b.diveD[0]; tz = b.diveD[1]; b.vx = tx; b.vz = tz; } else { const a = (b.slip > 0 ? 5 : ice ? (this.mut === 'ice' ? 13 : 5) : b.y > 0 ? 14 : 52) * dt, dx = tx - b.vx, dz = tz - b.vz, d = hyp(dx, dz); if (d <= a) { b.vx = tx; b.vz = tz; } else { b.vx += dx / d * a; b.vz += dz / d * a; } }
    if (wind) b.vz += s * 30 * dt * (b.kind === 'elefante' ? .4 : 1);
    if (wet) b.x += this.wave.d * 2.7 * dt; b.x += b.vx * dt; b.z += b.vz * dt; if (b.y > 0 || b.vy > 0) { b.vy -= (this.mut === 'moon' ? 10 : 17) * dt; b.y = Math.max(0, b.y + b.vy * dt); if (b.y === 0) { b.vy = 0; this.emit('land', { id: b.id }); } }
    b.x = clamp(b.x, -W + .45, W - .45); const z = clamp(b.z * s, .55, L - .45); if (z !== b.z * s && ice) b.vz *= -.4; b.z = z * s;
    const v = hyp(b.vx, b.vz); b.run = v; if (free && this.phase === 'play') this.reachBall(b, dt);
  }
  /** Busca el momento bueno para golpear, y salta o se tira si hace falta. */
  reachBall(b) {
    if (!b.want || b.stun > 0 || b.rest > .2 || !this.can(b.team)) return; const q = this.ball, s = side(b.team), pts = this.path && this.path.pts; if (!pts) return;
    const now = this.t - this.hitAt, i0 = Math.max(0, Math.round((now - this.pathT) * 60)); const cz = b.z - s * .35;
    if (b.sup && b.kind === 'rana') { const d = hyp(q.p[0] - b.x, q.p[2] - b.z); if (d < (b.pro ? 9 : 6.6) && (this.bounces > 0 || d < 4)) { this.emit('tongue', { id: b.id, p: q.p.slice() }); this.shoot(b, { d: 0 }); } return; }
    const top = 1.75 * (b.sz > 1 ? 1 + (b.sz - 1) * .7 : .6 + b.sz * .4), dist = (p, y = b.y) => { const h = p[1] - y, up = h > top ? h - top : h < .35 ? (.35 - h) * .5 : 0; return hyp(p[0] - b.x, p[2] - cz, up * 1.2); };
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
    if (this.phase !== 'play') return; const b = this.men[this.lastId], R = this.rule.type, hard = team === 0 && (this.x2 > 1 || why === 'boom' || why === 'over' || (b && b.team === 0 && (this.ball.pow || /smash|kick|super/.test((b.swing || {}).kind)))) ? 2 : 1; this.fuse = 0; this.longest = Math.max(this.longest, this.rally); this.played++; if (b) { if (b.team === team) b.stats.win++; else b.stats.fail++; }
    this.men.forEach((k) => { k.mood = k.team === team ? 1 : -1; k.sup = false; this.give(k, k.team === team ? 6 : 16); }); let game = false, end = false, val = 1; this.phase = 'point'; this.won = team;
    if (R === 'sets') { this.pts[team]++; if (this.pts[team] >= 4) { game = true; this.games[team]++; this.pts = [0, 0]; } this.phaseT = game ? 2.8 : 1.9; end = this.games[team] >= this.need; }
    else { this.phaseT = this.many ? 1.05 : 1.45; if (R === 'points') { val = this.x2; this.pts[team] += val; end = this.pts[team] >= this.rule.to; } else if (R === 'boss') { val = team ? 1 : hard; this.hp[1 - team] = Math.max(0, this.hp[1 - team] - val); end = this.hp[1 - team] <= 0; } else if (R === 'rally' && team) { this.hp[0]--; end = this.hp[0] <= 0; } else if (R === 'score') { if (team) this.mult = 1; else { this.gain(100 + 10 * Math.min(20, this.rally) + (why === 'over' || why === 'back' ? 100 : hard > 1 ? 50 : 0), this.ball.p); this.mult = Math.min(5, this.mult + 1); } if (this.lastBall) { end = true; team = 0; } } }
    if (end) this.win = team;
    this.emit('point', { team, why, id: b ? b.id : -1, by: b ? b.team : -1, rally: this.rally, game, end, val, p: this.ball.p.slice() }); if (end) { this.over = true; this.phaseT = R === 'sets' ? 3 : 2.4; } this.newGame = R === 'sets' ? game : this.many || this.played % 2 === 0;
  }
  touch(ev) {
    const q = this.ball, lt = this.last, sd = q.p[2] > 0 ? 0 : 1; // campo en el que está la bola
    if (ev === 'net' || ev === 'cord') { this.redo(); this.emit(ev, { p: q.p.slice() }); return; }
    if (ev === 'out') { this.emit('over', { p: q.p.slice() }); if (this.bounces) this.point(lt, 'over'); else this.point(1 - lt, 'out'); return; }
    if (ev === 'wall') { this.emit('wall', { p: q.p.slice(), v: hyp(...q.v) }); if (sd !== lt && this.bounces === 0) this.point(1 - lt, 'glass'); return; }
    this.bounces++; this.emit('bounce', { p: q.p.slice(), v: Math.abs(q.v[1]), n: this.bounces, side: sd });
    if (q.pow === 'gorila' && this.bounces === 1) { q.pow = ''; this.emit('quake', { p: q.p.slice() }); for (const k of this.men) if (k.team !== lt && k.y < .3 && hyp(k.x - q.p[0], k.z - q.p[2]) < (this.men[this.lastId].pro ? 6 : 4.3)) { k.stun = this.men[this.lastId].pro ? .85 : .55; k.want = ''; } }
    if (this.phase !== 'play') return;
    if (this.bounces === 1) { if (sd === lt) this.point(1 - lt, 'net'); else if (this.gim === 'seta') { const g = this.gz.find((k) => hyp(k.x - q.p[0], k.z - q.p[2]) < 1); if (g) { g.s = 0; const u = Math.sqrt(2 * G * 2.7); q.v = [q.v[0] * .5, u, q.v[2] * .5]; this.redo(); this.emit('boing', { id: -1, p: [g.x, .5, g.z] }); } } } else this.point(lt, sd === lt ? 'back' : 'double');
  }
  step(dt, inputs) {
    this.t += dt; if (this.phase === 'play') this.world(dt); this.phaseT += this.phase === 'serve' ? dt : -dt; const q = this.ball; for (const f of this.fx) f.t -= dt; if (this.fx.length) this.fx = this.fx.filter((f) => f.t > 0);
    this.men.forEach((b, i) => this.move(b, inputs[i] || {}, dt));
    if (this.phase === 'serve') {
      const b = this.men[this.serverId], s = side(b.team); q.p = [b.x + .42 * s, .95, b.z - .35 * s];
      if ((this.phaseT > .5 && b.want) || this.phaseT > (b.bot ? 2 : this.rule.type === 'sets' ? 9 : 6)) {
        // Saque cruzado: apunta dentro del cuadro y puede cargarse.
        const ax = clamp(b.ax || 0, -1, 1), ch = clamp(b.charge / .5, 0, 1); if (b.prev[b.want] && b.charge < .5) return; const X = Math.sign(this.boxX) * clamp(3 + ax * Math.sign(this.boxX) * 2.1, .8, 5.2); b.want = 'hit'; this.phase = 'play'; this.phaseT = 0;
        const { v } = solve(q.p, X, -s * (5.6 + ch * 1.5), 1.08 - ch * .2 - b.power * .015, .18); this.launch(b, v, [.72, .86], 'serve', '', false); this.serve = true;
      }
      return;
    }
    if (this.phase === 'play') { // Estrella: aparece sobre la red y llena media barra a quien haga pasar la bola por ella
      const e = this.star; if (e) { e.t -= dt; if (this.last >= 0 && hyp(q.p[0] - e.x, q.p[1] - e.y, q.p[2] - e.z) < (this.rule.type === 'sets' ? .82 : 1.1) + (q.big ? .3 : 0)) { this.star = null; this.starT = this.rule.type === 'sets' ? 7 + this.rng() * 6 : 2.5 + this.rng() * 2.5; this.take(e.k || 'star', this.men[this.lastId], [e.x, e.y, e.z]); } else if (e.t <= 0) { this.star = null; this.starT = 5 + this.rng() * 5; } }
      else if (this.items.length && this.rally > (this.rule.type === 'sets' ? 1 : 0) && (this.starT -= dt) <= 0) { const l = this.items.filter((k) => k !== this.lastItem && !(k === 'bomb' && this.fuse > 0) && !(k === 'x2' && this.x2 > 1)); this.star = { k: this.lastItem = l.length ? l[Math.floor(this.rng() * l.length)] : this.items[0], x: (this.rng() - .5) * 8.4, y: this.rule.type === 'sets' ? 1.75 + this.rng() * .8 : 1.55 + this.rng() * .5, z: 0, t: 9 }; this.emit('starOn', { p: [this.star.x, this.star.y, 0] }); }
    }
    if (this.phase === 'play' || (this.phase === 'point' && !q.held)) { const e = ballStep(q, dt); if (e) this.touch(e); if (this.phase === 'play' && this.t - this.hitAt > 6) this.point(this.last, 'double'); }
    if (this.phase === 'point' && this.phaseT <= 0) { if (this.over) { this.phase = 'end'; G = 11; this.emit('end', {}); return; } if (this.newGame) this.sv++; this.setup(); this.emit('setup', {}); }
  }
}
