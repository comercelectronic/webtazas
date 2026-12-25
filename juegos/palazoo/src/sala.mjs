/* Sala en línea: quién juega, en qué sitio y cuándo se empieza. Sin dibujo.
   Una persona tiene la sala (sitio 0) y su navegador calcula el partido; las demás se conectan a ella. Los huecos los juegan bots,
   y si alguien se va o se ausenta, un bot ocupa su lugar para no parar a los demás. */
import * as A from './amigos.mjs';
import { CAST } from './sim.mjs';
import { Flujo, pack, packEvent, press, read, flips } from './estado.mjs';
export const VER = 7, ALONE = 12, SOME = 8, FULL = 3, AGAIN = 15;
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now(), zone = () => Math.round(new Date().getTimezoneOffset() / 180), PL = ['azotea', 'playa', 'selva', 'nieve', 'feria'], word = (v) => (/^[a-z]{1,16}$/.test(v) ? v : '');
/** Deja limpia la ficha de alguien. Lo que llega de fuera pasa siempre por aquí. */
export const person = (o) => { const c = o && A.clean({ ...o, id: 'aaaaaa' }); return c ? { n: c.n, w: c.w, h: c.h, s: c.s, pala: word(o.pala), e: word(o.e), bot: o.bot ? 1 : 0, c: typeof o.c === 'string' ? o.c.slice(0, 400) : '' } : null; };

export class Sala {
  /** me: ficha propia. on: { draw, begin, cast, news(qué, nombre), again(n, de), slow, gone(nombre), fail(por qué), open(código, cabe) }.
      env: { cita(on), link(cita, id, on), board } de dónde salen los avisos y las conexiones. board: sin conexión directa, todo por el tablón. */
  constructor(me, on, env) { Object.assign(this, { me: person(me), on, env, board: !!env.board, host: false, fast: false, size: 1, code: '', v: 0, seats: [], links: new Map(), link: null, round: 0, st: 'busca', place: '', until: 0, bad: new Set(), ads: new Map(), dead: false, more: new Set(), flow: new Flujo(), sent: 0, n: 0, tries: 0, heard: 0, hid: false }); }

