/* Cita: cómo se encuentran dos navegadores que no se conocen, sin servidor propio. Hay dos maneras, con las mismas llamadas:
   - Nostr: servidores públicos de avisos, varios a la vez por si alguno falla. Reenvían y no guardan nada (avisos efímeros).
     Las direcciones de cada uno viajan cifradas y solo las lee la otra persona. Después el partido va directo.
   - Tablon: dentro de una página de Claude no se puede salir a la red, y ahí se usa la sala que presta la propia página.
   listen(tema) escucha un tema; send(tema, aviso) lo lee quien escuche; tell(id, aviso) es para una sola persona. */
import * as secp from '@noble/secp256k1';
/** Servidores probados. Para las pruebas se cambian con window.PZ_CITAS. */
export const RELAYS = ['wss://relay.primal.net', 'wss://relay.snort.social', 'wss://relay.nostr.net', 'wss://relay.ditto.pub', 'wss://relay.nostr.com'];
const KIND = 25050, te = new TextEncoder(), td = new TextDecoder(), rnd = (n) => crypto.getRandomValues(new Uint8Array(n)), hex = (u) => [...u].map((v) => v.toString(16).padStart(2, '0')).join(''), bin = (h) => Uint8Array.from(h.match(/../g) || [], (v) => parseInt(v, 16));
const b64 = (u) => { let s = ''; for (const v of u) s += String.fromCharCode(v); return btoa(s); }, un64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)), sha = async (u) => new Uint8Array(await crypto.subtle.digest('SHA-256', u)), own = (id) => 'palazoo-' + id.slice(0, 32);

export class Nostr {
  /** on: { msg(tema, aviso, de), up(), fail() } */
  constructor(on, urls = RELAYS) { Object.assign(this, { on, urls, id: '', topics: new Set(), seen: new Set(), socks: [], wait: [], keys: new Map(), dead: false, tries: new Map() }); }
  async open() { try { this.sk = rnd(32); this.id = hex(secp.schnorr.getPublicKey(this.sk)); } catch (e) { return this.on.fail(); } if (this.dead) return; this.topics.add(own(this.id)); this.fails = setTimeout(() => { if (!this.dead && !this.live.length) this.on.fail(); }, 9000); for (const u of this.urls) this.dial(u); }
  get live() { return this.socks.filter((s) => s.readyState === 1); }
  dial(u) {
    if (this.dead) return; let s; try { s = new WebSocket(u); } catch (e) { return; } this.socks.push(s); const slow = setTimeout(() => s.close(), 8000);
    s.onopen = () => { clearTimeout(slow); this.tries.set(u, 0); this.sub(s); for (const m of this.wait) s.send(m.t); this.wait = this.wait.filter((m) => performance.now() - m.at < 5000); if (!this.up) { this.up = true; clearTimeout(this.fails); this.on.up(); } };
    s.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m[0] === 'EVENT' && m[2]) this.take(m[2]); };
    s.onclose = () => { clearTimeout(slow); this.socks = this.socks.filter((k) => k !== s); const n = (this.tries.get(u) || 0) + 1; this.tries.set(u, n); if (!this.dead && n < 7) setTimeout(() => this.dial(u), 900 * 2 ** n); };
  }
  sub(s) { s.send(JSON.stringify(['REQ', 'p', { kinds: [KIND], '#t': [...this.topics] }])); }
  listen(t) { if (this.topics.has('palazoo-' + t)) return; this.topics.add('palazoo-' + t); this.live.forEach((s) => this.sub(s)); }
  unlisten(t) { if (this.topics.delete('palazoo-' + t)) this.live.forEach((s) => this.sub(s)); }
  async take(ev) {
    if (this.dead || !ev || typeof ev.id !== 'string' || typeof ev.content !== 'string' || ev.content.length > 3e4 || !/^[0-9a-f]{64}$/.test(ev.pubkey) || ev.pubkey === this.id || this.seen.has(ev.id)) return; this.seen.add(ev.id); if (this.seen.size > 3000) this.seen = new Set([...this.seen].slice(-1000));
    const t = ((Array.isArray(ev.tags) ? ev.tags : []).find((k) => k[0] === 't') || [])[1]; if (!this.topics.has(t)) return; const mine = t === own(this.id); try { const m = JSON.parse(mine ? await this.dec(ev.pubkey, ev.content) : ev.content); if (!this.dead && m && typeof m === 'object') this.on.msg(mine ? '' : t.slice(8), m, ev.pubkey); } catch (e) { /* no es para mí o está roto */ }
  }
  async post(t, content) {
    if (this.dead) return; const at = Math.floor(Date.now() / 1000), tags = [['t', t]], id = await sha(te.encode(JSON.stringify([0, this.id, at, KIND, tags, content]))), sig = hex(await secp.schnorr.signAsync(id, this.sk)), txt = JSON.stringify(['EVENT', { id: hex(id), pubkey: this.id, created_at: at, kind: KIND, tags, content, sig }]);
    this.live.forEach((s) => s.send(txt)); if (this.live.length < this.urls.length) this.wait = [...this.wait, { t: txt, at: performance.now() }].slice(-6);
  }
  send(t, m) { return this.post('palazoo-' + t, JSON.stringify(m)); }
  async tell(to, m) { const iv = rnd(12), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await this.key(to), te.encode(JSON.stringify(m)))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12); return this.post(own(to), b64(u)); }
  /** Clave que solo pueden calcular las dos personas. */
  async key(id) { if (!this.keys.has(id)) this.keys.set(id, await crypto.subtle.importKey('raw', await sha(secp.getSharedSecret(this.sk, bin('02' + id)).slice(1)), 'AES-GCM', false, ['encrypt', 'decrypt'])); return this.keys.get(id); }
  async dec(from, t) { const u = un64(t); return td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, await this.key(from), u.slice(12))); }
  close() { this.dead = true; clearTimeout(this.fails); for (const s of this.socks) { s.onclose = null; s.close(); } this.socks = []; }
}

