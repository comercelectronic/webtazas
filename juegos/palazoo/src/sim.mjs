/* Palazoo — reglas y física del pádel de animales, sin nada de dibujo.
   x: ancho, y: alto, z: largo. El equipo 0 juega en z > 0 (cerca de la cámara) y el 1 en z < 0. */
export const W = 6.6, L = 13, HG = 3.5, NET = .95, SERV = 8.6, RB = .19;
let G = 11; // la gravedad cambia con la regla «poca gravedad»
/** Golpe de una persona: segundos de pulsación hasta la fuerza máxima y hasta dónde puede pasarse. */
export const FULL = .8, OVER = 1.32, AIM = .87;
/** Saque: un toque y la bola bota; otro toque y se golpea. Arriba del todo es cuando sale más fuerte. Segundos desde que se suelta hasta el bote, hasta lo más alto y hasta que cae otra vez.
    ok: margen para que salga limpio; hot: margen para que salga perfecto; hold: desde cuándo vale también soltar el botón; max: botes que da antes de volver a la mano. */
/** Puertas de los lados: entre qué largos se puede salir, y cuánto hay por fuera para correr. Pegado al cristal: desde qué largo se puede jugar contra la pared propia. */
export const DOOR = [1.9, 4.2], OUTW = 3.6, GLASS = L - 3.3;
export const TOSS = { floor: .254, peak: .645, end: 1.035, ok: .1, hot: .05, hold: .44, max: 3 };
export const tossY = (t) => (t < TOSS.floor ? .95 - 1.6 * t - 5.5 * t * t : RB + 4.3 * (t - TOSS.floor) - 5.5 * (t - TOSS.floor) ** 2);
/** Lo que se falla el momento del saque: 0 si es justo arriba, 1 si no puede ser peor. */
export const missOf = (t) => clamp((Math.abs(t - TOSS.peak) - TOSS.ok) / .27, 0, 1);
/** Margen que se da en los niveles fáciles, de 1 a 0, según lo buenos que son los rivales. */
export const easeOf = (sk) => clamp(1 - sk / .35, 0, 1);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const side = (team) => (team ? -1 : 1);
const hyp = Math.hypot, r3 = (v) => Math.round(v * 1000) / 1000;

/** Personajes. Atributos de 1 a 5: velocidad, fuerza, alcance, control y salto. */
export const CAST = [
  { id: 'gorila', st: [2, 5, 3, 2, 2] }, { id: 'rana', st: [4, 3, 3, 3, 5] }, { id: 'zorro', st: [5, 4, 3, 4, 3] }, { id: 'elefante', st: [1, 5, 5, 3, 1] },
  { id: 'pulpo', st: [2, 2, 5, 4, 2] }, { id: 'lobo', st: [4, 2, 2, 4, 2] }, { id: 'camaleon', st: [3, 3, 3, 5, 4] }, { id: 'toro', st: [3, 4, 2, 3, 2] },
  { id: 'tiburon', st: [3, 5, 2, 3, 3] }, { id: 'hiena', st: [5, 2, 4, 3, 4] }, { id: 'cocodrilo', st: [2, 3, 4, 5, 1] }, { id: 'cuervo', st: [4, 3, 2, 4, 5] },
];
export const kindOf = (id) => CAST.find((c) => c.id === id) || CAST[0];
export const NEXT = { gorila: 1, rana: 1, camaleon: 1, toro: 1, hiena: 1, cuervo: 1 }; // poderes que se aplican al siguiente golpe
/** Ningún punto es eterno. En segundos de reloj, no de juego: desde cuándo y hasta cuándo se van cansando los que lleva el ordenador, si ninguna persona toca la bola (SOLO) y en cualquier peloteo largo (LARGO). Cansados del todo, no llegan.
    Y si en la pista solo hay personas, a los FIN segundos la bola se enciende y explota a los MECHA. */
export const SOLO = [7, 16], LARGO = [28, 50], FIN = 55, MECHA = 7;
/** Cambios de reglas: hielo, poca gravedad, turbo, gigantes, minis, bola bomba, bola gorda, lluvia de cocos y plátanos. */
export const MUTS = ['ice', 'moon', 'turbo', 'giant', 'mini', 'bomb', 'fat', 'coco', 'ban'];
/** Cajas sorpresa que salen sobre la red. */
export const ITEMS = ['star', 'bomb', 'big', 'small', 'ban', 'x2', 'coco'];
/** Zonas del entreno: centro y media anchura. */
const ZONES = { left: { x: -4.3, z: -6.6, w: 2.3, h: 6.4 }, right: { x: 4.3, z: -6.6, w: 2.3, h: 6.4 }, golpe: null, perf: null, lob: null, pared: null, pow: null, smash: { x: 0, z: -7.6, w: 5.7, h: 5.2 }, sac: { x: -3, z: -6.4, w: 2.9, h: 2.3 }, run: { x: 0, z: -7, w: 5.7, h: 6 } };
/** Lo justo para jugar, en tres pasos: golpear y apuntar, sacar y correr. p: el paso que se enseña. Quien entra nuevo tiene que estar jugando un partido antes de medio minuto. */
export const LESSON = [{ k: 'golpe', n: 1, p: 1 }, { k: 'left', n: 1, p: 1 }, { k: 'sac', n: 1, p: 2 }, { k: 'run', n: 1, p: 3 }];
/** Lo demás, una cosa nueva antes de cada uno de los partidos siguientes. */
export const MINI = ['verde', 'poder', 'trucos', 'pared'];
export const PASOS = { lesson: LESSON, verde: [{ k: 'perf', n: 1 }], poder: [{ k: 'pow', n: 1 }], trucos: [{ k: 'lob', n: 1 }, { k: 'smash', n: 1 }], pared: [{ k: 'pared', n: 1 }] };
/** Escuela: diez bolas para dominar un golpe. want: cómo hay que cogerla ('air' sin que bote, 'high' por arriba, 'wall' después de tu cristal); z0: dónde se espera. n va de 0 a 1 y lo complica. */
export const DRILLS = {
  saque: { want: '', z0: 10, sac: 1, feed: () => ({}), zone: (r, n, s, i) => ({ x: -(3 + s * (1.3 + n * .3)), z: i % 3 === 2 ? -5.5 : -7.2, w: 1.7 - n * .5, h: 1.1 - n * .3 }) },
  volea: { want: 'air', z0: 3.5, feed: (r, n) => ({ x: (r() - .5) * (2.4 + n * 4), z: 8.8, T: 1.24 - n * .1, clear: .4 }), zone: (r, n, s) => ({ x: s * 4, z: -8.6, w: 2.1 - n * .8, h: 3 - n * .9 }) },
  remate: { want: 'high', z0: 6, feed: (r, n) => ({ x: (r() - .5) * (2 + n * 4), z: 5.9 + n * .8, T: 1.95, clear: 1.6 }), zone: (r, n, s) => ({ x: s * 3.9, z: -8.4, w: 2.2 - n * .8, h: 3 - n * .9 }) },
  globo: { want: '', z0: 9.4, feed: (r, n) => ({ x: (r() - .5) * (3 + n * 4), z: 7.4, T: 1.32, clear: .3 }), zone: (r, n, s, i) => (i % 2 ? { x: s * 3.4, z: -2.6, w: 2.7 - n, h: 1.9 - n * .3 } : { x: s * 3.4, z: -10.9, w: 2.7 - n, h: 1.8 - n * .3 }) },
  cristal: { want: 'wall', z0: 8, feed: (r, n) => ({ x: (r() - .5) * (3 + n * 5), z: 9.6 + n * .5, T: .98, clear: .15 }), zone: (r, n, s) => ({ x: s * 3.7, z: -8.8, w: 2.6 - n * .7, h: 3.4 - n * .6 }) },
  fuego: { want: '', z0: 9.4, feed: (r, n) => ({ x: (r() - .5) * (3.4 + n * 5), z: 6.9 + r() * 1.7, T: 1.35 - n * .2, clear: .25 }), zone: () => null },
};
const low = (b) => (/drop|pared/.test((b.swing || {}).kind) ? 'bajo' : 'rem'); // por qué no ha sido un remate: la bola estaba baja o era otro botón
export const TEN = 10, STARS = [5, 7, 9];
/** Estrellas de un ejercicio según los aciertos. */
export const drillStars = (n) => STARS.filter((k) => n >= k).length;
/** Lo que tiene de especial cada pista: portales, olas, setas trampolín, bolas de nieve que ruedan, topes de pinball sobre la red, cintas que arrastran, un remolino de arena, el tren que pasa pegado y los apagones. */
export const GIMS = { azotea: 'portal', playa: 'ola', selva: 'seta', nieve: 'bola', feria: 'pin', puerto: 'cinta', canon: 'torb', metro: 'tren', torre: 'luz' };
/** Baldosas del campo rival en los niveles de pintar: columnas y filas. */
export const TILES = [4, 3], tileOf = (x, z) => Math.min(TILES[0] - 1, Math.max(0, Math.floor((x + W) / (2 * W) * TILES[0]))) + TILES[0] * Math.min(TILES[1] - 1, Math.max(0, Math.floor(-z / L * TILES[1])));
const RF = (k) => (k > 1 ? 1 + (k - 1) * .55 : .5 + k * .5), SF = (k) => (k > 1 ? 1 - (k - 1) * .1 : 1 + (1 - k) * .3); // alcance y velocidad según el tamaño
/** Botones de golpe. */
export const KEYS = ['hit', 'lob', 'smash'];
export const POWER_T = { zorro: 7, elefante: 4, pulpo: 6.8, lobo: 3.7, tiburon: 4.6, cocodrilo: 45 };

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
  const fl = q.out && q.out !== 2 ? -1.2 : 0; // out 2: ha salido por un lado después de botar, y ahí fuera todavía se puede jugar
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