  // ---------- Encontrarse ----------
  open(then) { this.cita = this.env.cita({ msg: (...a) => this.hear(...a), up: then, fail: () => this.fail('off') }); this.cita.open(); this.hb = setInterval(() => this.beat(), 1000); }
  /** Partido rápido: con quien esté buscando. */
  quick(size) { this.fast = true; this.size = size; this.open(() => this.search()); }
  create(size) { this.size = size; this.open(() => this.lead()); }
  join(code) { this.code = code; this.open(() => this.knock()); }
  get topic() { return `q${VER}-${this.size}`; } get door() { return `r-${this.code}`; }
  async search() {
    this.host = false; this.st = 'busca'; this.ads.clear(); this.cita.listen(this.topic); this.on.draw(); const t0 = now(); this.cita.send(this.topic, { k: 'hola' }); while (!this.dead && now() - t0 < 2100) { await nap(300); if (now() - t0 > 800 && this.best().some((a) => !a.play)) break; }
    for (const a of this.best().slice(0, 3)) { if (this.dead) return; if (await this.enter(a.id)) return; } if (!this.dead) this.lead();
  }
  best() { const z = zone(); return [...this.ads.values()].filter((a) => a.free > 0 && a.v === VER && !this.bad.has(a.id)).sort((a, b) => a.play - b.play || Math.abs(a.z - z) - Math.abs(b.z - z) || b.n - a.n || a.r - b.r); }
  /** Llama a la puerta de una sala privada hasta que contesten. */
  async knock() {
    let bad = 0; this.cita.listen(this.door); this.on.draw(); for (let i = 0; !this.dead && i < 90; i++) { const a = [...this.ads.values()][0]; if (a) { if (a.v !== VER) return this.fail('old'); if (a.free < 1) return this.fail('full'); if (await this.enter(a.id)) return; if (this.dead) return; if (this.why === 'full') return this.fail('full'); if (++bad > 2) return this.fail('p2p'); this.ads.clear(); } this.cita.send(this.door, { k: 'hola' }); if (i === 8) this.on.slow(); await nap(i ? 1500 : 700); }
    if (!this.dead) this.fail('code');
  }
  /** Abre una sala propia y espera. */
  lead() {
    this.host = true; this.st = 'sala'; this.v = 0; this.code = this.code || Array.from(crypto.getRandomValues(new Uint8Array(4)), (v) => A.ABC[v % A.ABC.length]).join(''); this.seats = Array(this.size * 2).fill(null); this.seats[0] = this.me; this.shout = 0; this.doors(); if (this.fast) this.until = now() + ALONE * 1e3; this.on.draw();
  }
  get free() { let n = this.seats.filter((s, i) => i && (!s || s.bot)).length; for (const p of this.links.values()) if (p.seat < 0 || p.next) n--; return n; }
  get people() { return this.seats.filter((s) => s && !s.bot).length; }
  /** Escucha solo mientras quepa alguien. */
  doors() { const f = this.free > 0; for (const t of [this.door, ...(this.fast ? [this.topic] : [])]) this.cita[f || t === this.door ? 'listen' : 'unlisten'](t); this.on.open(this.code, f); }
  ad(t) { this.cita.send(t, { k: 'ad', v: VER, free: this.free, n: this.people, play: this.st === 'sala' ? 0 : 1, z: zone() }); }
  hear(t, m, id) {
    if (this.dead) return; if (!t) { if (m.k === 'of') this.admit(id, m); else if (m.k === 'an' && this.ask && this.ask.id === id) this.ask.got(m); return; }
    if (m.k === 'hola' && this.host) { const h = this.heard; if (t === this.door) this.ad(t); else if (this.free > 0) setTimeout(() => { if (!this.dead && this.host && this.free > 0 && this.heard - h < 3) this.ad(t); }, this.st === 'sala' ? Math.random() * 150 : 200 + Math.random() * 500); }
    if (m.k === 'ad') { this.heard++; const a = { id, v: m.v, free: m.free | 0, n: m.n | 0, play: m.play ? 1 : 0, z: +m.z || 0, r: Math.random() }; this.ads.set(id, a); if (this.host && this.fast && this.st === 'sala' && !this.links.size && t === this.topic && a.v === VER && a.free > 0 && !a.play && !this.bad.has(id) && (a.n > 1 || id < this.cita.id)) this.yield(id); }
  }
  /** Dos personas solas, cada una en su sala: una de las dos se pasa a la otra. */
  async yield(id) { this.host = false; this.st = 'busca'; this.until = 0; this.seats = []; this.cita.unlisten(this.door); this.on.open('', false); this.code = ''; this.on.draw(); if (!(await this.enter(id)) && !this.dead) this.search(); }
  enter(id) {
    return new Promise((ok) => {
      const n = ++this.tries; let link = null, over = false; const done = (v) => { if (over) return; over = true; clearTimeout(t1); clearInterval(t2); this.ask = null; if (!v) { this.bad.add(id); if (link) link.close(); } ok(v); };
      const on = { open: () => { if (this.dead || over) return link.close(); this.link = link; link.say({ k: 'hola', v: VER, who: this.me }); if (!this.board) this.cita.close(); done(true); }, msg: (m) => this.guest(m), close: () => { if (!over) done(false); else if (this.link === link) this.lost(); } };
      let of = null; const t1 = setTimeout(() => done(false), 12e3), t2 = setInterval(() => { if (of) this.cita.tell(id, of); }, 2500);
      this.ask = { id, got: async (m) => { if (m.n !== n || over || !of) return; clearInterval(t2); of = null; this.why = m.no; if (m.no) return done(false); if (this.board) link = this.env.link(this.cita, id, on); else try { await link.accept(m.sdp); } catch (e) { done(false); } } };
      const ask = (sdp) => { if (over || this.dead) return; of = { k: 'of', n, sdp }; this.cita.tell(id, of); }; if (this.board) ask(''); else { try { link = this.env.link(this.cita, id, on); } catch (e) { return done(false); } link.offer().then(ask, () => done(false)); }
    });
  }
  async admit(id, m) {
    const old = this.links.get(id); if (old && old.n === m.n) { if (old.an) this.cita.tell(id, old.an); return; } if (!this.host || this.free < 1) return this.cita.tell(id, { k: 'an', n: m.n, no: this.host ? 'full' : 'mv' }); if (old) this.lose(old);
    const p = { id, n: m.n, seat: -1, next: null, ready: false, inp: null, away: 0, up: false, an: null }, on = { open: () => { p.up = true; clearTimeout(p.t); }, msg: (k) => this.boss(p, k), close: () => this.lose(p) }; this.links.set(id, p); p.t = setTimeout(() => this.lose(p), 13e3);
    try { p.link = this.env.link(this.cita, id, on); p.an = { k: 'an', n: m.n, sdp: this.board ? '' : await p.link.answer(m.sdp) }; this.cita.tell(id, p.an); } catch (e) { this.lose(p); }
  }

