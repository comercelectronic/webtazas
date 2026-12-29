// Trabajos (reparto, turista, incendio y caravana), reto del día y retos rápidos. G es el contexto compartido de juego.js.
import * as THREE from 'three';
import { t, any, eur } from './textos.js';
import { PAY, PLACES, eventOf, dayNo, toMidnight, BARRIOS } from './datos.js';
import { Marker } from './mundo.js';
import { Rider, CHARS } from './gente.js';
import { turnoLen } from './historia.js';
import { tipus, postal } from './postals.js';
const COL = { d: 0xffa62b, t: 0x2fd6a8, f: 0xff4a2a, s: 0xffd23a, v: 0xff5fa8, m: 0xff5436, r: 0xc6ff2e }, HEX = { d: '#ffa62b', t: '#2fd6a8', f: '#ff4a2a', s: '#ffd23a', v: '#ff5fa8', m: '#ff5436', r: '#c6ff2e' }, clamp = (v, a, b) => v < a ? a : v > b ? b : v, dist = (a, b, c, d) => Math.hypot(a - c, b - d), clock = s => `${s / 60 | 0}:${String(Math.ceil(s) % 60).padStart(2, '0')}`;
export class Jobs {
  constructor(G) { this.G = G; this.L = []; this.t = 0; this.cur = null; }
  road(x, z, lo, hi, cls = 5) { const C = this.G.C; for (let k = 0; k < 30; k++) { const a = Math.random() * 6.28, r = lo + Math.random() * (hi - lo), q = C.near(x + Math.sin(a) * r, z + Math.cos(a) * r, 60, cls); if (!q || q.e.cls === 0 || q.e.br) continue; const d = dist(q.x, q.z, x, z); if (d < lo * .7 || d > hi * 1.2 || Math.abs(q.x) > 6200 || Math.abs(q.z) > 6200 || C.water(q.x, q.z)) continue; return q; } return null; }
  // qué trabajos hay abiertos: siempre reparto; turistas e incendios llegan con los pedidos; en el quinto turno, la caravana
  open() { const S = this.G.story; if (S.finale) return ['r']; const n = S.h.tot; return n < 2 ? ['d'] : n < 5 ? ['d', 't'] : n < 8 ? ['d', 't', 'f'] : ['d', S.h.vd < 3 || this.G.S.st.jobs % 2 ? 'v' : 'f', 't']; }
  offer() {
    const G = this.G, P = G.P, k = this.open().find(k => !this.L.some(j => j.k === k)); if (!k) return; const first = !this.L.length, q = this.road(P.x, P.z, first ? 45 : 90, first ? 110 : 240) || first && (this.road(P.x, P.z, 90, 280) || this.road(P.x, P.z, 200, 650, 6));      // en parques y montaña no hay calle a mano: más lejos
    if (!q || this.L.some(j => dist(j.x, j.z, q.x, q.z) < 45)) return;
    const j = { k, x: q.x, z: q.z, m: new Marker(G.scene, k, COL[k]).at(q.x, G.ground(q.x, q.z), q.z) }; if (k === 't') { const L = Object.keys(CHARS).filter(c => c !== G.S.ch); j.who = L[Math.random() * L.length | 0]; j.r = new Rider(j.who); const s = 2.4; j.r.g.position.set(q.x + s, G.C.h(q.x + s, q.z), q.z); G.scene.add(j.r.g); } this.L.push(j);
    if (k !== 'd' && k !== 'r' && !G.S.k['n' + k]) { G.S.k['n' + k] = 1; G.hint(t(k === 't' ? 'newT' : k === 'v' ? 'newV' : 'newF1'), 5); if (k === 'v') G.story.say('v_in', { who: G.story.mate(), d: 5, max: 7, force: 1 }); } if ((k === 'd' && G.story.h.tot < 2) || k === 'r') { G.route(j.x, j.z, HEX[k]); G.routeBy = 'cita'; }
  }
  drop(j) { j.m.free(); if (j.r) this.G.scene.remove(j.r.g); this.L.splice(this.L.indexOf(j), 1); }
  target(k) {                  // destino a una distancia razonable: un lugar conocido o, si no hay, una calle
    const { P, C } = this.G, far = p => dist(p.p[0], p.p[1], P.x, P.z), pick = p => { const q = C.near(p.p[0], p.p[1], 140, 8); return { to: q ? [q.x, q.z] : p.p, n: p.n }; }; if (k === 'r') return pick(PLACES.filter(p => /Catalunya|Arc de Triomf|d'Espanya|Sagrada F|Colom|Glòries|Macià/.test(p.n)).map(p => [Math.abs(far(p) - 1300), p]).sort((a, b) => a[0] - b[0])[0][1]);
    const st = () => { const q = this.road(P.x, P.z, 300, 700, 5); return q && { to: [q.x, q.z], n: C.names[q.e.nm] || '' }; }; if (k === 'f' || k === 'v') return st();
    const max = this.reach(), L = PLACES.filter(p => far(p) > 280 && far(p) < max * .85).sort((a, b) => (k === 't' ? this.want(b.n) - this.want(a.n) : 0) || Math.random() - .5).slice(0, k === 't' ? 6 : 3).map(pick); let best = null; for (const c of [...L, ...(k === 't' && L.length ? [] : [st(), st(), st()])]) { if (!c || !c.n) continue; const l = this.len(C.route(P.x, P.z, ...c.to)); if (l > 300 && l < max) return c; if (l > 300 && (!best || l < best.l)) best = { ...c, l }; } return best || st();
  }
  /** Los turistas quieren ver lo famoso, y antes lo que tú tampoco has visto. */
  want(n) { const p = postal(n); return p ? (this.G.S.p.pos?.includes(p.id) ? 1 : 2) : 0; }
  reach() { return this.G.story.h.tot < 3 ? 620 : Math.min(1200, this.G.topKmh() / 3.6 * 40); }        // metros de ruta que da tiempo a hacer con la comida caliente
  len(p) { let l = 0; for (let i = 1; i < p.length; i++) l += dist(p[i][0], p[i][1], p[i - 1][0], p[i - 1][1]); return l; }
  start(j) {
    const G = this.G, P = G.P, C = G.C, T = this.target(j.k); if (!T) return; const { to, n } = T, len = this.len(C.route(P.x, P.z, to[0], to[1]));
    const lim = j.k === 'r' ? 300 : clamp(len / (G.story.h.tot < 6 ? 9 : 10.5) + (j.k === 'f' || j.k === 'v' ? 26 : 16), 60, 90), c = this.cur = { k: j.k, to, n, left: lim, lim, heat: 1, m: new Marker(G.scene, j.k === 'f' || j.k === 'v' ? j.k : 'm', COL[j.k], 5).at(to[0], G.ground(...to), to[1]), len, dish: any('dish', Math.random() * 97 | 0) };
    if (j.k === 't') { const r = j.r; j.r = null; G.conv.add(j.who, { rider: r, col: 0x18b7b0 }); } if (j.k === 'r') { c.join = 0; G.truce(600); } if (j.k === 'f') this.light(to); if (j.k === 'v') this.fires = G.lones(to); this.drop(j); for (const o of [...this.L]) this.drop(o); G.route(to[0], to[1], HEX[c.k]); G.ui.toast(j.k === 'd' ? c.dish : t('job_' + j.k), t(`job_${j.k}G`, n + (tipus(n) ? ` (${tipus(n).toLowerCase()})` : ''))); G.snd.coin(3); G.story.start(c);
  }
  light([x, z]) {              // tres focos en las fachadas más cercanas
    const C = this.G.C, F = this.fires = []; const L = []; for (const c of C.cellsAt(x, z, 1)) for (const b of c.b) { if (b.mn > 3) continue; const p = b.p; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, a = (p[i] + p[j]) / 2, d = (p[i + 1] + p[j + 1]) / 2; L.push([dist(a, d, x, z), a, d]); } } L.sort((a, b) => a[0] - b[0]); for (const q of L) { if (F.length >= 3) break; if (F.some(f => dist(f.x, f.z, q[1], q[2]) < 7)) continue; F.push({ x: q[1], z: q[2], y: C.h(q[1], q[2]) + 2.5 + F.length * 1.3, hp: 1 }); } if (!F.length) F.push({ x: x + 6, z, y: C.h(x, z) + 1, hp: 1 });
  }
  shake(k) { const c = this.cur; if (c?.k !== 'd') return; c.left -= c.lim * k; this.G.story.crash(); }          // un golpe zarandea la comida
  end(ok, why) {
    const G = this.G, c = this.cur, S = G.story; if (!c) return; c.m.free(); this.cur = null; if (c.k === 'v') G.lones(null, ok); this.fires = null; G.clearRoute(); G.ui.job(null); this.t = c.k === 'd' ? 1.6 : 4; if (c.k === 't') G.conv.clear();
    if (!ok) { G.snd.bad(); if (c.k === 'd' && !why) { const v = S.cold(); G.ui.toast(t('cold'), v && !S.coop ? t('coldB', eur(v)) : '', true); } else { S.rc = 0; G.ui.toast(t(why || 'jobKo'), '', true); } if (c.k === 'r') { G.conv.clear(); G.truce(20); } return; }
    const X = G.rush() * G.week.mult('job'); G.week.add('job', 1); G.S.st.jobs = (G.S.st.jobs || 0) + 1; G.S.k.job = 1; G.count('job', 1); G.prog.job(c.to); G.snd.win(); G.happy(c.k === 'r' ? 1 : .5);
    if (c.k === 'r') { G.earn(PAY.caravana); G.ui.toast(t('rideOk'), '+' + eur(PAY.caravana)); G.truce(45); S.rolled(G.conv.L.length + 1); setTimeout(() => G.conv.clear(), 5000); return; }
    if (c.k === 'd') { const p = S.paid(PAY.order * X, Math.round(PAY.tipSec * c.left * X), c.heat); G.earn(p.net); G.week.money(p.net); G.ui.toast('★'.repeat(p.st) + '☆'.repeat(5 - p.st), `+${eur(p.net)}${p.rc > 1 ? ' · ' + t('streak', p.rc) : ''}`); return; }
    G.week.money(PAY.mission * X); const pay = Math.round((c.k === 'f' ? PAY.mission * 1.35 : c.k === 'v' ? PAY.mission * 1.6 : PAY.mission) + PAY.tipSec * c.left) * X; G.earn(pay); if (c.k === 'v') { const n = S.painted(); G.ui.toast(n < 3 ? t('v_n', n) : n === 3 ? t('v_win') : t('jobOk'), '+' + eur(pay)); return; } G.ui.toast(t('jobOk'), '+' + eur(pay));
  }
  step(dt, tm) {
    const G = this.G, P = G.P, S = G.story; S.tick(dt); for (const j of [...this.L]) { j.m.step(tm, G.cam); if (j.r) { j.r.walk(tm * 2, .12); j.r.L.r.a.rotation.set(0, 0, 2.4 + Math.sin(tm * 9) * .3); j.r.g.rotation.y = Math.atan2(P.x - j.r.g.position.x, P.z - j.r.g.position.z); } const d = G.C.mt.sub ? 300 : dist(j.x, j.z, P.x, P.z); if (d > 420 || (S.finale && j.k !== 'r')) this.drop(j); else if (d < j.m.r + .6 && P.on && !this.cur && !G.ev.run && !G.busy() && !(S.close > 0)) { this.start(j); if (this.cur) return; } }
    if (!this.cur) { if (G.S.k.jobs && !G.ev.run && !(S.close > 0) && !G.C.mt.sub && (this.t -= dt) <= 0) { this.t = 1.2; if (this.L.length < 3) this.offer(); } return; }
    const c = this.cur; c.m.step(tm, G.cam); if (P.on) c.left -= dt; const d = dist(c.to[0], c.to[1], P.x, P.z); let sub = t(`job_${c.k}G`, c.n), dst = `${Math.round(d)} m`; c.heat = clamp(c.left / c.lim, 0, 1);
    if (c.k === 'f' || c.k === 'v') { const V = c.k === 'v'; if (d < 45) sub = t(V ? 'job_vS' : 'job_fS'); let alive = 0, tgt = null, bd = V ? 24 : 34; c.m.g.visible = d > 16; for (const f of this.fires) { if (f.hp <= 0) continue; alive++; if (!V) G.flame(f, dt); const q = dist(f.x, f.z, P.x, P.z); if (q < bd) { bd = q; tgt = f; } } if (tgt && P.on && !G.C.mt.sub) { tgt.hp -= dt * .62; G.spray(tgt, dt, V && tgt.col); if (V) tgt.paint(1 - Math.max(0, tgt.hp)); if (tgt.hp <= 0) { if (V) G.wanted(.35, 2); G.ui.pop('+' + eur(30), 'azul'); G.earn(30); G.snd.splash(); } } if (!alive) return this.end(true); } else if (d < c.m.r + 1.2 && !G.C.mt.sub) return this.end(true);
    if (c.k === 'd') S.heat(c); if (c.k === 'r') { const n = G.crew, w = Math.min(n, 1 + Math.floor((1 - d / Math.max(200, dist(c.x0 ??= P.x, c.z0 ??= P.z, c.to[0], c.to[1]))) * n * 1.25)); if (c.join < w && (c.jt = (c.jt || 0) - dt) <= 0) { c.jt = .9; const who = Object.keys(CHARS).filter(k => k !== G.S.ch); G.conv.add(who[c.join % who.length], { bag: 1, many: 1, col: [0xff5436, 0x18b7b0, 0xffc21a, 0xf06ba8, 0x1c4fa0, 0x7bd13a, 0xf5f3ec][c.join % 7] }); c.join++; G.earn(100); G.ui.pop('+1', 'azul'); G.snd.coin(c.join); } G.ui.job({ a: t('job_rG', c.n), b: `${t('riders', c.join + 1, n + 1)} · ${dst}`, t: `${c.join + 1}`, hurry: false, dir: G.dir(), heat: null }); if (c.left <= 0) this.end(false); return; }
    G.ui.job({ a: c.k === 'd' ? `${c.dish} · ${c.n}` : t('job_' + c.k), b: c.k === 'd' ? `${dst} · ${t('ordN', S.h.n + 1, turnoLen(S.h.s))}` : `${sub} · ${dst}`, t: c.k === 'd' ? `${Math.round(20 + 55 * c.heat)}°` : clock(Math.max(0, c.left)), hurry: c.k === 'd' ? c.heat < .22 : c.left < 10, dir: G.dir(), heat: c.k === 'd' ? c.heat : null }); if (c.left <= 0) this.end(false);
  }
}
export class Daily {
  constructor(G) { this.G = G; this.refresh(); }
  refresh() { const n = dayNo(); if (n === this.day) return; this.day = n; this.e = eventOf(n); this.p = 0; this.run = null; this.m?.free(); this.m = null; }
  get done() { return this.G.S.evd === this.day; }
  text(e = this.e) { return e.kind === 'd' ? t('evD', e.goal, e.n) : t('evR', e.sec, e.n, e.fn); }
  inZone() { const e = this.e, { x, z } = this.G.P; if (e.kind !== 'd') return false; const bx = e.b[0] - e.a[0], bz = e.b[1] - e.a[1], k = clamp(((x - e.a[0]) * bx + (z - e.a[1]) * bz) / (bx * bx + bz * bz || 1), 0, 1); return dist(x, z, e.a[0] + bx * k, e.a[1] + bz * k) < e.r; }
  spot() { const e = this.e, C = this.G.C, p = e.kind === 'd' ? [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2] : e.from, q = C.near(p[0], p[1], 220, 7); return q ? [q.x, q.z] : p; }
  win() { const G = this.G; G.S.evd = this.day; G.earn(PAY.event); G.prog.xp(250); G.ui.toast(t('evDone'), '+' + eur(PAY.event)); G.snd.win(); G.happy(1); this.run = null; this.m?.free(); this.m = null; if (G.routeBy === 'ev') G.clearRoute(); }
  drift(m) { if (!this.done && this.e.kind === 'd' && this.inZone()) { this.p += m; if (this.p >= this.e.goal) this.win(); } }
  step(dt, tm) {
    const G = this.G, P = G.P, e = this.e, on = G.S.k.ev; this.refresh(); if (!on) { G.ui.event(null); return; } if (this.done) { G.ui.event({ a: t('evDone'), b: t('endsIn', ''), c: this.hms() }); return; }
    if (e.kind === 'd') { const z = this.inZone(); G.ui.event({ z, a: z ? t('evZone', e.n) : t('todayEv'), b: this.text(), c: z || this.p ? `${Math.floor(this.p)} / ${e.goal} m` : '+' + eur(PAY.event) }); return; }
    if (this.run) { const r = this.run; r.left -= dt; r.m.step(tm, G.cam); const d = dist(r.to[0], r.to[1], P.x, P.z); G.ui.job({ a: t('evRun', e.n), b: `${Math.round(d)} m`, t: clock(Math.max(0, r.left)), hurry: r.left < 10, dir: G.dir() }); if (d < 9 && !G.C.mt.sub) { r.m.free(); G.ui.job(null); G.clearRoute(); this.win(); } else if (r.left <= 0) { r.m.free(); this.run = null; G.ui.job(null); G.clearRoute(); G.ui.toast(t('jobKo'), '', true); G.snd.bad(); } return; }
    if (!this.m) { const [x, z] = this.spot(); this.m = new Marker(G.scene, 's', COL.s, 4).at(x, G.ground(x, z), z); } this.m.step(tm, G.cam); const d = dist(this.m.x, this.m.z, P.x, P.z); G.ui.event({ a: t('todayEv'), b: this.text(), c: '+' + eur(PAY.event) });
    if (d < 4.6 && P.on && !G.jobs.cur && !G.C.mt.sub) { const q = G.C.near(e.to[0], e.to[1], 160, 8), to = q ? [q.x, q.z] : e.to; this.run = { to, left: e.sec, m: new Marker(G.scene, 'm', COL.s, 7).at(to[0], G.ground(...to), to[1]) }; this.m.free(); this.m = null; for (const j of [...G.jobs.L]) G.jobs.drop(j); G.route(to[0], to[1], HEX.s); G.ui.toast(t('evRun', e.n), clock(e.sec)); G.snd.coin(5); }
  }
  hms() { const s = toMidnight(); return `${s / 3600 | 0} h ${String((s / 60 | 0) % 60).padStart(2, '0')} min`; }
}
// ---------- retos rápidos: uno a la vez, siempre alcanzable en 1–2 minutos ----------
const GL = [
  { k: 'drift', v: n => 40 + Math.min(12, n) * 15, best: 1 }, { k: 'whee', v: n => [3, 5, 7, 9, 12, 15][Math.min(5, n / 5 | 0)], best: 1 }, { k: 'trick', v: n => 2 + Math.min(6, n / 3 | 0) }, { k: 'mult', v: n => [1.5, 1.8, 2, 2.2, 2.5, 2.8, 3][Math.min(6, n / 4 | 0)], best: 1 }, { k: 'smash', v: n => 5 + Math.min(20, n) }, { k: 'close', v: n => 2 + Math.min(6, n / 3 | 0) }, { k: 'combo', v: n => 60 + Math.min(20, n) * 25, best: 1 }, { k: 'speed', v: n => 65 + Math.min(10, n) * 4, best: 1 }, { k: 'job', v: () => 1, need: 'jobs' }, { k: 'air', v: n => [.9, 1.1, 1.3, 1.5][Math.min(3, n / 6 | 0)], best: 1 }, { k: 'sea', v: n => 60 + Math.min(10, n) * 15, sea: 1 },
];
export class Goals {
  constructor(G) { this.G = G; this.c = null; this.w = 0; }
  pick() { const G = this.G, n = G.S.goal | 0; let q, i = n, g = 0; do { q = GL[i++ % GL.length]; } while (g++ < 12 && ((q.need && !G.S.k[q.need]) || (q.sea && !(G.S.barrio && /Barceloneta|Port|Mediterrani|Fòrum|Vila/.test(G.S.barrio))) || (q.k === 'speed' && q.v(n) > G.topKmh() * .97))); const v = q.v(n); this.c = { q, v, p: 0, pay: Math.round((80 + Math.min(n, 30) * 8) / 10) * 10, txt: t('g_' + q.k, q.k === 'combo' ? eur(v) : v) }; }
  add(k, v) { this.G.prog.count(k, v); const c = this.c; if (!c || c.done || c.q.k !== k) return; c.p = c.q.best ? Math.max(c.p, v) : c.p + v; if (c.p >= c.v) { c.done = true; this.w = 2.2; this.G.earn(c.pay); this.G.ui.pop('+' + eur(c.pay), 'azul'); this.G.snd.coin(8); this.G.S.goal = (this.G.S.goal | 0) + 1; } }
  step(dt) { if (!this.G.S.k.goals) return this.G.ui.goal(null); const pr = this.G.prog, m = this.G.S.k.mis && !(this.c?.done) && pr.active; if (m) { this.c = null; return this.G.ui.goal({ day: t('today', pr.done), txt: pr.mtxt(m), pay: m.pay, p: m.p / m.v }); } if (this.c?.done && (this.w -= dt) <= 0) this.c = null; if (!this.c) this.pick(); this.G.ui.goal({ txt: this.c.txt, pay: this.c.pay, p: this.c.p / this.c.v, done: this.c.done }); }
}
export const barrioAt = (x, z) => { let b = null, d = 1e12; for (const q of BARRIOS) { const e = (q.p[0] - x) ** 2 + (q.p[1] - z) ** 2; if (e < d) { d = e; b = q; } } return b.n; };
