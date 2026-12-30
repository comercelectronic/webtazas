// Multijugador. Dos caminos con los mismos mensajes:
//  · ciudad pública: por el servidor de /servidor (WebSocket). Nadie ve la dirección IP de nadie. Si no hay servidor puesto, se juega solo con la colla.
//  · sala de amigos: con un código. Si hay servidor va por él; si no, directa entre navegadores (WebRTC, trystero).
// No hay chat: solo ocho gestos. Los nombres los pone el juego, salvo el de la cuenta de CrazyGames, que el servidor comprueba.
import { okC } from './colles.js';
import { VEH, PAINTS } from './datos.js';
import { RARE } from './progres.js';
import { CHARS } from './gente.js';
import { EMO } from './colla.js';
/** Dirección del servidor, por ejemplo 'wss://barcelona-drift.fly.dev'. Vacío = sin ciudad pública. Para probar: ?srv=ws://localhost:8787 */
export const SERVIDOR = '';
const LOCAL = k => new URLSearchParams(location.search).get(k)?.match(/^wss?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/)?.[0], PROVA = LOCAL('rele');      // solo direcciones locales, para las pruebas
export const BYTES = 15, HZ = 10; const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const BICHOS = ['Gat', 'Cotorra', 'Senglar', 'Tauró', 'Ratpenat', 'Drac', 'Gavina', 'Colom', 'Dofí', 'Granota', 'Guineu', 'Mussol'];
export const nomDe = n => { n = Math.abs(n | 0) % 10800; return `${BICHOS[n % 12]} ${100 + (n / 12 | 0)}`; };
const okU = u => typeof u === 'string' && /^[\w.]{3,24}$/.test(u) ? u : null;
export const okL = l => Array.isArray(l) && l.length === 4 && VEH[l[0]] && [1, 2, 3].includes(l[1]) && (RARE[l[2]] && typeof l[2] === 'string' || Number.isInteger(l[2]) && l[2] >= 0 && l[2] < PAINTS.length) && CHARS[l[3]] ? l : null;
const okP = p => Array.isArray(p) && p.length === 2 ? [Math.min(1e7, Math.max(0, +p[0] || 0)), Math.min(600, Math.max(0, +p[1] || 0))] : null;
export const okS = s => typeof s === 'string' && /^[A-Z2-9]{5}$/.test(s) ? s : null;
export const codi = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(5)); return [...b].map(v => A[v % A.length]).join(''); };
/** Estado de un jugador en 15 bytes: banderas, x, z, altura, rumbo, velocidad, rueda, inclinación. */
export function pack(s, dv, o = 0) { dv.setUint8(o, s.fl); dv.setFloat32(o + 1, s.x, true); dv.setFloat32(o + 5, s.z, true); dv.setInt16(o + 9, clamp(Math.round(s.up * 100), -3e4, 3e4), true); dv.setUint8(o + 11, Math.round(((s.a % TAU) + TAU) % TAU / TAU * 256) & 255); dv.setInt8(o + 12, clamp(Math.round(s.v * 2.5), -127, 127)); dv.setUint8(o + 13, clamp(Math.round(s.wh * 180), 0, 255)); dv.setInt8(o + 14, clamp(Math.round(s.l * 100), -127, 127)); }
export function unpackS(dv, o = 0) { return { fl: dv.getUint8(o), x: dv.getFloat32(o + 1, true), z: dv.getFloat32(o + 5, true), up: dv.getInt16(o + 9, true) / 100, a: dv.getUint8(o + 11) / 256 * TAU, v: dv.getInt8(o + 12) / 2.5, wh: dv.getUint8(o + 13) / 180, l: dv.getInt8(o + 14) / 100 }; }
// ---------- caminos ----------
class Servidor {
  constructor(url, sala, hola, on) {
    this.on = on; this.priv = !!sala; const w = this.w = new WebSocket(`${url}/?v=1${sala ? '&sala=' + sala : ''}`); w.binaryType = 'arraybuffer'; w.onopen = () => w.send(JSON.stringify({ t: 'h', ...hola })); w.onclose = w.onerror = () => { if (!this.end) { this.end = 1; on.fi(); } };
    w.onmessage = e => { if (typeof e.data !== 'string') { const d = new DataView(e.data), n = (d.byteLength - 1) / (BYTES + 1); if (d.byteLength < 1 || n !== Math.floor(n)) return; for (let i = 0; i < n; i++) on.st(d.getUint8(1 + i * (BYTES + 1)), unpackS(d, 2 + i * (BYTES + 1))); return; } let m; try { m = JSON.parse(e.data); } catch { return; } if (m.t === 'b') { this.id = m.id; on.dins(m.sala, m.u); for (const p of m.P) on.nou(p.id, p); } else if (m.t === 'e') on.nou(m.id, m); else if (m.t === 'a') on.adeu(m.id); else if (m.t === 'm') on.emo(m.id, m.e); else if (m.t === 'l') on.nou(m.id, m); else if (m.t === 'q') on.pts(m.id, m.p); else if (m.t === 'r') on.rang(m.L, m.y, m.C, m.W); };
  }
  bin(b) { if (this.w.readyState === 1 && this.w.bufferedAmount < 4000) this.w.send(b); }
  msg(m) { if (this.w.readyState === 1) this.w.send(JSON.stringify(m)); }
  tanca() { this.end = 1; this.w.close(); }
}
class Directe {              // sin servidor: malla entre amigos, hasta ocho
  constructor(sala, hola, on) { this.on = on; this.hola = hola; this.end = 0; this.priv = true; import('./trystero.min.js').then(({ joinRoom }) => { if (this.end) return; const r = this.r = joinRoom({ appId: 'barcelona-drift.v1', password: sala, maxUsers: 8, identity: 'none', ...(PROVA ? { relayConfig: { urls: [PROVA] } } : {}) }, sala), h = this.h = r.makeAction('h'), s = this.s = r.makeAction('s'), m = this.m = r.makeAction('m'), id = c => c.peerId; h.onMessage((d, c) => on.nou(id(c), d || {})); s.onMessage((d, c) => { const b = d instanceof ArrayBuffer ? new DataView(d) : d?.buffer ? new DataView(d.buffer, d.byteOffset, d.byteLength) : null; if (b?.byteLength === BYTES) on.st(id(c), unpackS(b)); }); m.onMessage((d, c) => on.emo(id(c), d)); r.onPeerJoin(c => { h.send(this.hola, { target: c.peerId }).catch(() => { }); }); r.onPeerLeave(c => on.adeu(c.peerId)); r.onError?.(() => { }); on.dins(sala); }).catch(() => { if (!this.end) { this.end = 1; on.fi(); } }); }
  bin(b) { this.s?.send(new Uint8Array(b.slice(0))).catch(() => { }); }
  msg(m) { if (m.t === 'm') this.m?.send(m.e).catch(() => { }); else if (m.t === 'l' || m.t === 'p') { if (m.t === 'l') this.hola.l = m.l; else this.hola.p = [m.v, m.w]; this.h?.send(this.hola).catch(() => { }); } }
  tanca() { this.end = 1; this.r?.leave?.().catch?.(() => { }); }
}
// ---------- cliente ----------
export class Xarxa {
  constructor(G) { this.G = G; this.J = new Map(); this.st = 'off'; this.sala = null; this.t = 0; this.buf = new DataView(new ArrayBuffer(BYTES)); this.R = null; this.re = 0; this.srv = LOCAL('srv') || SERVIDOR; }
  get hiHa() { return !!this.srv; }
  get L() { return [...this.J.values()]; }
  /** sala: código de amigos, o null para la ciudad pública. */
  async entra(sala = null) {
    this.surt(true); if (!sala && !this.srv) { this.st = 'sol'; return; } this.st = 'va'; this.priv = !!sala; this.sala = sala; const G = this.G, tok = await G.token?.(), hola = { n: G.S.nid, l: G.look(), u: G.user || undefined, c: G.colla?.() || undefined, k: this.srv ? tok || undefined : undefined }, me = this.tk = {}, on = {
      dins: (s, u) => { if (this.tk !== me) return; this.st = 'on'; this.re = 0; this.sala = s; this.priv = !!sala; G.dins(s, !!sala); this.nom = u || G.user || nomDe(G.S.nid); }, fi: () => { if (this.tk !== me) return; this.J.clear(); this.st = 'ko'; this.c = null; this.again = 4 + Math.min(60, 4 * 2 ** this.re++); this.want = sala; G.canvi(); },
      nou: (id, p) => { if (this.tk !== me || this.J.size > 63) return; const l = okL(p.l) || ['gat', 1, 0, 'nil'], n = okU(p.u) || nomDe(p.n), j = this.J.get(id), lk = [l[0], l[1], l[2], l[3]]; if (j) { j.lk = lk; j.n = n; if (p.p) j.p = okP(p.p); return; } this.J.set(id, { id, n, lk, real: 1, p: okP(p.p), x: 1e9, z: 0, a: 0, v: 0, wh: 0, l: 0, up: 0, q: [] }); G.canvi(n); },
      pts: (id, p) => { const j = this.J.get(id); if (j && this.tk === me) j.p = okP(p); },
      adeu: id => { if (this.tk !== me) return; this.J.delete(id); G.canvi(); }, st: (id, s) => { const j = this.J.get(id); if (!j || this.tk !== me || !(Math.abs(s.x) < 8000 && Math.abs(s.z) < 8000)) return; s.t = performance.now() / 1000; j.q.push(s); if (j.q.length > 12) j.q.shift(); },
      emo: (id, e) => { const j = this.J.get(id); if (j && this.tk === me && EMO[e] && j.x < 1e8 && !(j.et > performance.now() - 500)) { j.et = performance.now(); G.emote(j, e); } }, rang: (L, y, C, W) => { if (this.tk === me && Array.isArray(L)) { const fila = q => ({ n: okU(q[0]) || nomDe(q[0]), v: Math.max(0, +q[1] || 0), lk: okL(q[2]) || ['gat', 1, 0, 'nil'], real: 1, me: q[3] === 1 }); this.W = Array.isArray(W) ? W.slice(0, 10).map(fila) : null; this.RC = C && typeof C === 'object' ? Object.fromEntries(Object.entries(C).filter(e => okC(e[0])).map(([k, v]) => [k, Math.max(0, +v || 0)])) : null; this.R = L.slice(0, 10).map(fila); this.pos = y | 0; } },
    }; if (this.tk !== me) return; this.c = this.srv ? new Servidor(this.srv, sala, hola, on) : new Directe(sala, hola, on);
  }
  surt(q) { this.tk = null; this.c?.tanca(); this.c = null; this.J.clear(); this.sala = null; this.priv = false; this.R = this.W = this.RC = null; this.lp = ''; this.st = 'off'; this.again = 0; if (!q) this.G.fora(); }
  look() { this.c?.msg({ t: 'l', l: this.G.look(), c: this.G.colla?.() || undefined }); }
  emo(e) { this.c?.msg({ t: 'm', e }); }
  /** Euros de la semana y mejor caballito: en la ciudad pública los ordena el servidor; en una sala se los pasan los amigos entre ellos. */
  punts(v, w) { v = Math.round(v); w = Math.round(w * 10) / 10; const k = `${v},${w},${this.J.size}`; if (this.st !== 'on' || this.priv && k === this.lp) return; this.lp = k; this.c?.msg({ t: 'p', v, w }); }
  step(dt, me) {
    if (this.again > 0 && (this.again -= dt) <= 0) this.entra(this.want); this.t -= dt; if (this.st === 'on' && this.t <= 0) { this.t = 1 / HZ; pack(me, this.buf); const k = `${me.x.toFixed(2)},${me.z.toFixed(2)},${me.fl},${me.a.toFixed(2)}`; if (k !== this.lk || (this.hb = (this.hb || 0) + 1) > 12) { this.lk = k; this.hb = 0; this.c.bin(this.buf.buffer); } }
    const now = performance.now() / 1000 - .16; for (const j of this.J.values()) {            // se dibuja 160 ms por detrás para poder interpolar
      const q = j.q; if (!q.length) continue; while (q.length > 2 && q[1].t <= now) q.shift(); const a = q[0], b = q[1]; let k = 0, e = a; if (b) { k = clamp((now - a.t) / Math.max(.02, b.t - a.t), 0, 1.0); e = b; } const far = b && Math.hypot(b.x - a.x, b.z - a.z) > 25; if (far) k = 1; let da = e.a - a.a; da -= Math.round(da / TAU) * TAU; const ex = b ? 0 : clamp(now - a.t, 0, .35);
      j.x = a.x + (e.x - a.x) * k + Math.sin(a.a) * a.v * ex; j.z = a.z + (e.z - a.z) * k + Math.cos(a.a) * a.v * ex; j.a = a.a + da * k; j.v = e.v; j.wh = a.wh + (e.wh - a.wh) * k; j.l = a.l + (e.l - a.l) * k; j.up = a.up + (e.up - a.up) * k; j.dr = !!(e.fl & 4); j.ch = !!(e.fl & 16); if (e.fl & 64 || now - q.at(-1).t > 12) j.x = 1e9;
    }
  }
}