  // ---------- Quien tiene la sala ----------
  all(m) { for (const p of this.links.values()) if (p.seat >= 0) p.link.say(m); }
  at(i) { for (const p of this.links.values()) if (p.seat === i) return p; return null; }
  get list() { return this.seats.map((s) => s); }
  tellRoom() { const left = this.until ? Math.max(0, this.until - now()) : 0; for (const p of this.links.values()) if (p.seat >= 0) p.link.say({ k: 'sala', v: p.seat, l: this.list, size: this.size, code: this.code, fast: this.fast ? 1 : 0, st: this.st, left }); this.on.draw(); }
  /** Lo que manda cada invitado. */
  boss(p, m) {
    if (this.dead || !this.links.has(p.id)) return; if (m.k === 'i') { if (!p.inp || m.n > p.inp.n) p.inp = { ...m, at: now() }; return; }
    if (m.k === 'hola') { const w = person(m.who); if (m.v !== VER || !w) { p.link.say({ k: 'no', why: 'old' }); return setTimeout(() => this.lose(p), 300); } if (p.seat >= 0) return; w.bot = 0; const i = [this.size, 1, this.size + 1].find((k) => k < this.size * 2 && (!this.seats[k] || this.seats[k].bot) && !this.at(k)); if (i === undefined) { p.link.say({ k: 'no', why: 'full' }); return setTimeout(() => this.lose(p), 300); }
      p.seat = i; if (this.st === 'juega') { p.next = w; this.news('viene', w.n); p.link.say(this.cfg(p, 1)); } else this.seats[i] = w; this.doors(); this.arm(); this.tellRoom(); if (this.st === 'fin') this.count(); }
    else if (m.k === 'listo') { p.ready = m.r === this.round; this.on.cast(); } else if (m.k === 'pausa') { p.away = m.v ? 1 : 0; this.on.cast(); } else if (m.k === 'otra') { this.more.add(p.id); this.count(); }
    else if (m.k === 'sitio' && this.st === 'sala' && p.seat >= 0 && m.to > 0 && m.to < this.seats.length && !this.seats[m.to] && !this.at(m.to)) { this.seats[m.to] = this.seats[p.seat]; this.seats[p.seat] = null; p.seat = m.to; this.tellRoom(); }
    else if (m.k === 'adios') this.lose(p);
  }
  /** Cambia de sitio. Quien tiene la sala mueve a los demás; los demás, solo a sí mismos y a un hueco. */
  sit(i) { if (this.st !== 'sala' || this.size < 2) return; if (!this.host) { if (!this.seats[i]) this.link.say({ k: 'sitio', to: i }); return; } if (!i || !this.seats[i]) return; const j = i === 1 ? 2 : 1, a = this.at(i), b = this.at(j); [this.seats[i], this.seats[j]] = [this.seats[j], this.seats[i]]; if (a) a.seat = j; if (b) b.seat = i; this.tellRoom(); }
  /** En el partido rápido se empieza solo: enseguida si está lleno y con bots si tarda. */
  arm() { if (!this.fast || this.st !== 'sala') return; const n = this.people, t = now() + (n === this.seats.length ? FULL : SOME) * 1e3; if (n > 1) this.until = n === this.seats.length ? t : Math.min(this.until, t); else this.until = now() + ALONE * 1e3; }
  cfg(p, mid = 0) { return { k: 'cfg', v: p.seat, r: this.round, place: this.place, l: this.list, size: this.size, mid }; }
  begin() {
    if (!this.host || this.dead) return; const used = this.seats.filter((s) => s && !s.bot).map((s) => s.w), kinds = CAST.map((c) => c.id).filter((k) => !used.includes(k)).sort(() => Math.random() - .5), l = PL.filter((k) => k !== this.place); this.place = l[Math.floor(Math.random() * l.length)]; for (const p of this.links.values()) { if (p.next) { this.seats[p.seat] = p.next; p.next = null; } p.ready = false; p.inp = null; p.away = 0; }
    this.seats = this.seats.map((s) => (s && !s.bot ? s : { n: 'Bot', w: kinds.pop() || 'zorro', h: '', s: '', pala: '', e: '', bot: 1, c: '' })); this.round++; this.st = 'juega'; this.until = 0; this.more.clear(); this.began = now(); for (const p of this.links.values()) if (p.seat >= 0) p.link.say(this.cfg(p)); this.doors(); this.on.begin(0);
  }
  /** ¿Están todos en la pista? No se espera más de unos segundos. */
  get ready() { return now() - this.began > 7000 || [...this.links.values()].every((p) => p.seat < 0 || p.next || p.ready); }
  /** ¿Juega un bot en este sitio? También si la persona se ha ausentado. */
  bot(i) { const s = this.seats[i], p = this.at(i); return !s || !!s.bot || (i ? !p || !!p.next || !p.ready || !!p.away : this.hid); }
  remote(i) { const p = this.at(i); return read(p && !p.next ? p.inp : null); }
  /** Entre punto y punto: quien acaba de llegar ocupa el sitio de un bot. Uno contra uno se empieza de nuevo. */
  enterNew() { const l = [...this.links.values()].filter((p) => p.next && p.ready); if (!l.length) return false; if (this.size === 1) { this.begin(); return true; } for (const p of l) { this.seats[p.seat] = p.next; p.next = null; p.inp = null; this.news('entra', this.seats[p.seat].n); } this.all({ k: 'cast', l: this.list }); this.on.cast(); return true; }
  news(t, n) { this.all({ k: 'aviso', t, n }); this.on.news(t, n); }
  lose(p) {
    if (this.links.get(p.id) !== p) return; this.links.delete(p.id); clearTimeout(p.t); if (p.link) { p.link.close(); } if (this.dead || !this.host) return; if (p.seat < 0) return this.doors(); const s = this.seats[p.seat];
    if (this.st === 'sala') { this.seats[p.seat] = null; if (this.fast && this.people < 2) this.until = now() + ALONE * 1e3; } else if (!p.next && s) { this.seats[p.seat] = { ...s, n: 'Bot', bot: 1, h: '', s: '', pala: '', e: '', c: '' }; if (this.st === 'juega') { this.all({ k: 'cast', l: this.list }); this.on.cast(); } this.news('sale', s.n); } this.doors(); this.tellRoom(); if (this.st === 'fin') this.count();
  }
  /** Manda el partido: los sucesos enseguida y las posiciones unas 30 veces por segundo. */
  cast(M, evs, plans) { const w = now(), to = [...this.links.values()].filter((p) => p.seat >= 0 && p.ready); if (!to.length) return; if (evs && evs.length) { const m = { k: 'e', r: this.round, w, l: evs.map(packEvent) }; for (const p of to) p.link.say(m); } if (w - this.sent > (to.length > 1 || this.board ? 38 : 31) || (evs && evs.length)) { this.sent = w; const m = { k: 's', r: this.round, w, ...pack(M, plans) }; for (const p of this.board ? to.slice(0, 1) : to) p.link.fast(m); } }