/** Contra el cristal propio: sale hacia atrás, rebota y pasa la red hasta (x, z). T: lo que tarda desde el cristal. */
export function rebote(p, x, z, T, clear = .35) {
  const s = Math.sign(p[2]) || 1, d1 = Math.max(.03, L - RB - p[2] * s), d2 = L - RB + Math.abs(z);
  for (;; T += .05) {
    const u = d2 / T, v = u / .76, t = d1 / v, vy = (RB - p[1] + G * t * t / 2 + .96 * G * t * T + G * T * T / 2) / (t + .96 * T), y = p[1] + vy * t - G * t * t / 2, n = (L - RB) / u, yn = y + .96 * (vy - G * t) * n - G * n * n / 2;
    if ((yn > NET + RB + clear && y < HG - .2) || T > 2.8) return { v: [(x - p[0]) / (t + .93 * T), vy, s * v], T: t + T };
  }
}
/** Desde fuera de la pista: por encima de la valla y de la red. */
export function desde(p, x, z, T) {
  for (;; T += .05) {
    const v = [(x - p[0]) / T, (RB - p[1]) / T + G * T / 2, (z - p[2]) / T], at = (t) => p[1] + v[1] * t - G * t * t / 2, a = (Math.abs(p[0]) - W) / Math.max(.1, Math.abs(v[0])), n = -p[2] / v[2];
    if ((at(a) > HG + .4 && at(n) > NET + .6) || T > 3) return { v, T };
  }
}
/** Remate que bota y se va por encima de la valla del lado sx. null si desde ahí no sale. */
export function tres(p, sx, s) {
  for (const T of [.5, .56, .62, .7]) for (const bx of [3.4, 2.8, 4, 2.2]) for (const bz of [3.6, 4.4, 2.8]) {
    const { v } = solve(p, sx * bx, -s * bz, T, .07), q = { p: p.slice(), v: v.slice(), spin: [1.32, .72], out: false, n: 0 };
    for (let i = 0; i < 300; i++) { const e = ballStep(q, STEP); if (e === 'floor' && q.n > 1) break; if (e === 'out') { if (q.n === 1 && q.p[0] * sx > W && Math.abs(q.p[2]) < L - 1) return v; break; } if (e && e !== 'floor') break; }
  }
  return null;
}

