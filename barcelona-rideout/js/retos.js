// Trabajos (entrega, turista, incendio), reto del día y retos rápidos. G es el contexto compartido de juego.js.
import * as THREE from 'three';
import { t, eur } from './textos.js';
import { PAY, PLACES, eventOf, dayNo, toMidnight, BARRIOS } from './datos.js';
import { Marker } from './mundo.js';
import { Rider, CHARS } from './gente.js';
const COL = { d: 0xffa62b, t: 0x2fd6a8, f: 0xff4a2a, s: 0xffd23a, m: 0xff5436 }, HEX = { d: '#ffa62b', t: '#2fd6a8', f: '#ff4a2a', s: '#ffd23a', m: '#ff5436' }, clamp = (v, a, b) => v < a ? a : v > b ? b : v, dist = (a, b, c, d) => Math.hypot(a - c, b - d), clock = s => `${s / 60 | 0}:${String(Math.ceil(s) % 60).padStart(2, '0')}`;
export class Jobs {
  constructor(G) { this.G = G; this.L = []; this.t = 0; this.cur = null; this.n = 0; }
  road(x, z, lo, hi, cls = 5) { const C = this.G.C; for (let k = 0; k < 30; k++) { const a = Math.random() * 6.28, r = lo + Math.random() * (hi - lo), q = C.near(x + Math.sin(a) * r, z + Math.cos(a) * r, 60, cls); if (!q || q.e.cls === 0 || q.e.br) continue; const d = dist(q.x, q.z, x, z); if (d < lo * .7 || d > hi * 1.2 || Math.abs(q.x) > 6200 || Math.abs(q.z) > 6200 || C.water(q.x, q.z)) continue; return q; } return null; }
  offer() {
    const G = this.G, P = G.P, need = ['d', 't', 'f'].filter(k => !this.L.some(j => j.k === k)); if (!need.length) return; const k = need[0], q = this.road(P.x, P.z, this.L.length ? 90 : 60, this.L.length ? 240 : 130); if (!q || this.L.some(j => dist(j.x, j.z, q.x, q.z) < 50)) return;
    const j = { k, x: q.x, z: q.z, m: new Marker(G.scene, k, COL[k]).at(q.x, G.ground(q.x, q.z), q.z) }; if (k === 't') { const L = Object.keys(CHARS).filter(c => c !== G.S.ch); j.who = L[Math.random() * L.length | 0]; j.r = new Rider(j.who); const s = 2.4; j.r.g.position.set(q.x + s, G.C.h(q.x + s, q.z), q.z); G.scene.add(j.r.g); } this.L.push(j);
  }
  drop(j) { j.m.free(); if (j.r && j.r !== this.pass) this.G.scene.remove(j.r.g); this.L.splice(this.L.indexOf(j), 1); }
  start(j) {
    const G = this.G, P = G.P, C = G.C; let to = null, n = ''; const near = j.k === 't' ? PLACES.filter(p => p.mir) : PLACES, L = near.map(p => ({ p, d: dist(p.p[0], p.p[1], P.x, P.z) })).filter(q => q.d > 420 && q.d < 1500).sort(() => Math.random() - .5);
    if (j.k !== 'f' && (L.length || j.k === 't')) { const p = (L[0] || PLACES.map(p => ({ p, d: dist(p.p[0], p.p[1], P.x, P.z) })).filter(q => q.d > 350).sort((a, b) => a.d - b.d)[0]).p, q = C.near(p.p[0], p.p[1], 140, 8); to = q ? [q.x, q.z] : p.p; n = p.n; } else { const q = this.road(P.x, P.z, 380, 800, 5); if (!q) return; to = [q.x, q.z]; n = C.names[q.e.nm] || ''; }
    const path = C.route(P.x, P.z, to[0], to[1]); let len = 0; for (let i = 1; i < path.length; i++) len += dist(path[i][0], path[i][1], path[i - 1][0], path[i - 1][1]); if (len > 2600 && j.tries !== 1) { j.tries = 1; j.k = j.k === 't' ? 't' : 'd'; }
    const lim = clamp(len / 13 + (j.k === 'f' ? 26 : 14), 60, 90); this.cur = { k: j.k, to, n, left: lim, m: new Marker(G.scene, j.k === 'f' ? 'f' : 'm', COL[j.k], 5).at(to[0], G.ground(...to), to[1]), len }; if (j.k === 't') { this.pass = j.r; G.setPass(j.r); } if (j.k === 'f') this.light(to); this.drop(j); for (const o of [...this.L]) this.drop(o); G.route(to[0], to[1], HEX[this.cur.k]); G.ui.toast(t('job_' + j.k), t(`job_${j.k}G`, n)); G.snd.coin(3);
  }
  light([x, z]) {              // tres focos en las fachadas más cercanas
    const C = this.G.C, F = this.fires = []; const L = []; for (const c of C.cellsAt(x, z, 1)) for (const b of c.b) { if (b.mn > 3) continue; const p = b.p; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length, a = (p[i] + p[j]) / 2, d = (p[i + 1] + p[j + 1]) / 2; L.push([dist(a, d, x, z), a, d]); } } L.sort((a, b) => a[0] - b[0]); for (const q of L) { if (F.length >= 3) break; if (F.some(f => dist(f.x, f.z, q[1], q[2]) < 7)) continue; F.push({ x: q[1], z: q[2], y: C.h(q[1], q[2]) + 2.5 + F.length * 1.3, hp: 1 }); } if (!F.length) F.push({ x: x + 6, z, y: C.h(x, z) + 1, hp: 1 });
  }
  end(ok, why) {
    const G = this.G, c = this.cur; if (!c) return; c.m.free(); this.cur = null; this.fires = null; G.clearRoute(); if (this.pass) { const r = this.pass; this.pass = null; G.setPass(null); r.g.position.set(G.P.x + Math.cos(G.P.psi) * 1.4, G.C.h(G.P.x, G.P.z), G.P.z - Math.sin(G.P.psi) * 1.4); r.g.rotation.set(0, G.P.psi + 2, 0); r.walk(1, 0); G.scene.add(r.g); setTimeout(() => G.scene.remove(r.g), 6000); }
    if (ok) { const pay = Math.round((c.k === 'f' ? PAY.mission * 1.35 : PAY.mission) + PAY.missionSec * c.left); G.earn(pay); G.ui.toast(t('jobOk'), '+' + eur(pay)); G.snd.win(); G.S.st.jobs = (G.S.st.jobs || 0) + 1; G.S.k.job = 1; G.count('job', 1); G.happy(.5); } else { G.ui.toast(t(why || 'jobKo'), '', true); G.snd.bad(); } this.t = 5; G.ui.job(null);
  }
  step(dt, tm) {
    const G = this.G, P = G.P; for (const j of [...this.L]) { j.m.step(tm, G.cam); if (j.r) { j.r.walk(tm * 2, .12); j.r.L.r.a.rotation.set(0, 0, 2.4 + Math.sin(tm * 9) * .3); j.r.g.rotation.y = Math.atan2(P.x - j.r.g.position.x, P.z - j.r.g.position.z); } const d = dist(j.x, j.z, P.x, P.z); if (d > 420) this.drop(j); else if (d < j.m.r + .6 && P.on && !this.cur && !G.ev.run && !G.busy()) { this.start(j); if (this.cur) return; } }
    if (!this.cur) { if (G.S.k.jobs && !G.ev.run && (this.t -= dt) <= 0) { this.t = 1.2; if (this.L.length < 3) this.offer(); } return; }
    const c = this.cur; c.m.step(tm, G.cam); if (P.on) c.left -= dt; const d = dist(c.to[0], c.to[1], P.x, P.z); let sub = t(`job_${c.k}G`, c.n);
    if (c.k === 'f') { if (d < 45) sub = t('job_fS'); let alive = 0, tgt = null, bd = 34; c.m.g.visible = d > 16; for (const f of this.fires) { if (f.hp <= 0) continue; alive++; G.flame(f, dt); const q = dist(f.x, f.z, P.x, P.z); if (q < bd) { bd = q; tgt = f; } } if (tgt && P.on) { tgt.hp -= dt * .62; G.spray(tgt, dt); if (tgt.hp <= 0) { G.ui.pop('+' + eur(120), 'azul'); G.earn(120); G.snd.splash(); } } if (!alive) return this.end(true); } else if (d < c.m.r + 1.2) return this.end(true);
    G.ui.job({ a: t('job_' + c.k), b: `${sub} · ${Math.round(d)} m`, t: clock(Math.max(0, c.left)), hurry: c.left < 10, dir: G.dir() }); if (c.left <= 0) this.end(false);
  }
}
export class Daily {
  constructor(G) { this.G = G; this.refresh(); }
  refresh() { const n = dayNo(); if (n === this.day) return; this.day = n; this.e = eventOf(n); this.p = 0; this.run = null; this.m?.free(); this.m = null; }
  get done() { return this.G.S.evd === this.day; }
  text(e = this.e) { return e.kind === 'd' ? t('evD', e.goal, e.n) : t('evR', e.sec, e.n, e.fn); }
  inZone() { const e = this.e, { x, z } = this.G.P; if (e.kind !== 'd') return false; const bx = e.b[0] - e.a[0], bz = e.b[1] - e.a[1], k = clamp(((x - e.a[0]) * bx + (z - e.a[1]) * bz) / (bx * bx + bz * bz || 1), 0, 1); return dist(x, z, e.a[0] + bx * k, e.a[1] + bz * k) < e.r; }
  spot() { const e = this.e, C = this.G.C, p = e.kind === 'd' ? [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2] : e.from, q = C.near(p[0], p[1], 220, 7); return q ? [q.x, q.z] : p; }
  win() { const G = this.G; G.S.evd = this.day; G.earn(PAY.event); G.ui.toast(t('evDone'), '+' + eur(PAY.event)); G.snd.win(); G.happy(1); this.run = null; this.m?.free(); this.m = null; if (G.routeBy === 'ev') G.clearRoute(); }
  drift(m) { if (!this.done && this.e.kind === 'd' && this.inZone()) { this.p += m; if (this.p >= this.e.goal) this.win(); } }
  step(dt, tm) {
    const G = this.G, P = G.P, e = this.e, on = G.S.k.ev; this.refresh(); if (!on) { G.ui.event(null); return; } if (this.done) { G.ui.event({ a: t('evDone'), b: t('endsIn', ''), c: this.hms() }); return; }
    if (e.kind === 'd') { const z = this.inZone(); G.ui.event({ a: z ? t('evZone', e.n) : t('todayEv'), b: this.text(), c: z || this.p ? `${Math.floor(this.p)} / ${e.goal} m` : '+' + eur(PAY.event) }); return; }
    if (this.run) { const r = this.run; r.left -= dt; r.m.step(tm, G.cam); const d = dist(r.to[0], r.to[1], P.x, P.z); G.ui.job({ a: t('evRun', e.n), b: `${Math.round(d)} m`, t: clock(Math.max(0, r.left)), hurry: r.left < 10, dir: G.dir() }); if (d < 9) { r.m.free(); G.ui.job(null); G.clearRoute(); this.win(); } else if (r.left <= 0) { r.m.free(); this.run = null; G.ui.job(null); G.clearRoute(); G.ui.toast(t('jobKo'), '', true); G.snd.bad(); } return; }
    if (!this.m) { const [x, z] = this.spot(); this.m = new Marker(G.scene, 's', COL.s, 4).at(x, G.ground(x, z), z); } this.m.step(tm, G.cam); const d = dist(this.m.x, this.m.z, P.x, P.z); G.ui.event({ a: t('todayEv'), b: this.text(), c: '+' + eur(PAY.event) });
    if (d < 4.6 && P.on && !G.jobs.cur) { const q = G.C.near(e.to[0], e.to[1], 160, 8), to = q ? [q.x, q.z] : e.to; this.run = { to, left: e.sec, m: new Marker(G.scene, 'm', COL.s, 7).at(to[0], G.ground(...to), to[1]) }; this.m.free(); this.m = null; for (const j of [...G.jobs.L]) G.jobs.drop(j); G.route(to[0], to[1], HEX.s); G.ui.toast(t('evRun', e.n), clock(e.sec)); G.snd.coin(5); }
  }
  hms() { const s = toMidnight(); return `${s / 3600 | 0} h ${String((s / 60 | 0) % 60).padStart(2, '0')} min`; }
}
// ---------- retos rápidos: uno a la vez, siempre alcanzable en 1–2 minutos ----------
const GL = [
  { k: 'drift', v: n => 40 + Math.min(12, n) * 15, best: 1 }, { k: 'trick', v: n => 2 + Math.min(6, n / 3 | 0) }, { k: 'mult', v: n => [2, 2.5, 3, 3.5, 4, 4.5, 5][Math.min(6, n / 4 | 0)], best: 1 }, { k: 'smash', v: n => 5 + Math.min(20, n) }, { k: 'close', v: n => 2 + Math.min(6, n / 3 | 0) }, { k: 'combo', v: n => 250 + Math.min(20, n) * 120, best: 1 }, { k: 'speed', v: n => 65 + Math.min(10, n) * 4, best: 1 }, { k: 'job', v: () => 1, need: 'jobs' }, { k: 'air', v: n => [.9, 1.1, 1.3, 1.5][Math.min(3, n / 6 | 0)], best: 1 }, { k: 'sea', v: n => 60 + Math.min(10, n) * 15, sea: 1 },
];
export class Goals {
  constructor(G) { this.G = G; this.c = null; this.w = 0; }
  pick() { const G = this.G, n = G.S.goal | 0; let q, i = n, g = 0; do { q = GL[i++ % GL.length]; } while (g++ < 12 && ((q.need && !G.S.k[q.need]) || (q.sea && !(G.S.barrio && /Barceloneta|Port|Mediterrani|Fòrum|Vila/.test(G.S.barrio))) || (q.k === 'speed' && q.v(n) > G.topKmh() * .97))); const v = q.v(n); this.c = { q, v, p: 0, pay: Math.round((150 + Math.min(n, 30) * 22) / 10) * 10, txt: t('g_' + q.k, q.k === 'combo' ? eur(v) : v) }; }
  add(k, v) { const c = this.c; if (!c || c.done || c.q.k !== k) return; c.p = c.q.best ? Math.max(c.p, v) : c.p + v; if (c.p >= c.v) { c.done = true; this.w = 2.2; this.G.earn(c.pay); this.G.ui.pop('+' + eur(c.pay), 'azul'); this.G.snd.coin(8); this.G.S.goal = (this.G.S.goal | 0) + 1; } }
  step(dt) { if (!this.G.S.k.goals) return this.G.ui.goal(null); if (this.c?.done && (this.w -= dt) <= 0) this.c = null; if (!this.c) this.pick(); this.G.ui.goal({ txt: this.c.txt, pay: this.c.pay, p: this.c.p / this.c.v, done: this.c.done }); }
}
export const barrioAt = (x, z) => { let b = null, d = 1e12; for (const q of BARRIOS) { const e = (q.p[0] - x) ** 2 + (q.p[1] - z) ** 2; if (e < d) { d = e; b = q; } } return b.n; };