  // ---------- Quien entra ----------
  guest(m) {
    if (this.dead || this.host) return; if (m.k === 's' || m.k === 'e') return this.flow.take(m); const l = Array.isArray(m.l) ? m.l.slice(0, 4).map(person) : null, okv = Number.isInteger(m.v) && m.v > 0 && l && (l.length === 2 || l.length === 4) && m.v < l.length;
    if (m.k === 'sala' && okv) { Object.assign(this, { v: m.v, seats: l, size: l.length / 2, code: A.short(m.code, 4), fast: !!m.fast, until: m.left > 0 ? now() + m.left : 0 }); if (this.st === 'busca') this.st = 'sala'; this.on.open(this.code, l.some((s) => !s || s.bot)); this.on.draw(); }
    else if (m.k === 'cfg' && okv && l.every(Boolean)) { Object.assign(this, { v: m.v, seats: l, size: l.length / 2, place: PL.includes(m.place) ? m.place : PL[0], round: m.r | 0, st: 'juega', until: 0 }); this.flow.reset(this.round); this.on.begin(m.mid ? 1 : 0); }
    else if (m.k === 'cast' && l && l.length === this.seats.length && l.every(Boolean)) { this.seats = l; this.on.cast(); } else if (m.k === 'aviso') this.on.news(String(m.t), A.nick(m.n)); else if (m.k === 'otra') { this.until = m.left > 0 ? now() + m.left : 0; this.on.again(m.n | 0, m.of | 0); } else if (m.k === 'no') this.fail(m.why === 'full' ? 'full' : 'old'); else if (m.k === 'adios') this.lost();
  }
  /** Avisa de que ya tiene la pista en pantalla. */
  here() { if (!this.host && this.link) this.link.say({ k: 'listo', r: this.round }); if (document.hidden) this.away(true); }
  press(i) { this.link.fast(press(i, flips(this.v, this.seats.length) ? -1 : 1, ++this.n)); }
  play(M) { return this.flow.play(M, this.v); }
  /** Quién está en el sitio i, contando desde quien mira. */
  seat(i) { return this.seats[i ^ this.v] || null; }
  lost() { if (this.dead) return; const h = this.seats[0]; this.close(); this.on.gone(h ? h.n : ''); }

