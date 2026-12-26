/* El partido por la red. Lo calcula quien abre la sala; los demás mandan sus botones y reciben la pista, que cada uno gira para verse
   abajo y de azul. Sin dibujo. */
import { clamp } from './sim.mjs';
/** Botones que manda quien juega desde fuera. f es -1 si ve la pista girada. */
export const press = (i, f, n) => ({ k: 'i', n, x: r2(f * i.mx), z: r2(f * i.mz), h: i.hit ? 1 : 0, l: i.lob ? 1 : 0, m: i.smash ? 1 : 0, p: i.power ? 1 : 0, a: i.ax === null || i.ax === undefined ? null : r2(f * i.ax), f: i.flat ? 1 : 0, c: r2(i.ch || 0), s: r3(i.st || 0) });
/** Lo que llega, revisado. Si deja de llegar, el personaje se queda quieto. */
export const read = (i) => (i && performance.now() - i.at < 450 ? { mx: clamp(+i.x || 0, -1, 1), mz: clamp(+i.z || 0, -1, 1), hit: !!i.h, lob: !!i.l, smash: !!i.m, power: !!i.p, ax: typeof i.a === 'number' ? clamp(i.a, -1, 1) : null, flat: i.f ? 1 : 0, ch: clamp(+i.c || 0, 0, 2), st: clamp(+i.s || 0, 0, 2) } : { mx: 0, mz: 0, ax: null });

/** El partido visto desde fuera: guarda lo que llega y lo enseña un momento después, para que no dé tirones. */
export class Flujo {
  constructor() { this.reset(0); this.late = []; this.delay = 70; this.off = null; }
  reset(r) { this.r = r; this.buf = []; this.evs = []; this.at = 0; }
  /** Segundos sin saber nada del partido. */
  get mute() { return this.at ? (performance.now() - this.at) / 1000 : 0; }
  take(m) {
    if (m.r !== this.r || !Number.isFinite(m.w)) return; if (m.k === 'e') { if (Array.isArray(m.l)) this.evs.push(...m.l.map((e) => ({ w: m.w, e }))); return; } const now = performance.now(), d = m.w - now; this.at = now;
    this.late.push([now, d]); while (this.late.length > 1 && now - this.late[0][0] > 3000) this.late.shift(); this.off = Math.max(...this.late.map((v) => v[1])); const l = this.late.map((v) => this.off - v[1]).sort((a, b) => a - b), j = l[Math.floor(l.length * .92)] || 0; this.delay += (clamp(48 + j * 1.15, 55, 260) - this.delay) * .05;
    const b = this.buf; if (!b.length || m.w > b[b.length - 1].w) b.push(m); else { const i = b.findIndex((q) => q.w > m.w); if (b[i - 1] && b[i - 1].w !== m.w) b.splice(i, 0, m); } while (b.length > 90) b.shift();
  }
  /** Deja en M cómo estaba la pista hace un momento y devuelve los sucesos que ya tocan. v es el sitio de quien mira. */
  play(M, v) {
    const b = this.buf; if (!b.length) return []; const t = performance.now() + this.off - this.delay; while (b.length > 2 && b[1].w <= t) b.shift(); const p = b[0], q = b[1] || p, f = q.w > p.w ? clamp((t - p.w) / (q.w - p.w), 0, 1) : 0; for (const s of [p, q]) if (!s.t) s.t = turn(s, v); put(M, p.t, q.t, f);
    const out = []; while (this.evs.length && this.evs[0].w <= t) { const e = this.evs.shift(); if (t - e.w < 1500 || e.e.type === 'end') out.push(turnEvent(e.e, v, M.men.length)); } return out;
  }
}

// ---------- Estado del partido ----------
/* Quien abre la sala es el 0. El sitio v ve a la persona i donde él tiene a la i ^ v: así cada uno se ve el primero, con su pareja al
   lado. Quien está en el otro equipo ve además la pista girada media vuelta. */