const NAMES = [0, 15, 30, 40];
/** Lo que sabe hacer cada personaje, según si juega con pareja o no. */
/** up: lo que ha mejorado con los niveles, cualidad por cualidad. */
const body = (k, n, up = []) => { const c = kindOf(k), [sp, po, re, co, ju] = c.st.map((v, i) => v + (up[i] || 0)); return { kind: c.id, speed: 4.3 + sp * .38 + (n === 1 ? 1.3 : 0), power: po, reach: 1.02 + re * .12, control: co, jump: 2.35 + ju * .16 }; };
export class Match {
  /** cast: lista de personajes, primero los del equipo 0. mod: lo que mejora la pala de quien juega (control, reach o power).
      evo: por personaje, { f: forma (0, 1 o 2; decide la fuerza del poder), up: mejoras de sus cualidades, q: 1 si carga antes el poder }. */
  constructor({ cast, games = 2, rng = Math.random, mod = '', home = cast.length / 2, rule = { type: 'sets' }, mut = '', items = ['star'], gim = '', evo = [], ease = 0, pure = 0, cerrada = 0 } = {}) {
    const N = [home, cast.length - home], many = /target|coins|rally|score|gym|paint|streak|perf/.test(rule.type), boss = rule.type === 'boss';
    Object.assign(this, { rule, many, items: items === 1 ? ITEMS : items, count: 0, goal: rule.to || 0, clock: rule.time || 0, hp: [3, rule.hp || 0], win: -1, haz: [], coins: [], tgts: [], fuse: 0, x2: 1, atk: 5, rain: 2, spun: 0, mult: 1, lastBall: false, viva: 0, sola: 0, cans: 0, ritmo: 1 }); /* ritmo: segundos de reloj por cada segundo de juego; pasa de 1 en los aparatos que no dan abasto */
    Object.assign(this, { rng, need: games, pts: [0, 0], games: [0, 0], events: [], over: false, t: 0, server: 0, rally: 0, longest: 0, played: 0, fx: [], phase: 'intro', phaseT: 0 });
    this.ease = ease; this.cerrada = cerrada; this.pure = pure; // pure: sin ayudas. Ni marcas, ni fuerza en verde, ni personaje que se mueva solo
    this.gym = rule.type === 'gym' ? { i: 0, n: 0, tries: 0, ball: 0, combo: 0, zone: null } : null; this.size = home; this.gim = gim; this.gz = []; this.wave = null; this.gt = 3; this.tiles = rule.type === 'paint' ? Array(TILES[0] * TILES[1]).fill(0) : null; this.air = 0;
    this.men = cast.map((k, i) => { const team = i < home ? 0 : 1; return { id: i, team, slot: team ? i - home : i, sz: 1, sz0: 1, szT: 0, slip: 0, combo: 0, boss: boss && team ? 1 : 0, ...body(k, N[team], (evo[i] || {}).up), pro: (evo[i] || {}).f | 0, quick: (evo[i] || {}).q ? 1.25 : 1, energy: 25, assist: 0, help: 0, wantT: 0, ax: 0, over: 0, perf: 0, stats: { hit: 0, win: 0, smash: 0, fail: 0, pow: 0, best: 0 } }; });
    if (mod) this.men[0][mod] += mod === 'reach' ? .12 : 1; this.ball = { p: [0, 1, 0], v: [0, 0, 0], held: 0 }; this.order = many ? cast.map((_, i) => i).slice(home) : Array.from({ length: Math.max(...N) * 2 }, (_, i) => (i % 2 ? home + (i >> 1) % N[1] : (i >> 1) % N[0])); this.sv = 0; this.setMut(mut, true); this.setup();
  }
  /** Cambia quién juega en un sitio con el partido en marcha: en línea, cuando alguien ocupa el lugar de un bot. */
  sub(id, k) { const b = this.men[id]; Object.assign(b, body(k, this.men.filter((o) => o.team === b.team).length), { bot: false, energy: Math.min(b.energy, 60), want: '', charge: 0, wantT: 0, combo: 0, prev: {} }); }
  emit(type, d) { this.events.push({ type, ...d }); }
  /** Cambia el tamaño: los grandes llegan más lejos y los pequeños corren más. */
  resize(b, k, t = 0) { b.reach *= RF(k) / RF(b.sz); b.speed *= SF(k) / SF(b.sz); b.sz = k; b.szT = t; }
  setMut(k, quiet) { this.mut = k; G = k === 'moon' ? 6 : 11; for (const b of this.men) { b.sz0 = (b.boss ? 1.85 : 1) * (k === 'giant' ? 1.5 : k === 'mini' ? .62 : 1); this.resize(b, b.sz0); } if (!quiet) this.emit('mut', { k }); }
  /** Cuánto se ha calentado el peloteo: de 0 a 1. Cuanto más largo, más rápida va la bola. */
  get heat() { return this.rule.type === 'rally' ? clamp(this.count / this.goal, 0, 1) : clamp((this.rally - 3) / 10, 0, 1); }
  /** Estrellas del nivel al ganarlo. */
  get stars() { const { type, to, time } = this.rule; if (this.win !== 0 || type === 'score') return 0; if (type === 'points') return this.pts[1] <= to * .34 ? 3 : this.pts[1] <= to * .67 ? 2 : 1; if (type === 'boss' || type === 'rally') return clamp(this.hp[0], 1, 3); if (this.many) return this.clock >= time * .4 ? 3 : this.clock >= time * .18 ? 2 : 1; return 3; }
  get serverId() { return this.gym && this.gym.sac ? 0 : this.order[this.sv % this.order.length]; }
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
      Object.assign(b, { x, z: z * sd, y: 0, vx: 0, vz: 0, vy: 0, home: Math.sign(x) || 1, want: '', wantT: 0, charge: 0, hitT: 9, swing: null, stun: 0, slow: 0, dive: 0, diveD: [0, 0], rest: 0, sup: false, fast: 0, prev: b.bot ? {} : b.prev || {}, mood: 0, slip: 0, combo: b.combo || 0 }); if (b.sz !== b.sz0) this.resize(b, b.sz0);
    }
    this.viva = this.sola = this.cans = 0; this.haz = []; this.x2 = 1; this.fuse = this.mut === 'bomb' ? 7 + this.rng() * 5 : 0; this.fuse0 = this.fuse; this.rain = 1.6; this.rainOn = 0; this.atk = 3.5 + this.rng() * 2; if (this.mut === 'ban') for (const t of [0, 1]) this.bananas(t, 3);
    { const r = this.rng; this.gz = []; this.wave = null; this.gt = 2.2 + r() * 2.5; if (this.gim === 'seta') for (const t of [0, 1]) for (const h of [-1, 1]) this.gz.push({ k: 'seta', x: h * (1.5 + r() * 3.4), z: side(t) * (4 + r() * 5.4), s: 9 }); if (this.gim === 'pin') for (const i of [0, 1]) this.gz.push({ k: 'pin', x0: (i ? 1 : -1) * 2.9, x: (i ? 1 : -1) * 2.9, y: 1.75 + r() * .35, z: 0, f: r() * 6, s: 9 }); if (this.gim === 'portal') for (const i of [0, 1]) this.gz.push({ k: 'por', x0: (i ? 1 : -1) * 3.3, x: (i ? 1 : -1) * 3.3, y: 1.7 + r() * .3, z: 0, f: r() * 6, s: 9 });
      if (this.gim === 'cinta') for (const t of [0, 1]) this.gz.push({ k: 'cinta', x: 0, z: side(t) * (4.2 + r() * 4.6), v: r() < .5 ? 1 : -1, w: 3.4 + r() * 3, s: 9 }); if (this.gim === 'torb') this.gz.push({ k: 'torb', x: 0, z: 0, f: r() * 6, s: 9 });
      if (this.gim === 'tren') this.gz.push({ k: 'tren', x: r() < .5 ? 1 : -1, z: 0, w: 2.6 + r() * 2.5, s: 9 }); if (this.gim === 'luz') this.gz.push({ k: 'luz', x: 0, z: 0, w: 3 + r() * 2.5, s: 9 }); }
    if (this.gym) this.feed();
    this.star = null; this.starT = this.rule.type === 'sets' ? 2.5 + this.rng() * 5 : 1.2 + this.rng() * 2; this.fx = this.fx.filter((f) => f.type === 'shell'); this.phase = 'serve'; this.phaseT = wheel ? -1.5 : 0; this.rally = 0; this.last = -1; this.lastId = -1; this.bounces = 0; this.path = null; this.serve = true; this.volleyed = false; this.toss = -1; this.sa = null; this.tap = 0; this.botes = 0;
    this.ball = { p: [s.x + .5 * side(s.team), .95, s.z - .3 * side(s.team)], v: [0, 0, 0], held: 1, big: 0, hid: 0, n: 0, spin: null, out: false, team: -1, pow: '' };
  }

  // ---------- Golpes ----------
  /** ¿Puede este equipo golpear ahora? */
  can(team) { return this.phase === 'play' && this.last !== team && (!this.ball.out || this.ball.out === 2) && this.ball.p[2] * side(team) > -.15 && this.bounces < 2 && !(this.serve && this.bounces === 0); }
  give(b, n) { const e = b.energy; b.energy = Math.min(100, e + n * (b.quick || 1)); if (e < 100 && b.energy >= 100) this.emit('ready', { id: b.id }); }
  /** Fuerza del golpe que prepara una persona: 0 es un toque, 1 el máximo y por encima se pasa. Al soltar se guarda un momento y luego se va perdiendo. */
  force(b) { return clamp(clamp(b.charge / FULL, 0, this.ease > .75 ? 1.03 : OVER) - Math.max(0, b.wantT - .3) * .7, 0, OVER); }
  /** Desde qué fuerza el golpe es perfecto. Cuanto más control tiene el personaje, más margen. */
  sweet(b) { return .88 - b.control * .02 - this.ease * .12; }
  /** Lo que puede desviarse la bola, en metros. */
  spread(b, stretch, f, perfect) { return ((6 - b.control) * .04 + stretch * .28 + (b.slow ? .3 : 0) + (hyp(b.vx, b.vz) < 5 ? 0 : .12)) * (1 - this.ease * .5) * (perfect ? .45 : 1) * (this.gym ? .4 : 1) + Math.max(0, f - 1) * 1.2; }
  /** Dirección de una persona, de -1 a 1. Quien no apunta manda la bola hacia el hueco, pero sin buscar la esquina; sin ayudas (pure), al centro. */
  aimX(b) {
    const g = this.tgts.length ? (x) => this.tgts.reduce((a, k) => (Math.abs(k.x - x) < Math.abs(a.x - x) ? k : a)).x : null; if (b.ax !== null) { if (g) { const x = g(b.ax * W * AIM) / (W * AIM); if (Math.abs(x - b.ax) < .1 + this.ease * .14) return clamp(x, -1, 1); } return clamp(b.ax || 0, -1, 1); }
    if (this.pure) return 0; if (g && this.ease > .3) return clamp(g(b.x) / (W * AIM), -.95, .95); const foes = this.men.filter((k) => k.team !== b.team); return clamp(-foes.reduce((a, k) => a + k.x, 0) / foes.length / W, -.3, .3);
  }
  /** Golpe de una persona: la dirección la pone ella y la fuerza decide lo lejos y lo rápido que va. La mira de la pista usa esto mismo. */
  shot(b, high, volley) {
    const s = side(b.team), f = this.force(b), g = Math.min(1, f), o = f - g, net = Math.abs(b.z) < 5, x = this.aimX(b) * W * AIM, pw = b.power * .02 + g * .2;
    if (b.want === 'lob') return f < .3 ? { kind: 'drop', x, z: -s * (1.9 + f * 3.5), T: .92, clear: .16, spin: [.6, .35], f } : { kind: 'lob', x, z: -s * (8.2 + (g - .3) * 5.1 + o * 14), T: 1.8 + g * .2, clear: 1.4, spin: [.7, .7], f };
    // Hacia abajo: remate si viene alta; si viene baja, contra tu pared cuando estás pegado al cristal y, si no, una dejada. Golpe, por arriba, es una bandeja: controlada y honda.
    if (b.want === 'smash') return high ? { kind: 'smash', x, z: -s * ((net ? 4.8 : 6.4) + g * 3.1 + o * 22), T: (net ? .5 : .68) + (1 - g) * .16 - pw * .55, clear: .07, spin: [.86, .95], f } : b.z * s > GLASS || (this.gym && this.gym.want === 'pared') ? { kind: 'pared', x: x * .9, z: -s * (6.6 + g * 3.8), T: 1.62 - g * .22, clear: .4, spin: [.72, .8], f } : { kind: 'drop', x, z: -s * (1.9 + Math.min(f, .3) * 3.5), T: .92, clear: .16, spin: [.6, .35], f };
    if (high) return { kind: 'tray', x, z: -s * (6 + g * 5.2 + o * 18), T: 1 + (1 - g) * .22 - pw * .8, clear: .14, spin: [.62, .8], f };
    return volley ? { kind: 'volley', x, z: -s * (4.4 + g * 6 + o * 20), T: .7 + (1 - g) * .2 - pw * 1.15, clear: .16, spin: [.74, .84], f } : { kind: 'drive', x, z: -s * (5 + g * 6.7 + o * 16), T: .96 + (1 - g) * .22 - pw * 1.15, clear: .16, spin: [.74, .84], f };
  }
  /** Saque: siempre dentro del cuadro. Quien juega elige el lado, también con la bola en el aire, y el momento de pegarle decide la fuerza. */
  serveAim(b) {
    if (this.toss >= 0 && this.sa && b.bot) return this.sa; const s = side(b.team), man = !b.bot, cut = b.want === 'lob' ? 1 : 0, ax = clamp(b.ax || 0, -1, 1), ch = man ? (b.want || this.toss >= 0 ? 1 : .4) : clamp(b.charge / .5, 0, 1), sx = Math.sign(this.boxX);
    return { x: sx * clamp(3 + ax * sx * 2.1, .8, 5.2), z: -s * (man ? 4.9 + ch * (cut ? 2.3 : 2.9) : 5.6 + ch * 1.5), T: (man ? 1.16 - ch * .26 : 1.08 - ch * .2) - b.power * .015 + cut * .1, ch, cut };
  }
  /** Lo bueno que es un golpe, de 0 a 1: lejos de los rivales y cerca de la esquina (sitio) por lo fuerte y limpio que va (ritmo). Hacen falta las dos cosas. */
  worth(b, x, z, pace) { const foes = this.men.filter((k) => k.team !== b.team), gap = clamp((Math.min(...foes.map((k) => hyp((k.x + k.vx * .2 - x) * 1.1, (k.z + k.vz * .2 - z) * .7))) - 1.1) / 3.9, 0, 1), corner = clamp((Math.abs(x) - 2) / 3.2, 0, 1); return (.1 + .9 * (gap * .65 + corner * .35)) * (.2 + .8 * pace); }
  /** Pega el saque. at: en qué momento del bote; 0 si sale de la mano, cuando nadie saca a tiempo o lanza el entrenador. */
  serveHit(b, a, at) {
    const q = this.ball, g = this.gym, sac = !!g && !!g.sac, man = !b.bot && (!g || sac), miss = man && at ? missOf(at) : 0, clean = man && !!at && !miss, perfect = clean && Math.abs(at - TOSS.peak) <= TOSS.hot + this.ease * .03, ch = a.ch * (1 - miss * .65), sx = Math.sign(this.boxX);
    b.want = 'hit'; this.phase = 'play'; this.phaseT = 0; this.toss = -1; this.sa = null; this.tap = 0; b.over = 0; b.perf = perfect ? 1 : 0; b.lastS = man && at ? (at < TOSS.peak ? -1 : 1) * miss : 0;
    // Pronto se cierra hacia el centro y tarde se abre; siempre dentro del cuadro.
    const x = sx * clamp(a.x * sx + b.lastS * .9, .8, 5.2), { v } = g && !sac ? (g.f ? solve(q.p, g.f.x, g.f.z, g.f.T, g.f.clear) : solve(q.p, g.x, 7.2, 1.35, .3)) : solve(q.p, x, a.z * (1 - miss * .12), a.T + (a.ch - ch) * .26 + miss * .12 - (perfect ? .17 : 0), perfect ? .07 : .18);
    q.hq = perfect ? .5 + Math.min(.12, Math.abs(b.ax || 0) * .13) : man ? .1 + ch * .2 : .22; this.launch(b, v, a.cut ? [.5 - (clean ? .06 : 0), .8] : [.72, .86], 'serve', '', perfect, man ? r3(ch) : undefined, man && at ? r3(b.lastS) : undefined); this.serve = !(g && g.f && /air|high/.test(g.want));
  }
  shoot(b, o) {
    const q = this.ball, s = side(b.team), r = this.rng, stretch = clamp(o.d / b.reach, 0, 1.4), man = !b.bot, ch = clamp(b.charge / .55, 0, 1), still = hyp(b.vx, b.vz) < 5; let kind = b.want || 'hit', mx = clamp(b.ax || 0, -1, 1), mz = (b.az || 0) * -s; // mz > 0: hacia la red
    const up = q.p[1] > 1.95 && !o.dive, high = up && (man ? kind !== 'lob' : kind === 'hit'), net = Math.abs(b.z) < 5, heavy = q.big && q.team !== b.team, sup = b.sup, lunge = o.dive || heavy, f = man ? this.force(b) : 0; if (man && kind === 'smash' && !up && sup) b.want = 'hit'; const bajo = man && b.want === 'smash' && !up, fuera = Math.abs(b.x) > W;
    const perfect = !lunge && !bajo && !fuera && still && !b.slow && (man ? f >= this.sweet(b) && f <= 1 && stretch < .8 : ch > .55 && stretch < .72); let x, z, T, clear = .28, spin = [.74, .84]; const pw = b.power * .02 + ch * .2 + (perfect ? .07 : 0);
    if (man) { ({ kind, x, z, T, clear, spin } = this.shot(b, high, net && this.bounces === 0)); if (!/lob|drop/.test(kind)) { if (perfect) { T -= kind === 'smash' ? .04 : .09; spin = [.6, .8]; } else if (f < .45 && !/smash|pared/.test(kind)) spin = [.84, .84]; } if (kind === 'smash' && perfect && Math.abs(b.z) < 3.9 && stretch < .5 && b.power > 2) { spin = [1.32, .72]; z = -s * 5; kind = 'kick'; } }
    else if (kind === 'smash') { kind = 'pared'; x = mx * W * .7; z = -s * (8 + ch * 2); T = 1.5; clear = .4; spin = [.72, .8]; }
    else if (kind === 'lob' && mz > .45) { kind = 'drop'; x = mx * W * .75; z = -s * 2.3; T = .92; clear = .16; spin = [.6, .35]; }
    else if (kind === 'lob') { x = mx * W * .72; z = -s * (10.6 + ch * .7); T = 1.85 + ch * .15; clear = 1.4; spin = [.7, .7]; }
    else if (high) { kind = 'smash'; x = mx * W * .85; z = -s * (net ? 6.2 + ch * 1.4 : 8.3); T = (net ? .5 : .68) - pw * .55; clear = .07; spin = [.86, .95]; if (perfect && Math.abs(b.z) < 3.9 && stretch < .5 && b.power > 2) { spin = [1.32, .72]; z = -s * 5; kind = 'kick'; } }
    else { kind = net && this.bounces === 0 ? 'volley' : 'drive'; x = mx * W * .85; z = -s * (kind === 'volley' ? 8 + ch * 1.6 : 9.2 + ch * 1.6); T = (kind === 'volley' ? .7 : .96) - pw * 1.15; clear = .16; }
    if (lunge) { kind = heavy && !o.dive ? 'heavy' : 'dive'; T = 1.45; z = -s * 7.6; x *= .6; clear = .7; spin = [.74, .8]; }
    if (fuera) { kind = 'fuera'; x = (man ? this.aimX(b) * AIM : mx * .7) * W; z = -s * (7 + ch * 3.2); T = 1.5; clear = .6; spin = [.72, .8]; }
    if (b.fast > 0 && /drive|volley|smash|tray/.test(kind)) { T *= b.pro > 1 ? .7 : .78; spin = [.35, .8]; } if (this.serve && this.rally === 0) { kind = 'serve'; }
    // El peloteo se calienta y cada regla cambia el ritmo.
    if (!lunge && kind !== 'serve') { const lb = /lob|drop|pared|fuera/.test(kind); if (!lb) T *= 1 - this.heat * (this.rule.type === 'sets' ? .22 : .32); T *= this.mut === 'turbo' ? (lb ? .92 : .8) : this.mut === 'moon' ? 1.16 : this.mut === 'fat' ? 1.1 : 1; }
    // Un rival en apuros devuelve corto, lento y al centro, o falla; cómodo, aprieta a la esquina.
    const got = man || this.rally < 1 ? 0 : q.hq || 0, bs = 1 - (b.err || 0) / .75; if (!man && !lunge && kind !== 'serve') { const e = got - .32; if (!/lob|drop|pared|fuera/.test(kind)) T *= 1 + e * (e > 0 ? .7 : .35 + bs * .45); if (b.team && !b.boss && bs > .6) T *= 1 - (bs - .6) * .5 * (1 - got * .7); /* los mejores rivales aprietan de verdad */ x *= clamp(1 - Math.max(0, e) * 1.1, .3, 1); z *= 1 - Math.max(0, e) * .55; }
    let pow = ''; if (man && kind !== 'serve') { b.combo = perfect ? b.combo + 1 : 0; if (b.combo >= 3 && !sup && !/lob|drop|pared|fuera/.test(kind)) { b.combo = 0; pow = 'fuego'; T *= .74; spin = [.55, .88]; clear = Math.min(clear, .12); this.emit('fire', { id: b.id }); } }
    if (sup) { pow = b.kind; b.sup = false; if (pow === 'gorila') { T = Math.min(T, .62); z = -s * 7.4; spin = [.7, .9]; kind = 'super'; } if (pow === 'rana') { T = Math.min(T, b.pro > 1 ? .7 : .8); kind = 'super'; } if (pow === 'toro') { T = Math.max(.9, T); spin = [.62, .75]; kind = 'super'; } if (pow === 'camaleon') kind = 'super'; if (pow === 'hiena' || pow === 'cuervo') { kind = 'super'; T = clamp(T * .94, .72, 1.25); spin = [.72, .84]; } if (b.pro && /rana|toro|camaleon|hiena|cuervo/.test(pow)) T *= b.pro > 1 ? .76 : .84; }
    // Puntería: cuanto peor colocado, más se abre. Una persona puede pasarse de fuerza y tirarla fuera.
    const err = man ? this.spread(b, stretch, f, perfect) : ((6 - b.control) * .07 + stretch * .3 + (b.slow ? .3 : 0) - ch * .12) * (.55 + (b.err || 0)); x += (r() - .5) * 2 * err; z += (r() - .5) * 2.4 * err; b.perf = perfect ? 1 : 0; b.lastF = f; b.lastN = this.bounces; b.glass = this.walled ? 1 : 0; b.over = man && !lunge && f > 1 && !/pared|fuera|drop/.test(kind) ? 1 : 0;
    x = clamp(x, -W + (man ? .3 : .5), W - (man ? .3 : .5)); z = -s * clamp(Math.abs(z), 1.4, b.over ? 18 : L - .8);
    // Fallos de los rivales: más cuanto más forzados llegan y más rápida viene la bola.
    if (b.bot && kind !== 'serve' && r() < b.wild * .3 + (1 - .55 * bs - (b.team && !b.boss ? Math.max(0, bs - .6) * .6 : 0)) * (b.boss ? .6 : 1) * .5 * got ** 1.6) { if (r() < .5) z = -s * (L + 2 + r() * 2); else { z = -s * 1.2; T = .5; clear = -9; } }
    const g = Math.min(1, f), pace = pow ? 1 : /dive|heavy/.test(kind) ? .1 : man ? (kind === 'lob' ? (Math.abs(z) > 10.2 ? .5 : .1) : kind === 'drop' ? .5 : kind === 'pared' ? .3 + g * .2 : kind === 'fuera' ? .55 : kind === 'tray' ? (perfect ? .8 : g * .6) : perfect ? 1 : /smash|kick/.test(kind) ? .5 + g * .4 : g * .75) : (/lob|drop/.test(kind) ? .35 : kind === 'smash' ? .6 + bs * .3 : .25 + bs * .5) * (1 - got * .8); q.hq = kind === 'serve' ? .1 : this.worth(b, x, z, pace); if (b.pro > 1 && /camaleon|hiena|cuervo/.test(pow)) q.hq = Math.max(q.hq, .85); if (heavy && this.men[this.lastId] && this.men[this.lastId].pro > 1) b.stun = Math.max(b.stun, .6); // tercera forma: cuesta más devolverla
    const p0 = q.p.slice(), pared = kind === 'pared' && clear > 0; let { v, T: T1 } = pared ? rebote(p0, x, z, T, clear) : fuera && clear > 0 ? desde(p0, x, z, T) : solve(p0, x, z, Math.max(.36, T), clear);
    if (kind === 'kick' && Math.abs(x) > W * .42 && this.puerta) v = tres(p0, Math.sign(x), s) || v; // con efecto hacia un lado: bota y se va por encima de la valla
    this.launch(b, v, spin, kind, pow, perfect, man ? f : undefined); if (pow === 'cuervo') this.flock(p0, x, z, T1, clear);
  }
  /** Bandada: otras dos bolas iguales que salen a la vez hacia el resto del campo y se deshacen al botar. */
  flock(p, x, z, T, clear) { const l = [-4.2, 0, 4.2].sort((a, c) => Math.abs(a - x) - Math.abs(c - x)).slice(1); l.forEach((u, k) => { const { v } = solve(p, u + (this.rng() - .5) * 1.6, clamp(Math.abs(z) + (this.rng() - .5) * 3, 3, L - 1) * Math.sign(z), T * (.96 + k * .08), clear); this.fx.push({ type: 'deco', k, team: 1 - this.last, t: 4, x: p[0], y: p[1], z: p[2], vx: v[0], vy: v[1], vz: v[2] }); }); }
  launch(b, v, spin, kind, pow, perfect, f, sv) {
    const q = this.ball, sp = hyp(...v); if (this.fx.length) this.fx = this.fx.filter((f) => f.type !== 'deco'); Object.assign(q, { v, spin, held: 0, n: 0, cut: 0, big: pow === 'toro' ? 1 : 0, hid: pow === 'camaleon' ? 1 : 0, pow, team: b.team, out: false });
    this.last = b.team; this.lastId = b.id; if (!b.bot) this.sola = 0; this.bounces = 0; this.walled = false; this.rally++; if (this.rally > 1) this.serve = false; this.hitAt = this.t; this.path = predict(q); this.pathT = 0; b.stats.hit++; b.stats.best = Math.max(b.stats.best, sp); if (kind === 'smash' || kind === 'kick') b.stats.smash++;
    if (this.rule.type === 'rally' && !b.team) { this.count++; } if (this.rule.type === 'perf' && perfect && !b.team && !b.bot && kind !== 'serve') { this.count++; this.emit('goalN', { p: q.p.slice() }); } if (!b.id && kind !== 'serve') this.gain(perfect ? 25 : 10, q.p); const h = q.p; b.swing = { kind, side: h[0] >= b.x ? 1 : -1, y: h[1], p: h.slice() }; b.hitT = 0; b.want = ''; b.charge = 0; b.rest = kind === 'dive' ? .55 : /smash|kick/.test(kind) ? .26 : .14; this.give(b, perfect ? 17 : kind === 'serve' ? 4 : 10);
    this.emit('hit', { id: b.id, team: b.team, kind, pow, perfect, v: sp, p: h.slice(), f, sv }); if (/rally|perf/.test(this.rule.type) && this.count >= this.goal) this.finish(1);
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
    const q = this.ball, r = this.rng; if (!this.gym) { const d = dt * this.ritmo, u = (v, [a, z]) => (v - a) / (z - a); this.viva += d; this.sola += d; this.cans = clamp(Math.max(u(this.sola, SOLO), u(this.viva, LARGO)), 0, 1); if (this.viva > FIN && !this.fuse) { this.fuse = this.fuse0 = MECHA; this.emit('mecha', { p: q.p.slice() }); } }
    for (const b of this.men) if (b.szT > 0 && (b.szT -= dt) <= 0) { this.resize(b, b.sz0); this.emit('back', { id: b.id }); }
    // Plátanos y cocos
    for (const h of this.haz) { h.t -= dt; if (h.k === 'bola') { if (h.w > 0) h.w -= dt; else h.x += h.v * dt; if (h.x * h.v > (W + 1.2) * Math.abs(h.v)) h.t = 0; if (h.w <= 0) for (const b of this.men) if (h.t > 0 && b.y < .6 && b.stun <= 0 && hyp(b.x - h.x, b.z - h.z) < .95) { h.t = 0; b.stun = b.boss ? .3 : .85; b.slip = b.boss ? 0 : .85; b.want = ''; this.emit('crash', { id: b.id, p: [h.x, .6, h.z] }); } } else if (h.k === 'ban') { for (const b of this.men) if (h.t > 0 && b.team === h.team && b.y < .2 && b.slip <= 0 && hyp(b.x - h.x, b.z - h.z) < .55) { h.t = 0; b.stun = .85; b.slip = .85; b.want = ''; this.emit('slip', { id: b.id }); } } else if (h.t <= 0) { this.emit('coco', { p: [h.x, .2, h.z] }); for (const b of this.men) if (b.team === h.team && hyp(b.x - h.x, b.z - h.z) < 1.15) { b.stun = b.boss ? .4 : .9; b.want = ''; this.emit('bonk', { id: b.id }); } } }
    if (this.gim) this.place(dt);
    if (this.haz.length) this.haz = this.haz.filter((h) => h.t > 0);
    if (this.rainOn > 0) this.rainOn -= dt; if ((this.mut === 'coco' || this.rainOn > 0) && (this.rain -= dt) <= 0) { const l = this.rainOn > 0 ? this.men.filter((b) => b.team === this.rainTeam) : this.men, b = l[Math.floor(r() * l.length)]; this.rain = this.rainOn > 0 ? .55 : 1.1 + r() * .6; this.drop(b.team, b.x + b.vx * .5 + (r() - .5) * 2.4, b.z + (r() - .5) * 2.4); }
    // El jefe tira cosas al campo de quien juega
    if (this.rule.type === 'boss' && (this.atk -= dt) <= 0) { const boss = this.men.find((b) => b.boss); this.atk = 4.6 - (1 - this.hp[1] / this.rule.hp) * 1.8 + r(); this.emit('atk', { id: boss.id }); for (const b of this.men) if (!b.team) for (let i = 0; i < 2; i++) this.drop(0, b.x + (r() - .5) * (i ? 6 : 1.6), b.z + (r() - .5) * (i ? 5 : 1.6), 1.2 + i * .35); }
    // Bomba: explota en el campo en el que esté
    if (this.fuse > 0 && (this.fuse -= dt * this.ritmo) <= 0) { const t = q.p[2] > 0 ? 0 : 1; this.fuse = 0; this.emit('boom', { p: q.p.slice(), team: t }); for (const b of this.men) if (b.team === t) b.stun = 1; this.point(1 - t, 'boom'); return; }
    // Monedas y globos
    if (this.rule.type === 'coins') { while (this.coins.length < 3) { let c, n = 0; do c = { x: (r() - .5) * 11, z: 1.6 + r() * 9.4, t: 0 }; while (n++ < 12 && (hyp(c.x - this.men[0].x, c.z - this.men[0].z) < 3.4 || this.coins.some((k) => hyp(k.x - c.x, k.z - c.z) < 2.5))); this.coins.push(c); } for (const c of this.coins) { c.t += dt; if (c.t > .3) for (const b of this.men) if (!b.team && !c.got && hyp(b.x - c.x, b.z - c.z) < .85) { c.got = 1; this.score(c, 'coin', [c.x, .8, c.z]); } } this.coins = this.coins.filter((c) => !c.got); }
    if (this.rule.type === 'target') { while (this.tgts.length < 4) { const x = (r() - .5) * 10; this.tgts.push({ x, x0: x, y: .9 + r() * 1.5, z: -3 - r() * 7.5, c: Math.floor(r() * 5), s: r() * 6, t: 0 }); } for (const g of this.tgts) { g.t += dt; if (this.rule.move) g.x = clamp(g.x0 + Math.sin(g.t * 1.1 + g.s) * 1.6, -W + .7, W - .7); if (this.last === 0 && g.t > .3 && hyp(q.p[0] - g.x, q.p[1] - g.y, q.p[2] - g.z) < (this.men[this.lastId].perf && !this.men[this.lastId].bot ? 1.8 : 1.15)) { g.got = 1; this.score(g, 'popped', [g.x, g.y, g.z]); } } this.tgts = this.tgts.filter((g) => !g.got); }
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
    if (this.gim === 'cinta') for (const g of this.gz) if ((g.w -= dt) <= 0) { g.v = -g.v; g.w = 4.6 + r() * 3; g.s = 0; this.emit('belt', { p: [0, .1, g.z] }); }
    if (this.gim === 'torb') { const g = this.gz[0]; g.x = Math.sin(this.t * .55 + g.f) * 4.4; g.z = Math.sin(this.t * .83 + g.f * 2) * 1.9; // coge la bola, la sube y la suelta más allá
      if (g.s > .9 && this.bounces === 0 && this.last >= 0 && q.p[1] < 3.3 && hyp(q.p[0] - g.x, q.p[2] - g.z) < .85) { g.s = 0; const s = -side(this.last), { v } = solve(q.p, (r() - .5) * 10, s * (4.6 + r() * 6), 1.62, 1.3); q.v = v; q.spin = [.72, .8]; this.redo(); this.give(this.men[this.lastId], 10); this.emit('twist', { id: this.lastId, p: q.p.slice() }); if (!this.last) this.gain(30, q.p); } }
    if (this.gim === 'tren') { const g = this.gz[0], w0 = g.w; g.w -= dt; if (w0 > 1.3 && g.w <= 1.3) this.emit('horn', { p: [g.x * W, 1.5, 0] }); if (w0 > 0 && g.w <= 0) this.emit('train', { p: [g.x * W, 1.5, 0] }); if (g.w <= -2.4) { g.x = r() < .5 ? 1 : -1; g.w = 5.5 + r() * 4; } // el aire que arrastra tira de todo hacia su lado
      if (g.w < 0 && this.last >= 0 && !q.out) { q.v[0] += g.x * 4.6 * dt; if ((this.air += dt) > .05) { this.air = 0; this.redo(); } } }
    if (this.gim === 'luz') { const g = this.gz[0], w0 = g.w; g.w -= dt; if (w0 > .9 && g.w <= .9) this.emit('flick', {}); if (w0 > 0 && g.w <= 0) this.emit('dark', { on: 1 }); if (g.w <= -3.4) { g.w = 5 + r() * 4; this.emit('dark', { on: 0 }); } }
  }
  /** ¿Se ha ido la luz? */
  get dark() { return this.gim === 'luz' && !!this.gz[0] && this.gz[0].w <= 0; }
  soaked(b) { const w = this.wave; return !!w && w.t > 1.1 && b.y < .5 && Math.abs(b.x - w.x) < 1.05; }
  redo() { this.path = predict(this.ball, this.bounces); this.pathT = this.t - this.hitAt; }
  /** Contrarreloj: suma puntos, multiplicados por los tantos seguidos que lleva quien juega. */
  gain(n, p) { if (this.rule.type !== 'score' || this.over) return; const k = Math.round(n * this.mult / 5) * 5; this.count += k; this.emit('sc', { n: k, p: p.slice(), m: this.mult }); }
  score(o, type, p) { this.count++; this.emit(type, { p, c: o.c }); if (this.count >= this.goal) this.finish(1); }
  /** Acaba un reto que no va a puntos. */
  finish(ok) { if (this.over) return; this.over = true; this.win = ok ? 0 : 1; this.phase = 'point'; this.phaseT = 1.9; this.longest = Math.max(this.longest, this.rally); this.men.forEach((k) => { k.mood = k.team === this.win ? 1 : -1; }); this.emit('point', { team: this.win, why: ok && this.rule.type !== 'score' ? 'goal' : 'time', id: -1, by: -1, rally: this.rally, game: false, end: true, p: this.ball.p.slice() }); }

  // ---------- Poderes ----------
  power(b) {
    if (b.energy < 100 || b.sup) return false; if (this.phase !== 'play') { b.pide = /serve|point/.test(this.phase); return false; } /* pedido entre puntos: sale en cuanto se saca */ b.pide = false; b.energy = 0; b.stats.pow++; const foes = this.men.filter((k) => k.team !== b.team), t = POWER_T[b.kind]; this.emit('power', { id: b.id, team: b.team, kind: b.kind });
    if (NEXT[b.kind]) b.sup = true;
    else if (b.kind === 'zorro') b.fast = t * (b.pro ? 1.45 : 1);
    else if (b.kind === 'pulpo') for (const k of [...foes, null, ...(b.pro > 1 ? [null, null] : [])]) this.fx.push({ type: 'ink', team: 1 - b.team, t: t * (b.pro > 1 ? 1.3 : 1), x: k ? clamp(k.x + (this.rng() - .5) * 2, -W + 1.4, W - 1.4) : (this.rng() - .5) * 7, z: k ? clamp(k.z, -L + 1.6, L - 1.6) : -side(b.team) * (b.pro > 1 ? 3 + this.rng() * 6 : 7), r: b.pro ? 2.35 : 1.9 });
    else if (b.kind === 'cocodrilo') this.fx.push({ type: 'shell', team: b.team, id: b.id, t, x: 0, z: 0, n: b.pro > 1 ? 2 : 1 });
    else if (b.kind === 'tiburon') this.fx.push({ type: 'vortex', team: 1 - b.team, t: t * (b.pro ? 1.4 : 1), x: 0, z: -side(b.team) * 6.8, r: b.pro > 1 ? 9 : 6.4 });
    else { this.fx.push({ type: b.kind === 'elefante' ? 'wind' : 'ice', team: 1 - b.team, t: t * (b.pro ? 1.4 : 1), x: 0, z: 0, r: b.pro > 1 ? 1 : 0 }); if (b.kind === 'lobo' && b.pro > 1) for (const k of foes) k.stun = Math.max(k.stun, .6); }
    return true;
  }

  // ---------- Movimiento ----------
  move(b, inp, dt) {
    b.hitT += dt; b.rest = Math.max(0, b.rest - dt); b.fast = Math.max(0, b.fast - dt); b.stun = Math.max(0, b.stun - dt); b.slip = Math.max(0, b.slip - dt); const s = side(b.team); let mx = inp.mx || 0, mz = inp.mz || 0; const l = hyp(mx, mz); if (l > 1) { mx /= l; mz /= l; } b.ax = inp.ax === undefined ? mx : inp.ax; b.az = inp.az === undefined ? mz : inp.az; b.mx = mx; b.mz = mz;
    b.slow = this.fx.some((f) => f.type === 'ink' && f.team === b.team && hyp(b.x - f.x, b.z - f.z) < f.r) ? 1 : 0; const ice = this.mut === 'ice' || b.slip > 0 || this.fx.some((f) => f.type === 'ice' && f.team === b.team), wind = this.fx.find((f) => f.type === 'wind' && f.team === b.team);
    const free = this.phase === 'play' || this.phase === 'point';
    if ((inp.power && !b.prev.power) || (b.pide && this.phase === 'play')) this.power(b); b.prev.power = !!inp.power;
    // Botones: se puede mantener para cargar; al soltar queda un momento en espera.
    const air = this.phase === 'serve' && this.toss >= 0 && b.id === this.serverId; if (air) for (const k of KEYS) { // el segundo toque pega; y quien prefiera mantener y soltar, también puede
      const on = !!inp[k], now = inp.st > 0 ? clamp(inp.st, 1e-3, TOSS.end) : this.toss; if (on && !b.prev[k]) { this.tap = now; b.want = k; this.hand = ''; } else if (!on && b.prev[k] && this.hand === k) { this.hand = ''; if (now >= TOSS.hold) this.tap = now; } b.prev[k] = on; }
    else { const sigue = !!b.want && b.prev[b.want] && !inp[b.want]; for (const k of KEYS) { if (inp[k] && !b.prev[k] && b.stun <= 0) { b.want = k; b.wantT = 0; if (!sigue) b.charge = 0; } if (!inp[k] && b.prev[k] && b.want === k) b.wantT = 1e-3; b.prev[k] = !!inp[k]; } } // pasar de un golpe a otro sin soltar conserva la fuerza
    if (b.want && !air) { const held = b.prev[b.want]; if (held || b.bot) b.charge += dt; if (inp.ch !== undefined) b.charge = clamp(inp.ch, 0, 2); if (held) b.flat = !!inp.flat; if (!held && (b.wantT += dt) > (b.bot ? .5 : 1)) { b.want = ''; b.charge = 0; } }
    if (this.phase === 'serve') { if (b.id === this.serverId && !air) { b.x = clamp(b.x + mx * 3 * dt, Math.sign(b.x) > 0 ? .7 : -W + .8, Math.sign(b.x) > 0 ? W - .8 : -.7); } return; }
    let sp = b.speed * (b.fast > 0 ? 1.75 : 1) * (b.slow ? .42 : 1) * (b.want && b.charge > .1 ? .8 : 1) * (b.rest > 0 ? .35 : 1) * (this.phase === 'point' ? .35 : 1); if (b.stun > 0 || !free) sp = 0; const wet = this.wave && this.soaked(b); if (wet) sp *= .55;
    let tx = mx * sp, tz = mz * sp; const x0 = b.x;
    if (b.dive > 0) { b.dive -= dt; tx = b.diveD[0]; tz = b.diveD[1]; b.vx = tx; b.vz = tz; } else { const a = (b.slip > 0 ? 5 : ice ? (this.mut === 'ice' ? 13 : 5) : b.y > 0 ? 14 : 52) * dt, dx = tx - b.vx, dz = tz - b.vz, d = hyp(dx, dz); if (d <= a) { b.vx = tx; b.vz = tz; } else { b.vx += dx / d * a; b.vz += dz / d * a; } }
    if (wind) b.vz += s * (wind.r ? 42 : 30) * dt * (b.kind === 'elefante' ? .4 : 1);
    if (wet) b.x += this.wave.d * 2.7 * dt; this.drag(b, dt); b.x += b.vx * dt; b.z += b.vz * dt; if (b.y > 0 || b.vy > 0) { b.vy -= (this.mut === 'moon' ? 10 : 17) * dt; b.y = Math.max(0, b.y + b.vy * dt); if (b.y === 0) { b.vy = 0; this.emit('land', { id: b.id }); } }
    this.muro(b, x0, mx, s, dt); const z = clamp(b.z * s, .55, L - .45); if (z !== b.z * s && ice) b.vz *= -.4; b.z = z * s;
    const v = hyp(b.vx, b.vz); b.run = v; if (free && this.phase === 'play') this.reachBall(b, dt);
  }
  /** ¿Se puede salir a por la bola en este partido? En el metro no (cerrada): por fuera están las vías. */
  get puerta() { return !this.gym && !this.cerrada && this.gim !== 'tren'; }
  /** Paredes de los lados y puertas. Solo se sale cuando la bola está fuera y es tuya; empujando contra la valla se resbala hacia la puerta. */
  muro(b, x0, mx, s, dt) {
    const a = W - .45, c = W + .45, X = Math.abs(b.x), era = Math.abs(x0), sx = Math.sign(b.x) || 1, Z = b.z * s, hueco = Z > DOOR[0] && Z < DOOR[1], abre = era > a || (this.ball.out === 2 && this.last !== b.team && b.x * this.ball.p[0] > 0 && !b.boss);
    if (!abre) { b.x = clamp(b.x, -a, a); return; } const va = (d) => { const m = (DOOR[0] + DOOR[1]) / 2 - Z; if (mx * sx * d > .15) b.z += s * Math.sign(m) * Math.min(Math.abs(m), b.speed * .9 * dt); };
    if (!hueco && X > a && era <= a) { b.x = sx * a; va(1); } else if (!hueco && X < c && era >= c) { b.x = sx * c; va(-1); } else if (!hueco && X > a && X < c) b.z = s * clamp(Z, DOOR[0], DOOR[1]);
    b.x = clamp(b.x, -W - OUTW, W + OUTW);
  }
  /** Lo que arrastra a un personaje sin que él quiera: el remolino, la cinta y el tren. */
  drag(b, dt) {
    for (const f of this.fx) if (f.type === 'vortex' && f.team === b.team) { const X = f.x - b.x, Z = f.z - b.z, d = hyp(X, Z) || 1, k = clamp(1.25 - d / f.r, .25, 1) * (b.kind === 'tiburon' ? .4 : 1) * Math.min(1, d) * dt; b.x += (X / d * 3.5 - Z / d * 1.7) * k; b.z += (Z / d * 3.5 + X / d * 1.7) * k; }
    if (this.gim === 'cinta' && b.y < .1) for (const g of this.gz) if (Math.abs(b.z - g.z) < 1.05) b.x += g.v * 2.7 * dt; if (this.gim === 'tren' && this.gz[0] && this.gz[0].w < 0) b.x += this.gz[0].x * 1.7 * dt;
  }
  /** ¿Va a tener una bola más cómoda dentro de un momento, después del bote? */
  later(b, pts, i0) { const s = side(b.team); for (let i = i0 + 9; i < Math.min(pts.length, i0 + 100); i += 3) { const o = pts[i]; if (o.n !== 1) continue; if (o.p[2] * s < .3) return false; if (o.p[1] > .4 && o.p[1] < 1.9 && hyp(o.p[0] - b.x, o.p[2] - b.z) < b.reach * .7 + b.speed * .72 * (i - i0) / 60) return true; } return false; }
  /** ¿Volverá del cristal a buena altura y cerca? */
  back(b, pts, i0) { const s = side(b.team); for (let i = i0 + 4; i < Math.min(pts.length, i0 + 90); i += 3) { const o = pts[i]; if (o.n === 1 && o.v[2] * s < 0 && o.p[1] > .4 && o.p[1] < 1.9 && hyp(o.p[0] - b.x, o.p[2] - b.z) < b.reach * .7 + b.speed * .72 * (i - i0) / 60) return true; } return false; }
  /** ¿Va a pasar una bola alta a la que llegue? */
  tall(b, pts, i0) { const s = side(b.team); for (let i = i0; i < Math.min(pts.length, i0 + 66); i += 3) { const o = pts[i]; if (o.n > 1 || o.p[2] * s < .2) return false; if (o.p[1] > 2.05 && o.p[1] < b.jump + 1.05 && hyp(o.p[0] - b.x, o.p[2] - b.z) < b.reach * .75 + b.speed * .7 * (i - i0) / 60) return true; } return false; }
  /** Busca el momento bueno para golpear, y salta o se tira si hace falta. */
  reachBall(b) {
    if (!b.want || b.stun > 0 || b.rest > .2 || !this.can(b.team)) return; const q = this.ball, s = side(b.team), pts = this.path && this.path.pts; if (!pts) return;
    const now = this.t - this.hitAt, i0 = Math.max(0, Math.round((now - this.pathT) * 60)); const cz = b.z - s * .35;
    if (b.sup && b.kind === 'rana') { const d = hyp(q.p[0] - b.x, q.p[2] - b.z); if (d < [6.6, 9, 12][b.pro] && (this.bounces > 0 || d < 4)) { this.emit('tongue', { id: b.id, p: q.p.slice() }); this.shoot(b, { d: 0 }); } return; }
    const top = 1.75 * (b.sz > 1 ? 1 + (b.sz - 1) * .7 : .6 + b.sz * .4), dist = (p, y = b.y) => { const h = p[1] - y, up = h > top ? h - top : h < .35 ? (.35 - h) * .5 : 0; return hyp(p[0] - b.x, p[2] - cz, up * 1.2); };
    // Remate: espera a la bola alta. Si no va a venir ninguna, le da a la que haya.
    const rem = b.want === 'smash' && !b.bot; if (rem && q.p[1] <= 1.95 && this.tall(b, pts, i0)) return;
    // Salto: si la bola va a pasar alta y cerca. Una persona solo salta con Remate.
    if ((rem || (b.bot && b.want === 'hit')) && b.y === 0 && b.vy === 0 && b.dive <= 0) for (let i = i0 + 5; i < Math.min(pts.length, i0 + 17); i++) {
      const p = pts[i].p; if (p[1] < 2.05 || p[1] > b.jump + 1.05 || p[2] * s < 0) continue; if (hyp(p[0] - b.x - b.vx * .15, p[2] - cz - b.vz * .15) > b.reach * .8) continue;
      const t = (i - i0) / 60, h = clamp(p[1] - 1.75, .15, 2); if (pts[i].v[1] > 1.5 && p[1] < 2.6) continue; b.vy = Math.min(8.2, h / t + 8.5 * t); this.emit('jump', { id: b.id }); break;
    }
    const wait = !b.bot && !rem && this.later(b, pts, i0); if (wait && this.bounces === 0 && b.prev[b.want] && Math.abs(b.z) > 4.6 && q.p[1] < 1.9 && !b.flat && this.force(b) < this.sweet(b)) return; // con el botón apretado espera a la bola buena, salvo que ya haya elegido la fuerza
    if (!b.bot && !rem && this.bounces === 1 && !this.walled && q.v[2] * s > 0 && (b.prev[b.want] ? (!b.flat && this.force(b) < this.sweet(b)) || (this.gym && this.gym.want === 'wall') : this.gym && this.gym.want === 'wall' && L - RB - q.p[2] * s < q.v[2] * s * .24) && this.back(b, pts, i0)) return; // y deja que pegue en el cristal si aún le falta fuerza
    const d = dist(q.p), nx = pts[i0 + 1], dn = nx ? dist(nx.p, Math.max(0, b.y + b.vy / 60)) : 9;
    if (d < b.reach && (dn >= d - .004 || d < .42 || (rem && q.p[1] > 1.95 && nx && nx.p[1] <= 1.97))) { // el mejor instante es el de mayor cercanía
      if (q.p[1] > 1.95 && b.y === 0 && b.want !== 'lob' && b.vy <= 0 && q.v[1] > 0) return; this.shoot(b, { d, dive: b.dive > 0 }); return;
    }
    // Plancha: la bola se escapa por poco. Sin ayudas, solo si la persona corre hacia ella.
    if (b.dive <= 0 && b.y === 0 && !wait && !rem) { let m = 99, bi = 0; for (let i = i0; i < Math.min(pts.length, i0 + 26); i++) { if (pts[i].p[2] * s < 0 || pts[i].n > 1) break; const e = dist(pts[i].p); if (e < m) { m = e; bi = i; } } const t = (bi - i0) / 60;
      if (m < 90 && t > .05 && t < .3 && bi < i0 + 25) { const p = pts[bi].p, dx = p[0] - b.x, dz = p[2] - cz, l = hyp(dx, dz), reachable = b.reach * .85 + b.run * t; if (l > reachable && l < b.reach + 2.5 && p[1] < 1.9 && (!this.pure || b.bot || b.mx * dx + b.mz * dz > .4 * l)) { const k = Math.min(13, l / Math.max(.12, t)); b.dive = Math.max(t, .16) + .04; b.diveD = [dx / l * k, dz / l * k]; this.emit('dive', { id: b.id }); } }
    }
  }

  // ---------- Árbitro ----------
  point(team, why) {
    if (this.phase !== 'play') return; if (this.gym) return this.drill(null, why); const b = this.men[this.lastId], R = this.rule.type, hard = team === 0 && (this.x2 > 1 || why === 'boom' || why === 'over' || (b && b.team === 0 && (this.ball.pow || /smash|kick|super/.test((b.swing || {}).kind)))) ? 2 : 1; this.fuse = 0; this.longest = Math.max(this.longest, this.rally); this.played++; const ace = !!b && ((this.rally === 1 && b.team === team) || (this.rally === 2 && b.team !== team)) ? 1 : 0; /* saque ganador: no lo devuelven */ if (b) { if (b.team === team) b.stats.win++; else b.stats.fail++; } if (ace) { const k = this.men[this.serverId]; k.stats.ace = (k.stats.ace | 0) + 1; }
    this.men.forEach((k) => { k.mood = k.team === team ? 1 : -1; k.sup = false; this.give(k, k.team === team ? 6 : 16); }); let game = false, end = false, val = 1; this.phase = 'point'; this.won = team;
    if (R === 'sets') { this.pts[team]++; if (this.pts[team] >= 4) { game = true; this.games[team]++; this.pts = [0, 0]; } this.phaseT = game ? 2.8 : 2.1; end = this.games[team] >= this.need; }
    else { this.phaseT = this.many ? 1.05 : 2; /* da tiempo a leer de quién es el punto y por qué */ if (R === 'points') { val = this.x2; this.pts[team] += val; end = this.pts[team] >= this.rule.to; } else if (R === 'boss') { val = team ? 1 : hard; this.hp[1 - team] = Math.max(0, this.hp[1 - team] - val); end = this.hp[1 - team] <= 0; } else if (R === 'rally' && team) { this.hp[0]--; end = this.hp[0] <= 0; } else if (R === 'streak') { this.count = team ? 0 : this.count + 1; end = this.count >= this.goal; } else if (R === 'paint' && team) { const l = this.tiles.map((v, i) => (v ? i : -1)).filter((i) => i >= 0); if (l.length) { const i = l[Math.floor(this.rng() * l.length)]; this.tiles[i] = 0; this.count--; this.emit('wash', { i }); } } else if (R === 'score') { if (team) this.mult = 1; else { this.gain(100 + 10 * Math.min(20, this.rally) + (why === 'over' || why === 'back' ? 100 : hard > 1 ? 50 : 0), this.ball.p); this.mult = Math.min(5, this.mult + 1); } if (this.lastBall) { end = true; team = 0; } } }
    if (end) this.win = team;
    this.emit('point', { team, why, id: b ? b.id : -1, by: b ? b.team : -1, rally: this.rally, game, end, val, p: this.ball.p.slice(), long: b && b.over && /glass|out/.test(why) ? 1 : 0, ace }); if (end) { this.over = true; this.phaseT = R === 'sets' ? 3 : 2.4; } this.newGame = R === 'sets' ? game : this.many || this.played % 2 === 0;
  }
  touch(ev) {
    const q = this.ball, lt = this.last, sd = q.p[2] > 0 ? 0 : 1; // campo en el que está la bola
    if (ev === 'net' || ev === 'cord') { this.redo(); this.emit(ev, { p: q.p.slice() }); return; }
    if (ev === 'out' && this.phase === 'play' && this.bounces === 1 && sd !== lt && Math.abs(q.p[0]) > W && this.puerta) return this.salta(sd);
    if (ev === 'floor' && q.out === 2) { if (this.phase === 'play') { this.emit('over', { p: q.p.slice() }); this.point(lt, 'over'); } return; }
    if (ev === 'out') { this.emit('over', { p: q.p.slice() }); if (this.bounces) this.point(lt, 'over'); else this.point(1 - lt, 'out'); return; }
    if (ev === 'wall') { this.emit('wall', { p: q.p.slice(), v: hyp(...q.v) }); if (sd !== lt) { if (this.bounces === 0) this.point(1 - lt, 'glass'); else this.walled = true; } return; }
    this.bounces++; this.emit('bounce', { p: q.p.slice(), v: Math.abs(q.v[1]), n: this.bounces, side: sd });
    if (q.pow === 'gorila' && this.bounces === 1) { q.pow = ''; this.emit('quake', { p: q.p.slice() }); for (const k of this.men) if (k.team !== lt && k.y < .3 && hyp(k.x - q.p[0], k.z - q.p[2]) < [4.3, 6, 7.5][this.men[this.lastId].pro]) { k.stun = [.55, .85, 1.15][this.men[this.lastId].pro]; k.want = ''; } }
    if (this.phase !== 'play') return;
    if (this.bounces === 1) { if (sd !== lt) this.place1(q.p); if (sd === lt) this.point(1 - lt, 'net'); else if (this.gym) { if (!lt) this.drill(q.p); } else if (this.gim === 'seta') { const g = this.gz.find((k) => hyp(k.x - q.p[0], k.z - q.p[2]) < 1); if (g) { g.s = 0; const u = Math.sqrt(2 * G * 2.7); q.v = [q.v[0] * .5, u, q.v[2] * .5]; this.redo(); this.emit('boing', { id: -1, p: [g.x, .5, g.z] }); } } else if (this.gim === 'cinta') { const g = this.gz.find((k) => Math.abs(k.z - q.p[2]) < 1.05); if (g) { q.v = [q.v[0] + g.v * 3.4, q.v[1], q.v[2]]; this.redo(); } } if (sd !== lt && this.tiles && !lt && this.phase === 'play') { const i = tileOf(q.p[0], q.p[2]); if (!this.tiles[i]) { this.tiles[i] = 1; this.count++; this.emit('paint', { i, p: q.p.slice() }); if (this.count >= this.goal) this.finish(1); } } }
    else { const f = sd !== lt && this.fx.find((k) => k.type === 'shell' && k.team === sd); if (f) this.saved(f); else this.point(lt, sd === lt ? 'back' : 'double'); }
  }
  /** La bola se va por un lado: da en lo alto de la valla, sube y cae fuera. Hasta que bote ahí, se puede salir por la puerta a por ella. */
  salta(sd) {
    const q = this.ball, s = side(sd), sx = Math.sign(q.p[0]), p = q.p, x = sx * (W + 1.5 + this.rng() * 1.2), z = s * clamp(Math.abs(p[2]) - 1.2, 3, 7.2), T = 2.05 * Math.sqrt(11 / G);
    q.v = [(x - p[0]) / T, (RB - p[1]) / T + G * T / 2, (z - p[2]) / T]; q.out = 2; q.spin = [.5, .6]; this.redo(); this.emit('fuera', { p: p.slice(), team: sd, x, z });
  }
  /** Coraza: la bola que ya estaba perdida vuelve sola. */
  saved(f) { const q = this.ball, b = this.men[f.id], s = side(b.team), p = q.p.slice(), foes = this.men.filter((k) => k.team !== b.team); if (f.n > 1) f.n--; else f.t = 0; const x = clamp(-foes.reduce((a, k) => a + k.x, 0) / foes.length * 1.4, -4.6, 4.6), { v } = b.pro ? solve(p, x, -s * 10.6, 1.05, .25) : solve(p, x, -s * 10.4, 1.75, 1.3); q.hq = .3; this.emit('shell', { id: b.id, p }); const w = b.want, c = b.charge; this.launch(b, v, [.72, .76], 'shell', '', false); b.want = w; b.charge = c; b.rest = 0; }
  /** Una bola bien puesta (en la esquina o lejos de todos los rivales) da un poco de poder. */
  place1(p) { const b = this.men[this.lastId]; if (!b || b.bot || this.gym || this.rally < 2) return; const foes = this.men.filter((k) => k.team !== b.team), far = foes.every((k) => hyp(k.x - p[0], k.z - p[2]) > 4.6), k = Math.abs(p[0]) > W - 2 && Math.abs(p[2]) > L - 3.8 ? 'corner' : far ? 'gap' : ''; if (!k) return; this.give(b, 6); this.emit('edge', { id: b.id, k, p: p.slice() }); }

  // ---------- Entreno ----------
  /** Prepara la bola siguiente: dónde la pone el entrenador y a dónde hay que mandarla. */
  feed() {
    const g = this.gym, r = this.rule.dice || this.rng, [b, c] = this.men, st = this.rule.steps && this.rule.steps[g.i]; g.sac = !!st && st.k === 'sac'; Object.assign(b, { x: g.sac ? 3 : 0, z: g.sac ? 10 : 9.4 }); Object.assign(c, { x: g.sac ? -3.5 : 0, z: -10.6 }); if (g.sac) this.boxX = -1; b.energy = st && st.k === 'pow' ? 100 : 0; b.sup = false; g.used = b.stats.pow;
    const D = DRILLS[this.rule.pack]; g.want = D ? D.want : ''; this.walled = false;
    if (D) { const n = Math.min(1, g.ball / (this.rule.balls - 1)), l = g.last || 0; let s = r() < .5 ? -1 : 1; if (Math.abs(l + s) > 2) s = -s; g.last = Math.sign(l) === s ? l + s : s; b.z = D.z0; b.energy = 0; if (D.sac) { g.sac = true; this.boxX = -1; b.x = 3; c.x = -3.5; } g.f = D.feed(r, n); g.zone = D.zone(r, n, s, g.ball); return; }
    g.f = null; if (st && st.k === 'smash') { b.z = DRILLS.remate.z0; g.want = 'high'; g.f = DRILLS.remate.feed(r, 0); } if (st && st.k === 'pared') { b.z = 11.4; g.want = 'pared'; g.f = { x: 0, z: 9.4, T: 1.35, clear: .5 }; }
    if (this.rule.steps) { this.pure = st && st.k === 'run' ? 1 : 0; if (this.pure) { g.x = (g.n % 2 ? 1 : -1) * (2.6 + r()); g.zone = ZONES.run; return; } g.x = (r() - .5) * 3; g.zone = st ? ZONES[st.k] : null; return; }
    const n = Math.min(1, g.ball / 12); g.x = (r() - .5) * (3 + n * 6); let z, i = 0; do z = { x: (r() - .5) * 9.6, z: -(3 + r() * 8.8) }; while (g.zone && hyp(z.x - g.zone.x, z.z - g.zone.z) < 3.6 && i++ < 12); g.zone = { ...z, r: 2.2 - n * 1.05, gold: g.ball % 5 === 4 };
  }
  /** Mira si la bola ha ido a donde se pedía. Sin p, no ha llegado al otro campo. */
  drill(p, why = '') {
    const g = this.gym, b = this.men[0], S0 = this.rule.steps, z = g.zone, was = g.i; let ok = false, n = 0, end = false, next = false;
    if (S0) { const st = S0[g.i], f = b.lastF || 0; ok = !!p && (st.k === 'golpe' ? true : st.k === 'lob' || st.k === 'pared' ? (b.swing || {}).kind === st.k : st.k === 'perf' ? !!b.perf : st.k === 'pow' ? b.stats.pow > g.used : st.k === 'smash' ? /smash|kick/.test((b.swing || {}).kind) : st.k === 'sac' ? Math.abs(b.lastS) < .5 : Math.abs(p[0] - z.x) < z.w && Math.abs(p[2] - z.z) < z.h); if (!ok && p) why = st.k === 'perf' ? (f > 1 ? 'over' : f < this.sweet(b) ? 'weak' : 'late') : st.k === 'pow' ? 'pow' : st.k === 'smash' ? low(b) : st.k === 'lob' ? 'boton' : st.k === 'pared' ? 'rem' : st.k === 'sac' ? (b.lastS < 0 ? 'soon' : 'slow') : Math.abs(p[2] - z.z) < z.h ? 'side' : Math.abs(p[2]) > Math.abs(z.z) ? 'far' : 'near'; else if (!ok) why = /glass|out/.test(why) ? 'over' : 'miss'; g.tries = ok ? 0 : g.tries + 1; if (ok) { g.n++; this.count++; } if (g.n >= st.n || g.tries >= 3) { if (!ok) this.count += st.n - g.n; g.n = g.tries = 0; g.i++; next = true; } end = g.i >= S0.length; }
    else if (g.f) {
      const k = (b.swing || {}).kind || '', f = b.lastF || 0, how = { saque: Math.abs(b.lastS || 0) < .5 ? '' : b.lastS < 0 ? 'soon' : 'slow', volea: b.lastN === 0 ? '' : 'bote', remate: /smash|kick|super/.test(k) ? '' : low(b), globo: /lob|drop/.test(k) ? '' : 'boton', cristal: b.glass ? '' : 'pronto', fuego: b.perf ? '' : f > 1 ? 'over' : f < this.sweet(b) ? 'weak' : 'late' }[this.rule.pack];
      if (!p) why = /glass|out/.test(why) ? 'over' : 'miss'; else if (how) why = how; else if (z && (Math.abs(p[0] - z.x) > z.w || (Math.abs(p[2] - z.z) > z.h && k !== 'kick'))) why = Math.abs(p[0] - z.x) > z.w ? 'side' : p[2] > z.z ? 'near' : 'far'; else { ok = true; why = ''; }
      if (ok) { this.count++; g.combo++; } else g.combo = 0; g.ball++; end = g.ball >= this.rule.balls;
    } else { if (p) { const d = hyp(p[0] - z.x, p[2] - z.z) / z.r; n = d < .38 ? 100 : d < .72 ? 60 : d < 1 ? 30 : 0; } ok = n > 0; if (ok) { g.combo++; n = n * (z.gold ? 2 : 1) + (b.perf ? 20 : 0); n *= Math.min(5, 1 + Math.floor(g.combo / 3)); this.count += n; } else { g.combo = 0; why = p ? (Math.abs(p[2] - z.z) < Math.abs(p[0] - z.x) ? 'aim' : p[2] > z.z ? 'near' : 'far') : /glass|out/.test(why) ? 'over' : 'miss'; } g.ball++; end = g.ball >= this.rule.balls; }
    this.phase = 'point'; this.phaseT = end ? 1.5 : ok ? .55 : .85; this.played++; this.newGame = false; b.mood = ok ? 1 : 0; if (this.rule.pack !== 'fuego' || !ok) b.combo = 0; if (end) { this.over = true; this.win = 0; } this.emit('gym', { ok, why, n, k: S0 ? S0[was].k : this.rule.pack || 'ring', next, end, combo: g.combo, p: (p || this.ball.p).slice() });
  }
  /** Quiebro: nada más pasar la red, la bola cambia de lado. */
  swerve() { const q = this.ball, l = this.path && this.path.land, x = l ? l.p[0] : q.p[0], z = l ? l.p[2] : -side(this.last) * 8, T = l ? Math.max(.42, l.t - (this.t - this.hitAt - this.pathT)) : .6, to = -(Math.sign(x) || 1) * (2.6 + this.rng() * 2.4); q.cut = 1; q.v = solve(q.p, to, clamp(Math.abs(z), 5, L - 1.4) * Math.sign(z), T, 0).v; q.hq = Math.max(q.hq || 0, .78); this.redo(); this.emit('swerve', { id: this.lastId, p: q.p.slice(), d: Math.sign(to) }); }
  step(dt, inputs) {
    this.t += dt; if (this.phase === 'play') this.world(dt); this.phaseT += this.phase === 'serve' ? dt : -dt; const q = this.ball; for (const f of this.fx) { f.t -= dt; if (f.type === 'deco') { f.vy -= G * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; if (f.y < RB && f.vy < 0) { f.t = 0; this.emit('poof', { p: [f.x, RB, f.z] }); } } } if (this.fx.length) this.fx = this.fx.filter((f) => f.t > 0);
    this.men.forEach((b, i) => this.move(b, inputs[i] || {}, dt));
    if (this.phase === 'serve') {
      // En dos toques: con el primero la bola bota, y sigue botando hasta que se golpea con el segundo. Justo arriba sale fuerte; pronto o tarde, flojo.
      const b = this.men[this.serverId], s = side(b.team), g = this.gym, hand = !!g && !g.sac, man = !b.bot && !hand, lim = g && g.sac ? 1e9 : b.bot ? 2 : this.rule.type === 'sets' ? 9 : 6;
      if (this.toss >= 0) {
        const t0 = this.toss; this.toss += dt; q.p = [b.x + .5 * s, tossY(Math.min(this.toss, TOSS.end)), b.z - .55 * s]; if (t0 < TOSS.floor && this.toss >= TOSS.floor) this.emit('toss', { p: q.p.slice() });
        const at = man ? this.tap : this.toss >= TOSS.peak ? this.toss : 0; if (at > TOSS.floor + .06) this.serveHit(b, man ? this.serveAim(b) : this.sa, at); else { this.tap = 0; if (this.toss >= TOSS.end) { if (man && ++this.botes < TOSS.max) { this.toss += TOSS.floor - TOSS.end; this.emit('toss', { p: q.p.slice() }); } else { this.toss = -1; this.sa = null; b.want = ''; b.charge = 0; this.emit('drop', { id: b.id }); } } }
        return;
      }
      q.p = [b.x + .42 * s, .95, b.z - .35 * s];
      if ((this.phaseT > (man ? .35 : .5) && b.want) || this.phaseT > lim) {
        if (b.want && b.prev[b.want] && !man && b.charge < .5) return; const auto = !b.want, a = this.serveAim(b);
        if (hand || (auto && man)) this.serveHit(b, a, 0); else { this.sa = a; this.toss = 0; this.tap = 0; this.botes = 0; this.hand = man && b.prev[b.want] ? b.want : ''; if (man) b.wantT = 0; }
      }
      return;
    }
    if (this.phase === 'play') { // Estrella: aparece sobre la red y llena media barra a quien haga pasar la bola por ella
      const e = this.star; if (e) { e.t -= dt; if (this.last >= 0 && hyp(q.p[0] - e.x, q.p[1] - e.y, q.p[2] - e.z) < (this.rule.type === 'sets' ? .82 : 1.1) + (q.big ? .3 : 0)) { this.star = null; this.starT = this.rule.type === 'sets' ? 7 + this.rng() * 6 : 2.5 + this.rng() * 2.5; this.take(e.k || 'star', this.men[this.lastId], [e.x, e.y, e.z]); } else if (e.t <= 0) { this.star = null; this.starT = 5 + this.rng() * 5; } }
      else if (this.items.length && this.rally > (this.rule.type === 'sets' ? 1 : 0) && (this.starT -= dt) <= 0) { const l = this.items.filter((k) => k !== this.lastItem && !(k === 'bomb' && this.fuse > 0) && !(k === 'x2' && this.x2 > 1)); this.star = { k: this.lastItem = l.length ? l[Math.floor(this.rng() * l.length)] : this.items[0], x: (this.rng() - .5) * 8.4, y: this.rule.type === 'sets' ? 1.75 + this.rng() * .8 : 1.55 + this.rng() * .5, z: 0, t: 9 }; this.emit('starOn', { p: [this.star.x, this.star.y, 0] }); }
    }
    if (this.phase === 'play' || (this.phase === 'point' && !q.held)) { const e = ballStep(q, dt); if (e) this.touch(e); if (q.pow === 'hiena' && !q.cut && this.phase === 'play' && this.bounces === 0 && q.p[2] * side(this.last) < -.5) this.swerve(); if (this.phase === 'play' && this.t - this.hitAt > 6) this.point(this.last, 'double'); }
    if (this.phase === 'point' && this.phaseT <= 0) { if (this.over) { this.phase = 'end'; G = 11; this.emit('end', {}); return; } if (this.newGame) this.sv++; this.setup(); this.emit('setup', {}); }
  }
}
