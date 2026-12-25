/* Red: la liga de amigos y los partidos en directo. El partido lo calcula quien invita; quien entra manda sus botones y
   recibe la pista ya girada, así que cada uno se ve abajo y de azul. Los dos navegadores hablan directamente. */
import { clamp } from './sim.mjs';
import { portal } from './portal.js';
import { newId } from './amigos.mjs';
export async function api(a, o = {}) {
  if (!portal.api) throw Object.assign(new Error('sin red'), { code: 'off' }); const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); let r, j;
  try { r = await fetch(portal.api, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ a, ...o }), signal: c.signal }); j = await r.json(); } catch (e) { throw Object.assign(new Error('sin red'), { code: 'off' }); } finally { clearTimeout(t); }
  if (!r.ok) throw Object.assign(new Error(j.error), { code: j.error }); return j;
}
export const canLive = () => !!portal.api && typeof RTCPeerConnection === 'function';
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }], nap = (ms) => new Promise((r) => setTimeout(r, ms));
/** Espera a tener las direcciones del navegador, como mucho 2,5 s. */
const gather = (pc) => new Promise((r) => { if (pc.iceGatheringState === 'complete') return r(); const t = setTimeout(r, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }); });

export class Live {
  /** on: { code, near, open, msg, state, gone, fail } */
  constructor(on) { Object.assign(this, { on, key: newId(20), dead: false, up: false, host: false, code: '', pc: null, buf: [], evs: [], off: null, late: [], delay: 70, inp: null, seen: 0, sent: 0 }); }
  peer() {
    if (this.pc) { this.pc.onconnectionstatechange = null; this.pc.close(); } const pc = this.pc = new RTCPeerConnection({ iceServers: ICE });
    pc.onconnectionstatechange = () => { if (pc !== this.pc) return; if (/failed|closed/.test(pc.connectionState)) { if (this.up) this.bye(); else this.broke = true; } }; return pc;
  }
  /** Dos canales: uno seguro para mensajes y sucesos, y otro rápido, que puede perder paquetes, para posiciones y botones. */
  wire(ch) { if (ch.label === 'a') this.a = ch; else this.u = ch; ch.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } this.seen = performance.now(); this.take(m); }; ch.onclose = () => { if (this.up) this.bye(); }; ch.onopen = () => { if (!this.up && this.a && this.u && this.a.readyState === 'open' && this.u.readyState === 'open') { this.up = true; this.seen = performance.now(); this.on.open(); } }; }
  async open() {
    this.host = true; try { this.code = (await api('abrir', { key: this.key })).code; if (this.dead) return this.shut(); this.on.code(this.code); let done = 0; const t0 = performance.now();
      while (!this.dead && !this.up) { await nap(1800); if (this.dead || this.up) break; if (performance.now() - t0 > 9.5 * 60e3) return this.end('late'); let r; try { r = await api('mirar', { code: this.code, key: this.key }); } catch (e) { if (e.code === 'code') return this.end('late'); continue; }
        if (r.sdp && r.n !== done) { done = r.n; this.on.near(); const pc = this.peer(); pc.ondatachannel = (e) => this.wire(e.channel); await pc.setRemoteDescription({ type: 'offer', sdp: r.sdp }); await pc.setLocalDescription(await pc.createAnswer()); await gather(pc); await api('contestar', { code: this.code, key: this.key, n: r.n, sdp: pc.localDescription.sdp }); } }
      this.shut(); } catch (e) { this.end(e.code || 'off'); }
  }
  async join(code) {
    this.code = code; try { for (let k = 0; k < 3 && !this.dead && !this.up; k++) { this.broke = false; const pc = this.peer(); this.wire(pc.createDataChannel('a')); this.wire(pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); await gather(pc); await api('entrar', { code, key: this.key, sdp: pc.localDescription.sdp }); let sdp = null; const t0 = performance.now();
        while (!this.dead && !sdp) { if (performance.now() - t0 > 5 * 60e3) return this.end('late'); await nap(1300); try { sdp = (await api('esperar', { code, key: this.key })).sdp; } catch (e) { if (e.code !== 'off') throw e; } } if (this.dead) return; this.on.near(); await pc.setRemoteDescription({ type: 'answer', sdp }); for (let i = 0; i < 60 && !this.up && !this.broke && !this.dead; i++) await nap(250); }
      if (!this.up && !this.dead) this.end('p2p'); } catch (e) { this.end(e.code || 'off'); }
  }
  shut() { if (this.host && this.code) api('cerrar', { code: this.code, key: this.key }).catch(() => { /* caduca sola */ }); }
  end(why) { if (this.dead) return; this.close(); this.on.fail(why); }
  bye() { if (this.dead) return; this.close(); this.on.gone(); }
  close() { if (this.dead) return; const was = this.up; if (was) this.say({ k: 'adios' }); this.dead = true; this.up = false; if (!was) this.shut(); const pc = this.pc; setTimeout(() => { if (pc) pc.close(); }, 250); }
  say(m) { if (this.a && this.a.readyState === 'open') try { this.a.send(JSON.stringify(m)); } catch (e) { /* se ha cortado */ } }
  fast(m) { if (this.u && this.u.readyState === 'open' && this.u.bufferedAmount < 6e4) try { this.u.send(JSON.stringify(m)); } catch (e) { /* se ha cortado */ } }
  take(m) {
    if (m.k === 'adios') return this.bye(); if (m.k === 'i') { if (!this.inp || m.n > this.inp.n) this.inp = { ...m, at: performance.now() }; return; }
    if (m.k === 's') { const now = performance.now(), d = m.w - now; this.late.push([now, d]); while (this.late.length > 1 && now - this.late[0][0] > 3000) this.late.shift(); this.off = Math.max(...this.late.map((v) => v[1])); const l = this.late.map((v) => this.off - v[1]).sort((a, b) => a - b), j = l[Math.floor(l.length * .92)] || 0; this.delay += (clamp(48 + j * 1.15, 55, 220) - this.delay) * .05; const b = this.buf; if (!b.length || m.w > b[b.length - 1].w) b.push(m); else { const i = b.findIndex((q) => q.w > m.w); if (b[i - 1] && b[i - 1].w !== m.w) b.splice(i, 0, m); } while (b.length > 90) b.shift(); return; }
    if (m.k === 'e') { this.evs.push(...m.l.map((e) => ({ w: m.w, e }))); return; } this.on.msg(m);
  }
  reset() { this.buf = []; this.evs = []; this.inp = null; this.sent = 0; }
  /** Lo que ha pulsado quien entra. Si deja de llegar, se queda quieto. */
  get remote() { const i = this.inp; return i && performance.now() - i.at < 450 ? { mx: clamp(+i.x || 0, -1, 1), mz: clamp(+i.z || 0, -1, 1), hit: !!i.h, lob: !!i.l, power: !!i.p, ax: typeof i.a === 'number' ? clamp(i.a, -1, 1) : null, go: i.g ? 1 : 0, flat: i.f ? 1 : 0, ch: clamp(+i.c || 0, 0, 2) } : { mx: 0, mz: 0, ax: null }; }
  press(i) { this.fast({ k: 'i', n: ++this.sent, x: Math.round(-i.mx * 100) / 100, z: Math.round(-i.mz * 100) / 100, h: i.hit ? 1 : 0, l: i.lob ? 1 : 0, p: i.power ? 1 : 0, a: i.ax === null || i.ax === undefined ? null : Math.round(-i.ax * 100) / 100, g: i.go ? 1 : 0, f: i.flat ? 1 : 0, c: Math.round((i.ch || 0) * 100) / 100 }); }
  /** Quien calcula: manda sucesos enseguida y el estado unas 30 veces por segundo. */
  cast(M, plan, evs) { const w = performance.now(); if (evs && evs.length) this.say({ k: 'e', w, l: evs.map((e) => turnEvent(e, M)) }); if (w - this.sent > 31 || (evs && evs.length)) { this.sent = w; this.fast({ k: 's', w, ...turn(M, plan) }); } }
  /** Quien entra: deja en M cómo estaba la pista hace un momento y devuelve los sucesos que ya tocan. */
  play(M) {
    const b = this.buf; if (!b.length) return []; const t = performance.now() + this.off - this.delay; while (b.length > 2 && b[1].w <= t) b.shift(); const p = b[0], q = b[1] || p, f = q.w > p.w ? clamp((t - p.w) / (q.w - p.w), 0, 1) : 0; put(M, p, q, f); const out = []; while (this.evs.length && this.evs[0].w <= t) out.push(this.evs.shift().e); return out;
  }
}