const r2 = (v) => Math.round(v * 100) / 100, r3 = (v) => Math.round(v * 1000) / 1000, WANT = ['', 'hit', 'lob', 'smash'], tm = (t) => (t === 0 || t === 1 ? 1 - t : t), vec = (p) => [-p[0], p[1], -p[2]], v3 = (p) => p.map(r3);
export const flips = (v, n) => v >= n / 2;
const flat = (o) => { const c = {}; for (const [k, v] of Object.entries(o)) if (k !== 'see' && k !== 'wet') c[k] = typeof v === 'number' ? r3(v) : Array.isArray(v) && v.every((x) => typeof x === 'number') ? v3(v) : v; return c; };
const spun = (o) => { const c = { ...o }; for (const k of ['x', 'z', 'x0', 'v', 'd', 'vx', 'vz']) if (typeof c[k] === 'number') c[k] = -c[k]; if ('team' in c) c.team = tm(c.team); return c; };
export const packEvent = flat;
export function turnEvent(e, v, n) { const c = { ...e }; if (c.id >= 0) c.id ^= v; if (!flips(v, n)) return c; for (const k of ['team', 'by']) if (k in c) c[k] = tm(c[k]); if (c.side) c.side = -c.side; for (const k of ['p', 'p2']) if (c[k]) c[k] = vec(c[k]); if (typeof c.d === 'number') c.d = -c.d; if (c.type === 'warp') c.i = c.i ? 0 : 1; return c; }
export function pack(M, plans = []) {
  const q = M.ball, L = M.path && M.path.land, o = { m: M.men.map((b) => { const g = b.hitT < 1.2 && b.swing; return [r2(b.x), r2(b.z), r2(b.y), r2(b.vx), r2(b.vz), WANT.indexOf(b.want), r2(b.charge), r2(Math.min(9, b.hitT)), r2(Math.max(0, b.dive)), r2(b.stun), b.mood, b.sup ? 1 : 0, r2(b.fast), r2(b.sz), r2(b.slip), Math.floor(b.energy), r2(b.ax || 0), r2(b.az || 0), b.stats.win, b.stats.smash, b.stats.pow, g ? [g.kind, g.side, r2(g.y), v3(g.p)] : 0]; }),
    q: [v3(q.p), q.v.map(r2), q.big, q.hid, q.pow, q.team, q.held, q.out ? 1 : 0, q.n || 0], g: [M.phase, r2(M.phaseT), M.pts, M.serverId, M.mut, M.x2, M.rally, M.last, M.lastId, M.bounces, r3(M.t - (M.hitAt || 0)), r3(M.pathT || 0), r2(M.fuse), M.longest, M.played, M.win, M.boxX || 0, M.over ? 1 : 0, r3(M.toss)] };
  if (L) o.l = [v3(L.p), r3(L.t)]; for (const [k, l] of [['z', M.haz], ['fx', M.fx], ['gz', M.gz]]) if (l.length) o[k] = l.map(flat); if (plans.some((p) => p && p.mine)) o.pl = M.men.map((_, i) => { const p = plans[i]; return p && p.mine ? [r2(p.x), r2(p.z), r3(p.t), p.smash ? 1 : 0] : 0; }); if (M.wave) o.wv = flat(M.wave); if (M.star) o.st = flat(M.star); return o;
}
/** El mismo estado, visto desde el sitio v. */
export function turn(s, v) {
  const n = s.m.length, f = flips(v, n), who = (i) => (i < 0 ? i : i ^ v), pl = (s.pl && s.pl[v]) || 0, l = (a) => (a ? (f ? a.map(spun) : a) : []), m = s.m.map((_, i) => s.m[i ^ v]); if (!f) return { ...s, m, pl, g: s.g.map((x, i) => (i === 3 || i === 8 ? who(x) : x)), z: l(s.z), fx: l(s.fx), gz: l(s.gz) };
  return { pl: pl && [-pl[0], -pl[1], pl[2], pl[3]], m: m.map((b) => b.map((x, i) => (i === 0 || i === 1 || i === 3 || i === 4 || i === 16 || i === 17 ? -x : i === 21 && x ? [x[0], -x[1], x[2], vec(x[3])] : x))), q: [vec(s.q[0]), vec(s.q[1]), ...s.q.slice(2, 5), tm(s.q[5]), ...s.q.slice(6)], g: s.g.map((x, i) => (i === 2 ? [x[1], x[0]] : i === 3 || i === 8 ? who(x) : i === 7 || i === 15 ? tm(x) : i === 16 ? -x : x)), l: s.l && [vec(s.l[0]), s.l[1]], z: l(s.z), fx: l(s.fx), gz: l(s.gz), wv: s.wv && spun(s.wv), st: s.st && spun(s.st) };
}
const mid = (a, b, f) => a + (b - a) * f;
/** Deja el estado en M, entre dos paquetes seguidos. */
export function put(M, a, b, f) {
  const far = Math.hypot(a.q[0][0] - b.q[0][0], a.q[0][2] - b.q[0][2]) > 3; const swap = a.g[0] !== b.g[0] || a.g[14] !== b.g[14], F = swap ? 0 : f;
  M.men.forEach((o, i) => { const p = a.m[i], n = b.m[i]; Object.assign(o, { x: mid(p[0], n[0], F), z: mid(p[1], n[1], F), y: mid(p[2], n[2], F), vx: p[3], vz: p[4], want: WANT[p[5]] || '', charge: n[5] === p[5] ? mid(p[6], n[6], F) : p[6], hitT: n[7] >= p[7] ? mid(p[7], n[7], F) : p[7], dive: p[8], stun: p[9], mood: p[10], sup: !!p[11], fast: p[12], sz: p[13], slip: p[14], energy: p[15], ax: p[16], az: p[17] }); Object.assign(o.stats, { win: p[18], smash: p[19], pow: p[20] }); if (p[21]) { const s = p[21]; if (!o.swing || o.swing.w !== s[3][0] + s[3][2]) o.swing = { kind: s[0], side: s[1], y: s[2], p: s[3], w: s[3][0] + s[3][2] }; } });
  const g = a.g, q = a.q; Object.assign(M.ball, { p: far || swap ? q[0].slice() : q[0].map((v, i) => mid(v, b.q[0][i], F)), v: q[1].slice(), big: q[2], hid: q[3], pow: q[4], team: q[5], held: q[6], out: !!q[7], n: q[8] });
  const since = g[10] + (swap || b.g[10] < g[10] ? 0 : (b.g[10] - g[10]) * F); Object.assign(M, { phase: g[0], phaseT: g[1], pts: g[2].slice(), order: [g[3]], sv: 0, mut: g[4], x2: g[5], rally: g[6], last: g[7], lastId: g[8], bounces: g[9], pathT: g[11], fuse: g[12], longest: g[13], played: g[14], win: g[15], boxX: g[16], over: !!g[17], toss: swap || b.g[18] < g[18] ? g[18] : mid(g[18], b.g[18], F), haz: a.z, fx: a.fx.map((o) => { const n = o.type === 'deco' && !swap && b.fx.find((k) => k.type === 'deco' && k.k === o.k); return n ? { ...o, x: mid(o.x, n.x, F), y: mid(o.y, n.y, F), z: mid(o.z, n.z, F) } : o; }), gz: a.gz, wave: a.wv || null, star: a.st || null });
  M.t += 1 / 60; M.hitAt = M.t - since; M.path = a.l ? { land: { p: a.l[0], t: a.l[1] }, pts: [] } : null; M.plan = a.pl ? { mine: true, x: a.pl[0], z: a.pl[1], t: a.pl[2], smash: a.pl[3] } : null;
}