/** La sala de una página de Claude: cada uno tiene un cartel que ven los demás. En él van los últimos avisos, numerados, y el estado del partido. */
export class Tablon {
  constructor(on, room) { Object.assign(this, { on, room, id: '', topics: new Set(), out: [], n: 0, got: new Map(), links: new Map(), dead: false, relay: true }); }
  open() {
    this.off = this.room.onPeers(({ peers, left }) => { if (this.dead) return; const me = peers.find((p) => p.sameTab); if (me && !this.id) { this.id = me.peer; this.on.up(); } for (const p of left) { const l = this.links.get(p.peer); if (l) l.on.close(); } for (const p of peers) if (!p.sameTab) this.read(p); }, () => { if (!this.dead) this.on.fail(); });
    setTimeout(() => { if (!this.dead && !this.id) this.on.fail(); }, 9000);
  }
  read(p) {
    const b = p.presence || {}, l = this.links.get(p.peer); let last = this.got.has(p.peer) ? this.got.get(p.peer) : -1;
    if (Array.isArray(b.m)) for (const k of b.m) { if (!Array.isArray(k) || !(k[0] > last)) continue; last = k[0]; const [, to, m] = k; if (!m || typeof m !== 'object') continue; if (to === '>' + this.id) { if (l && m.d) l.take(m.d); else if (!m.d) this.on.msg('', m, p.peer); } else if (this.topics.has(to)) this.on.msg(to, m, p.peer); }
    this.got.set(p.peer, last); if (l && b.s && b.s !== l.was) { l.was = b.s; l.take(b.s); }
  }
  push(to, m) { if (this.dead) return; const now = performance.now(); this.out.push({ at: now, k: [++this.n, to, m] }); this.out = this.out.filter((o, i) => now - o.at < 2500 || i > this.out.length - 3); while (this.out.length > 1 && JSON.stringify(this.out.map((o) => o.k)).length > 2700) this.out.shift(); this.set({ m: this.out.map((o) => o.k) }); }
  set(o) { this.room.presence(o).catch(() => { /* se reintenta con el siguiente */ }); }
  listen(t) { this.topics.add(t); } unlisten(t) { this.topics.delete(t); }
  send(t, m) { this.push(t, m); } tell(id, m) { this.push('>' + id, m); }
  close() { this.dead = true; if (this.off) this.off(); this.set({ m: null, s: null }); }
}
/** Conexión con una persona a través del tablón. */
export class Hilo {
  constructor(b, id, on) { Object.assign(this, { b, id, on, up: false, seen: performance.now(), dead: false }); b.links.set(id, this); setTimeout(() => { if (!this.dead) { this.up = true; on.open(); } }, 60); }
  take(m) { this.seen = performance.now(); this.on.msg(m); }
  say(m) { if (!this.dead) this.b.push('>' + this.id, { d: m }); }
  fast(m) { if (!this.dead) this.b.set({ s: m }); }
  close() { this.dead = true; this.up = false; this.b.links.delete(this.id); }
}