  // ---------- Los dos ----------
  /** Se ausenta o vuelve: mientras, juega un bot. */
  away(v) { if (this.dead) return; if (this.host) { this.hid = v; this.on.cast(); } else if (this.link) this.link.say({ k: 'pausa', v: v ? 1 : 0 }); }
  over() { if (this.st === 'juega') this.st = 'fin'; if (this.host) { for (const p of this.links.values()) if (p.next) { this.seats[p.seat] = p.next; p.next = null; } this.doors(); } }
  /** Otro partido con los mismos: cuando lo piden todos, o al rato de pedirlo alguien. */
  again() { if (this.host) { this.more.add('yo'); this.count(); } else this.link.say({ k: 'otra' }); }
  count() { if (!this.host || this.st !== 'fin') return; for (const k of [...this.more]) if (k !== 'yo' && !this.links.has(k)) this.more.delete(k); const n = this.more.size, of = this.people; if (!n) return; if (n >= of) return this.begin(); if (!this.until) this.until = now() + AGAIN * 1e3; this.all({ k: 'otra', n, of, left: this.until - now() }); this.on.again(n, of); }
  get left() { return this.until ? Math.max(0, Math.ceil((this.until - now()) / 1000)) : 0; }
  beat() {
    if (this.dead) return; this.awake = document.hidden ? 0 : (this.awake | 0) + 1; const quiet = (l, s) => this.awake > 4 && now() - l.seen > s; if (this.link) { this.link.say({ k: 'vivo' }); if (quiet(this.link, 12e3)) return this.lost(); }
    for (const p of [...this.links.values()]) if (p.up) { p.link.say({ k: 'vivo' }); if (quiet(p.link, 9e3)) this.lose(p); } if (this.host && this.until && now() >= this.until && this.st !== 'juega') return this.begin(); if (this.host && this.fast && this.st === 'sala' && this.free > 0 && this.people < 2 && ++this.shout % 3 === 0) this.ad(this.topic); if (this.until) this.on.draw();
  }
  fail(why) { if (this.dead) return; this.close(); this.on.fail(why); }
  close() { if (this.dead) return; const l = [...this.links.values()].map((p) => p.link).concat(this.link || []).filter(Boolean); for (const k of l) k.say({ k: 'adios' }); this.dead = true; clearInterval(this.hb); this.on.open('', false); for (const p of this.links.values()) clearTimeout(p.t); for (const k of l) k.close(); const c = this.cita; setTimeout(() => c && c.close(), this.board ? 1200 : 0); }
}
