/* Red: la liga de amigos con código, y la conexión directa entre navegadores. */
import { portal, inFrame } from './portal.js';
export async function api(a, o = {}) {
  if (!portal.api) throw Object.assign(new Error('sin red'), { code: 'off' }); const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); let r, j;
  try { r = await fetch(portal.api, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ a, ...o }), signal: c.signal }); j = await r.json(); } catch (e) { throw Object.assign(new Error('sin red'), { code: 'off' }); } finally { clearTimeout(t); }
  if (!r.ok) throw Object.assign(new Error(j.error), { code: j.error }); return j;
}
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
export const canLive = () => (portal.sinRed ? false : inFrame ? !!portal.board : typeof RTCPeerConnection === 'function' && typeof WebSocket === 'function' && !!(window.crypto && crypto.subtle));
/** Espera a tener las direcciones del navegador: 1,6 s si ya hay una que sirva desde fuera de casa, y hasta 3,6 s si la red va lenta. Sin ella solo conectan dos en la misma wifi. */
const gather = (pc) => new Promise((r) => { if (pc.iceGatheringState === 'complete') return r(); const t0 = performance.now(), fin = () => { clearInterval(t); r(); }, t = setInterval(() => { const s = performance.now() - t0; if (pc.iceGatheringState === 'complete' || s > 3600 || (s > 1600 && /typ (srflx|relay)/.test((pc.localDescription || {}).sdp || ''))) fin(); }, 60); });

/** Conexión directa con otro navegador, con dos canales: uno seguro para mensajes y sucesos, y otro rápido, que puede perder paquetes, para posiciones y botones. */
export class Enlace {
  /** on: { open(), msg(m), close() } */
  constructor(on) { Object.assign(this, { on, up: false, dead: false, seen: performance.now() }); const pc = this.pc = new RTCPeerConnection({ iceServers: ICE }); pc.onconnectionstatechange = () => { if (/failed|closed/.test(pc.connectionState)) this.lost(); }; }
  wire(ch) { if (ch.label === 'a') this.a = ch; else this.u = ch; ch.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (!m || typeof m !== 'object') return; this.seen = performance.now(); if (!this.dead) this.on.msg(m); }; ch.onclose = () => this.lost(); ch.onopen = () => { if (!this.up && !this.dead && this.a && this.u && this.a.readyState === 'open' && this.u.readyState === 'open') { this.up = true; this.seen = performance.now(); this.on.open(); } }; }
  /** Quien entra propone y quien tiene la sala contesta. */
  async offer() { const pc = this.pc; this.wire(pc.createDataChannel('a')); this.wire(pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); await gather(pc); return pc.localDescription.sdp; }
  async answer(sdp) { const pc = this.pc; pc.ondatachannel = (e) => this.wire(e.channel); await pc.setRemoteDescription({ type: 'offer', sdp }); await pc.setLocalDescription(await pc.createAnswer()); await gather(pc); return pc.localDescription.sdp; }
  accept(sdp) { return this.pc.setRemoteDescription({ type: 'answer', sdp }); }
  say(m) { if (this.a && this.a.readyState === 'open') try { this.a.send(JSON.stringify(m)); } catch (e) { /* se ha cortado */ } }
  fast(m) { if (this.u && this.u.readyState === 'open' && this.u.bufferedAmount < 6e4) try { this.u.send(JSON.stringify(m)); } catch (e) { /* se ha cortado */ } }
  lost() { if (this.dead) return; this.close(); this.on.close(); }
  close() { if (this.dead) return; this.dead = true; this.up = false; setTimeout(() => this.pc.close(), 250); }
}