// ---------- Estado girado media vuelta ----------
const r2 = (v) => Math.round(v * 100) / 100, r3 = (v) => Math.round(v * 1000) / 1000, WANT = ['', 'hit', 'lob'], half = (M) => M.men.length / 2, who = (id, M) => (id < 0 ? id : (id + half(M)) % M.men.length), tm = (t) => (t === 0 || t === 1 ? 1 - t : t), vec = (p) => [r3(-p[0]), r3(p[1]), r3(-p[2])];
const spun = (o) => { const c = { ...o }; for (const k of ['x', 'z', 'x0', 'v', 'd']) if (typeof c[k] === 'number') c[k] = r3(-c[k]); for (const k of ['y', 's', 'f', 't', 't0', 'w', 'r']) if (typeof c[k] === 'number') c[k] = r3(c[k]); if ('team' in c) c.team = tm(c.team); delete c.see; delete c.wet; return c; };
export function turnEvent(e, M) { const c = { ...e }; for (const k of ['id']) if (k in c) c[k] = who(c[k], M); for (const k of ['team', 'by', 'side']) if (k in c) c[k] = tm(c[k]); for (const k of ['p', 'p2']) if (c[k]) c[k] = vec(c[k]); if (typeof c.d === 'number') c.d = -c.d; if (c.type === 'warp') c.i = c.i ? 1 : 0; return c; }
export function turn(M, plan) {
  const h = half(M), n = M.men.length, q = M.ball, L = M.path && M.path.land;
  return { m: M.men.map((_, i) => { const b = M.men[(i + h) % n], g = b.hitT < 1.2 && b.swing; return [r3(-b.x), r3(-b.z), r3(b.y), r2(-b.vx), r2(-b.vz), WANT.indexOf(b.want), r2(b.charge), r2(Math.min(9, b.hitT)), r2(Math.max(0, b.dive)), r2(b.stun), b.mood, b.sup ? 1 : 0, r2(b.fast), r2(b.sz), r2(b.slip), Math.floor(b.energy), r2(-(b.ax || 0)), r2(-(b.az || 0)), b.stats.win, b.stats.smash, b.stats.pow, g ? [g.kind, -g.side, r2(g.y), vec(g.p)] : 0]; }),
    q: [vec(q.p), [r2(-q.v[0]), r2(q.v[1]), r2(-q.v[2])], q.big, q.hid, q.pow, tm(q.team), q.held, q.out ? 1 : 0, q.n || 0], g: [M.phase, r2(M.phaseT), [M.pts[1], M.pts[0]], who(M.serverId, M), M.mut, M.x2, M.rally, tm(M.last), who(M.lastId, M), M.bounces, r3(M.t - (M.hitAt || 0)), r3(M.pathT || 0), r2(M.fuse), M.longest, M.played, tm(M.win), -(M.boxX || 0), M.over ? 1 : 0],
    l: L ? [vec(L.p), r3(L.t)] : 0, z: M.haz.map(spun), fx: M.fx.map(spun), gz: M.gz.map(spun), wv: M.wave ? spun({ d: M.wave.d, x: M.wave.x, t: M.wave.t }) : 0, st: M.star ? spun(M.star) : 0, pl: plan && plan.mine ? [r2(-plan.x), r2(-plan.z), r3(plan.t), plan.smash ? 1 : 0] : 0 };
}
const mid = (a, b, f) => a + (b - a) * f;
/** Deja el estado en M, entre dos paquetes seguidos. */
export function put(M, a, b, f) {
  const far = Math.hypot(a.q[0][0] - b.q[0][0], a.q[0][2] - b.q[0][2]) > 3; const swap = a.g[0] !== b.g[0] || a.g[14] !== b.g[14], F = swap ? 0 : f;
  M.men.forEach((o, i) => { const p = a.m[i], n = b.m[i]; Object.assign(o, { x: mid(p[0], n[0], F), z: mid(p[1], n[1], F), y: mid(p[2], n[2], F), vx: p[3], vz: p[4], want: WANT[p[5]] || '', charge: n[5] === p[5] ? mid(p[6], n[6], F) : p[6], hitT: n[7] >= p[7] ? mid(p[7], n[7], F) : p[7], dive: p[8], stun: p[9], mood: p[10], sup: !!p[11], fast: p[12], sz: p[13], slip: p[14], energy: p[15], ax: p[16], az: p[17] }); Object.assign(o.stats, { win: p[18], smash: p[19], pow: p[20] }); if (p[21]) { const s = p[21]; if (!o.swing || o.swing.w !== s[3][0] + s[3][2]) o.swing = { kind: s[0], side: s[1], y: s[2], p: s[3], w: s[3][0] + s[3][2] }; } });
  const g = a.g, q = a.q; Object.assign(M.ball, { p: far || swap ? q[0].slice() : q[0].map((v, i) => mid(v, b.q[0][i], F)), v: q[1].slice(), big: q[2], hid: q[3], pow: q[4], team: q[5], held: q[6], out: !!q[7], n: q[8] });
  const since = g[10] + (swap || b.g[10] < g[10] ? 0 : (b.g[10] - g[10]) * F); Object.assign(M, { phase: g[0], phaseT: g[1], pts: g[2].slice(), order: [g[3]], sv: 0, mut: g[4], x2: g[5], rally: g[6], last: g[7], lastId: g[8], bounces: g[9], pathT: g[11], fuse: g[12], longest: g[13], played: g[14], win: g[15], boxX: g[16], over: !!g[17], haz: a.z, fx: a.fx, gz: a.gz, wave: a.wv || null, star: a.st || null });
  M.t += 1 / 60; M.hitAt = M.t - since; M.path = a.l ? { land: { p: a.l[0], t: a.l[1] }, pts: [] } : null; M.plan = a.pl ? { mine: true, x: a.pl[0], z: a.pl[1], t: a.pl[2], smash: a.pl[3] } : null;
}
