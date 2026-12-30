/* Sala en línea: quién juega, en qué sitio y cuándo se empieza. Sin dibujo.
   Una persona tiene la sala (sitio 0) y su navegador calcula el partido; las demás se conectan a ella. Los huecos los juega el
   ordenador, y si alguien se va o se ausenta ocupa su lugar para no parar a los demás. Si se va quien tiene la sala, sigue otra
   persona: la del sitio más bajo. Y si a alguien se le corta la conexión, vuelve a su sitio. */
import * as A from './amigos.mjs';
import { divOf } from './liga.mjs';
import { rivales } from './gente.mjs';
import { Flujo, pack, packEvent, press, read, flips } from './estado.mjs';
export const VER = 10, ALONE = 12, SOME = 8, FULL = 3, AGAIN = 15, TOS = [3, 5, 9], TURN = 8000;
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now(), zone = () => Math.round(new Date().getTimezoneOffset() / 180), PL = ['azotea', 'playa', 'selva', 'nieve', 'feria', 'puerto', 'canon', 'metro', 'torre'], word = (v) => (/^[a-z]{1,16}$/.test(v) ? v : '');
/** Deja limpia la ficha de alguien. Lo que llega de fuera pasa siempre por aquí. */
export const person = (o) => { const c = o && A.clean({ ...o, id: 'aaaaaa' }); return c ? { n: c.n, a: A.nick(o.a), w: c.w, h: c.h, s: c.s, pala: word(o.pala), e: word(o.e), d: word(o.d), cup: c.cup, lv: c.lv, g: Math.min(999, Math.max(0, o.g | 0)), u: /^[a-z0-9]{8}$/.test(o.u) ? o.u : '', bot: o.bot ? 1 : 0, c: typeof o.c === 'string' ? o.c.slice(0, 400) : '' } : null; };
/** Reglas de una sala privada: a cuántos puntos, con reglas que cambian o no, y en qué pista ('' al azar). */
export const rules = (o) => ({ to: TOS.includes(o && o.to) ? o.to : 5, loco: o && o.loco ? 1 : 0, place: o && PL.includes(o.place) ? o.place : '' });
/** Divisiones de diferencia que se aceptan según los segundos que se lleva buscando: primero gente de tu nivel, y si no hay, cualquiera. */
export const reach = (s) => (s < 4 ? 1 : s < 9 ? 2 : 9);

export class Sala {
  /** me: ficha propia. on: { draw, begin, cast, news(qué, nombre), again(n, de), slow, gone(nombre), fail(por qué), open(código, cabe), gesto(sitio, cuál),
      move(nombre) se ha ido quien tenía la sala, host() ahora se calcula aquí, resume() ya están todos, back() conexión recuperada, lobby() vuelta a la sala }.
      env: { cita(on), link(cita, id, on), board } de dónde salen los avisos y las conexiones. board: sin conexión directa, todo por el tablón. */
  constructor(me, on, env) { Object.assign(this, { me: { ...person(me), u: A.newId(8), g: 0 }, on, env, board: !!env.board, host: false, fast: false, size: 1, code: '', v: 0, seats: [], links: new Map(), link: null, round: 0, st: 'busca', place: '', until: 0, bad: new Set(), ads: new Map(), dead: false, more: new Set(), flow: new Flujo(), sent: 0, n: 0, tries: 0, heard: 0, hid: false, opt: rules(), moving: false, hold: 0, wait: new Set(), base: 1, t0: now(), gt: 0, wish: false, gen: 0 }); }

  // ---------- Encontrarse ----------
  open(then) { this.meet(then); this.hb = setInterval(() => this.beat(), 1000); }
  /** Abre el punto de encuentro. Si falla con un partido en marcha, se sigue sin él. */
  meet(then) { this.cita = this.env.cita({ msg: (...a) => this.hear(...a), up: then, fail: () => { if (!this.moving && !(this.host && /juega|fin/.test(this.st))) this.fail('off'); } }); this.cita.open(); }
  /** Segundos buscando. */
  get waited() { return (now() - this.t0) / 1000; }
  /** Trofeos de media de las personas de la sala. */
  get cup() { const l = this.seats.filter((s) => s && !s.bot); return l.length ? Math.round(l.reduce((a, s) => a + s.cup, 0) / l.length) : this.me.cup; }
  /** Con desconocidos no sale el nombre que ha escrito cada cual, sino su apodo (a), y tampoco la ficha para amigos. */
  mask(s) { return this.fast && s && !s.bot ? { ...s, n: s.a || s.n, c: '' } : s; }
  fits(a) { return Math.abs(divOf(a.c) - divOf(this.cup)) <= reach(Math.max(this.waited, a.w)); }
  /** Partido rápido: con quien esté buscando. */
  quick(size) { this.fast = true; this.size = size; this.open(() => this.search()); }
  create(size) { this.size = size; this.open(() => this.lead()); }
  join(code) { this.code = code; this.open(() => this.knock()); }
  get topic() { return `q${VER}-${this.size}`; } get door() { return `r-${this.code}`; }
  async search() {
    this.host = false; this.st = 'busca'; this.ads.clear(); this.cita.listen(this.topic); this.on.draw(); const t0 = now(); this.cita.send(this.topic, { k: 'hola' }); while (!this.dead && now() - t0 < 2100) { await nap(300); if (now() - t0 > 800 && this.best().some((a) => !a.play)) break; }
    for (const a of this.best().slice(0, 3)) { if (this.dead) return; if (await this.enter(a.id)) return; } if (!this.dead) this.lead();
  }
  best() { const z = zone(); const far = (a) => Math.abs(divOf(a.c) - divOf(this.cup)); return [...this.ads.values()].filter((a) => a.free > 0 && a.v === VER && !this.bad.has(a.id) && this.fits(a)).sort((a, b) => a.play - b.play || far(a) - far(b) || Math.abs(a.z - z) - Math.abs(b.z - z) || b.n - a.n || a.r - b.r); }
  /** Llama a la puerta de una sala privada hasta que contesten. */
  async knock() {
    let bad = 0; this.cita.listen(this.door); this.on.draw(); for (let i = 0; !this.dead && i < 90; i++) { const a = [...this.ads.values()][0]; if (a) { if (a.v !== VER) return this.fail('old'); if (a.free < 1 && !bad) return this.fail('full'); if (await this.enter(a.id)) return; if (this.dead) return; if (this.why === 'full') return this.fail(bad ? 'p2p' : 'full'); if (++bad > 1) return this.fail('p2p'); this.on.slow(1); this.ads.clear(); } this.cita.send(this.door, { k: 'hola' }); if (i === 8) this.on.slow(); await nap(i ? 1500 : 700); }
    if (!this.dead) this.fail('code');
  }
  /** Abre una sala propia y espera. */
  lead() {
    this.host = true; this.st = 'sala'; this.v = 0; this.code = this.code || Array.from(crypto.getRandomValues(new Uint8Array(4)), (v) => A.ABC[v % A.ABC.length]).join(''); this.seats = Array(this.size * 2).fill(null); this.seats[0] = this.me; this.shout = 0; this.doors(); if (this.fast) this.until = now() + ALONE * 1e3; this.pronto(); this.on.draw();
  }
  get free() { let n = this.seats.filter((s, i) => i && (!s || s.bot)).length; for (const p of this.links.values()) if (p.seat < 0 || p.next) n--; return n; }
  get people() { return this.seats.filter((s) => s && !s.bot).length; }
  /** Escucha solo mientras quepa alguien. */
  doors() { const f = this.free > 0; for (const t of [this.door, ...(this.fast ? [this.topic] : [])]) this.cita[f || t === this.door ? 'listen' : 'unlisten'](t); this.on.open(this.code, f); }
  ad(t) { this.cita.send(t, { k: 'ad', v: VER, free: this.free, n: this.people, play: this.st === 'sala' ? 0 : 1, z: zone(), c: this.cup, w: Math.min(99, Math.round(this.waited)) }); }
  hear(t, m, id) {
    if (this.dead) return; if (!t) { if (m.k === 'of') this.admit(id, m); else if (m.k === 'an' && this.ask && this.ask.id === id) this.ask.got(m); return; }
    if (m.k === 'hola' && this.host) { const h = this.heard; if (t === this.door) this.ad(t); else if (this.free > 0) setTimeout(() => { if (!this.dead && this.host && this.free > 0 && this.heard - h < 3) this.ad(t); }, this.st === 'sala' ? Math.random() * 150 : 200 + Math.random() * 500); }
    if (m.k === 'ad') { this.heard++; const a = { id, v: m.v, free: m.free | 0, n: m.n | 0, play: m.play ? 1 : 0, z: +m.z || 0, c: Math.max(0, m.c | 0), w: Math.max(0, m.w | 0), r: Math.random() }; this.ads.set(id, a); if (this.host && this.fast && this.st === 'sala' && !this.links.size && t === this.topic && a.v === VER && a.free > 0 && !a.play && !this.bad.has(id) && this.fits(a) && (a.n > 1 || id < this.cita.id)) this.yield(id); }
  }
  /** Dos personas solas, cada una en su sala: una de las dos se pasa a la otra. */
  async yield(id) { this.host = false; this.st = 'busca'; this.until = 0; this.seats = []; this.cita.unlisten(this.door); this.on.open('', false); this.code = ''; this.on.draw(); if (!(await this.enter(id)) && !this.dead) this.search(); }
  enter(id) {
    return new Promise((ok) => {
      const n = ++this.tries; this.why = ''; let link = null, over = false; const done = (v) => { if (over) return; over = true; clearTimeout(t1); clearInterval(t2); this.ask = null; if (!v) { this.bad.add(id); if (link) link.close(); } ok(v); };
      const on = { open: () => { if (this.dead || over) return link.close(); this.link = link; link.say({ k: 'hola', v: VER, who: this.mask(this.me) }); if (!this.board && !this.moving) this.cita.close(); done(true); }, msg: (m) => this.guest(m), close: () => { if (!over) done(false); else if (this.link === link) this.lost(false); } };
      let of = null; const t1 = setTimeout(() => done(false), 14e3), t2 = setInterval(() => { if (of) this.cita.tell(id, of); }, 2500);
      this.ask = { id, got: async (m) => { if (m.n !== n || over || !of) return; clearInterval(t2); of = null; this.why = m.no; if (m.no) return done(false); if (this.board) link = this.env.link(this.cita, id, on); else try { await link.accept(m.sdp); } catch (e) { done(false); } } };
      const ask = (sdp) => { if (over || this.dead) return; of = { k: 'of', n, sdp, u: this.moving ? this.me.u : '' }; this.cita.tell(id, of); }; if (this.board) ask(''); else { try { link = this.env.link(this.cita, id, on); } catch (e) { return done(false); } link.offer().then(ask, () => done(false)); }
    });
  }
  async admit(id, m) {
    const old = this.links.get(id); if (old && old.n === m.n) { if (old.an) this.cita.tell(id, old.an); return; } if (old && old.seat < 0 && !old.up) this.lose(old); /* lo intenta otra vez: su intento anterior deja de ocupar sitio */ if (!this.host || (this.free < 1 && this.seatOf(m.u) < 1)) return this.cita.tell(id, { k: 'an', n: m.n, no: this.host ? 'full' : 'mv' }); if (old) this.lose(old);
    const p = { id, n: m.n, seat: -1, next: null, ready: false, inp: null, away: 0, up: false, an: null }, on = { open: () => { p.up = true; clearTimeout(p.t); }, msg: (k) => this.boss(p, k), close: () => this.lose(p) }; this.links.set(id, p); p.t = setTimeout(() => { if (!p.up && !this.fast) this.on.news('red', ''); this.lose(p); }, 15e3);
    try { p.link = this.env.link(this.cita, id, on); p.an = { k: 'an', n: m.n, sdp: this.board ? '' : await p.link.answer(m.sdp) }; this.cita.tell(id, p.an); } catch (e) { this.lose(p); }
  }

  // ---------- Quien tiene la sala ----------
  all(m) { for (const p of this.links.values()) if (p.seat >= 0) p.link.say(m); }
  /** Sitio de quien ya estaba en la sala, aunque ahora lo lleve el ordenador. */
  seatOf(u) { return u ? this.seats.findIndex((s, i) => i && s && (s.u === u || s.was === u)) : -1; }
  at(i) { for (const p of this.links.values()) if (p.seat === i) return p; return null; }
  get list() { return this.seats.map((s) => (s ? { ...s, was: undefined } : null)); }
  /** El ordenador ocupa el sitio de alguien, con su mismo personaje. */
  stand(s) { return { ...rivales(1, { cup: this.cup, no: this.seats.filter(Boolean).map((k) => k.n), kinds: [s.w] })[0], u: '', g: 0, c: '', was: s.u }; }
  tellRoom() { const left = this.until ? Math.max(0, this.until - now()) : 0; for (const p of this.links.values()) if (p.seat >= 0) p.link.say({ k: 'sala', v: p.seat, l: this.list, size: this.size, code: this.code, fast: this.fast ? 1 : 0, st: this.st, left, o: this.opt }); this.on.draw(); }
  /** Lo que manda cada invitado. */
  boss(p, m) {
    if (this.dead || !this.links.has(p.id)) return; if (m.k === 'i') { if (!p.inp || m.n > p.inp.n) p.inp = { ...m, at: now() }; return; }
    if (m.k === 'hola') { const w = this.mask(person(m.who)); if (m.v !== VER || !w) { p.link.say({ k: 'no', why: 'old' }); return setTimeout(() => this.lose(p), 300); } if (p.seat >= 0) return; w.bot = 0; w.g = 0; const b = this.seatOf(w.u); if (b > 0) return this.again1(p, w, b); const i = [this.size, 1, this.size + 1].filter((k) => k < this.size * 2 && (!this.seats[k] || this.seats[k].bot) && !this.at(k)).sort((x, y) => !!this.seats[x] - !!this.seats[y])[0]; if (i === undefined) { p.link.say({ k: 'no', why: 'full' }); return setTimeout(() => this.lose(p), 300); }
      p.seat = i; if (this.st === 'juega') { p.next = w; this.news('viene', w.n); p.link.say(this.cfg(p, 1)); } else this.seats[i] = w; this.doors(); this.arm(); this.tellRoom(); if (this.st === 'fin') this.count(); }
    else if (m.k === 'listo') { p.ready = m.r === this.round; this.on.cast(); this.settle(); } else if (m.k === 'pausa') { p.away = m.v ? 1 : 0; this.on.cast(); } else if (m.k === 'otra') { this.more.add(p.id); this.count(); }
    else if (m.k === 'sitio' && this.st === 'sala' && p.seat >= 0 && m.to > 0 && m.to < this.seats.length && !this.seats[m.to] && !this.at(m.to)) { this.seats[m.to] = this.seats[p.seat]; this.seats[p.seat] = null; p.seat = m.to; this.tellRoom(); }
    else if (m.k === 'gesto') { if (Number.isInteger(m.g) && m.g >= 0 && m.g < 4 && p.seat > 0 && !p.next && now() - (p.gt || -1e4) > 900) { p.gt = now(); for (const q of this.links.values()) if (q !== p && q.seat >= 0) q.link.say({ k: 'gesto', i: p.seat, g: m.g }); this.on.gesto(p.seat, m.g); } }
    else if (m.k === 'adios') this.lose(p);
  }
  /** Vuelve alguien que ya estaba: a su sitio, y con sus victorias. */
  again1(p, w, i) {
    const o = this.at(i), s = this.seats[i]; if (o && o !== p) { this.links.delete(o.id); clearTimeout(o.t); if (o.link) o.link.close(); } p.seat = i; p.back = 1; p.ready = false;
    if (!s.bot) this.seats[i] = { ...w, g: s.g | 0 }; else if (this.st === 'juega') p.next = w; else this.seats[i] = w; this.wait.delete(w.u); if (this.st === 'juega') p.link.say(this.cfg(p, 0, 1)); this.doors(); this.tellRoom(); if (this.st === 'fin') this.count();
  }
  /** Cambia de sitio. Quien tiene la sala mueve a los demás; los demás, solo a sí mismos y a un hueco. */
  sit(i) { if (this.st !== 'sala' || this.size < 2) return; if (!this.host) { if (!this.seats[i] && this.link) this.link.say({ k: 'sitio', to: i }); return; } if (!i || !this.seats[i]) return; const j = i === 1 ? 2 : 1, a = this.at(i), b = this.at(j); [this.seats[i], this.seats[j]] = [this.seats[j], this.seats[i]]; if (a) a.seat = j; if (b) b.seat = i; this.tellRoom(); }
  /** En el partido rápido se empieza solo: enseguida si está lleno y con bots si tarda. */
  /** Mientras se busca, los sitios libres se van ocupando de uno en uno con rivales del ordenador. Siguen libres para la gente: quien llegue de verdad se queda con el sitio. */
  llena() { const e = this.seats.map((s, i) => (s || this.at(i) ? -1 : i)).filter((i) => i >= 0); if (!this.fast || !e.length) return; const queda = this.until - now(); if (now() < this.sig && queda > (FULL + e.length * 1.5) * 1e3) return; const s = this.seats.filter(Boolean), r = rivales(1, { cup: this.cup, no: s.map((k) => k.n), skip: s.map((k) => k.w) })[0]; this.seats[e[Math.floor(Math.random() * e.length)]] = { ...r, u: '', g: 0, c: '', was: '' }; this.pronto(); if (e.length < 2) this.until = Math.min(this.until, now() + FULL * 1e3); this.tellRoom(); }
  /** Cuándo llega el siguiente: sin ritmo fijo, y dejando un rato para que aparezca gente. */
  pronto() { this.sig = now() + (this.size === 1 ? 5e3 + Math.random() * 3e3 : 1700 + Math.random() * 2300); }
  arm() { this.pronto(); if (!this.fast || this.st !== 'sala') return; const n = this.people, t = now() + (n === this.seats.length ? FULL : SOME) * 1e3; if (n > this.base) this.until = n === this.seats.length ? t : Math.min(this.until, t); else this.until = now() + ALONE * 1e3; }
  cfg(p, mid = 0, back = 0) { return { k: 'cfg', v: p.seat, r: this.round, place: this.place, l: this.list, size: this.size, o: this.opt, fast: this.fast ? 1 : 0, mid, back }; }
  /** Reglas de la sala privada. */
  rule(o) { if (!this.host || this.fast || this.st !== 'sala') return; this.opt = rules({ ...this.opt, ...o }); this.tellRoom(); }
  /** Con la sala hecha, busca gente para los sitios libres. Quien viene contigo se queda en tu equipo. */
  seek() { if (!this.host || this.fast || this.st !== 'sala' || this.free < 1) return; if (this.size === 2 && this.people === 2 && !this.seats[1]) this.sit(this.seats.findIndex((s, i) => i && s)); this.fast = true; this.seats = this.seats.map((s) => this.mask(s)); this.me = this.seats[0]; this.opt = rules(); this.t0 = now(); this.base = this.people; this.until = now() + ALONE * 1e3; this.pronto(); this.doors(); this.tellRoom(); }
  /** Después de un partido, todos de vuelta a la sala para cambiar sitios o reglas. */
  lobby() { if (!this.host || this.fast || this.st !== 'fin') return; this.st = 'sala'; this.until = 0; this.more.clear(); this.seats = this.seats.map((s) => (s && !s.bot ? s : null)); this.doors(); this.tellRoom(); this.on.lobby(); }
  begin() {
    if (!this.host || this.dead) return; const l = PL.filter((k) => k !== this.place); this.place = this.opt.place || l[Math.floor(Math.random() * l.length)]; for (const p of this.links.values()) { if (p.next) { this.seats[p.seat] = p.next; p.next = null; } p.ready = false; p.back = 0; p.inp = null; p.away = 0; }
    { const l2 = this.seats.filter((s) => s && !s.bot), keep = this.seats.filter((s) => s && s.bot && !l2.some((k) => k.w === s.w || k.n === s.n)), all = [...l2, ...keep], fill = rivales(this.seats.length - all.length, { cup: this.cup, no: all.map((s) => s.n), skip: all.map((s) => s.w) }); this.seats = this.seats.map((s) => { const k = s && (!s.bot || keep.includes(s)) ? s : { ...fill.pop(), u: '', g: 0, c: '' }; return k.bot ? { ...k, was: '' } : k; }); }
    this.round++; this.hold = 0; this.st = 'juega'; this.until = 0; this.more.clear(); this.began = now(); for (const p of this.links.values()) if (p.seat >= 0) p.link.say(this.cfg(p)); this.doors(); this.on.begin(0);
  }
  /** ¿Están todos en la pista? No se espera más de unos segundos. */
  get ready() { return now() - this.began > 7000 || [...this.links.values()].every((p) => p.seat < 0 || p.next || p.ready); }
  /** ¿Juega un bot en este sitio? También si la persona se ha ausentado. */
  bot(i) { const s = this.seats[i], p = this.at(i); return !s || !!s.bot || (i ? !p || !!p.next || !p.ready || !!p.away : this.hid); }
  remote(i) { const p = this.at(i); return read(p && !p.next ? p.inp : null); }
  /** Entre punto y punto: quien acaba de llegar ocupa el sitio de un bot. Uno contra uno se empieza de nuevo. */
  enterNew() { const l = [...this.links.values()].filter((p) => p.next && p.ready); if (!l.length) return false; if (this.size === 1 && l.some((p) => !p.back)) { this.begin(); return true; } for (const p of l) { this.seats[p.seat] = p.next; p.next = null; p.back = 0; p.inp = null; this.news('entra', this.seats[p.seat].n); } this.all({ k: 'cast', l: this.list }); this.on.cast(); return true; }
  news(t, n) { this.all({ k: 'aviso', t, n }); this.on.news(t, n); }
  lose(p) {
    if (this.links.get(p.id) !== p) return; this.links.delete(p.id); clearTimeout(p.t); if (p.link) { p.link.close(); } if (this.dead || !this.host) return; if (p.seat < 0) return this.doors(); const s = this.seats[p.seat];
    if (this.st === 'sala') { this.seats[p.seat] = null; if (this.fast && this.people < 2) { this.base = 1; this.until = now() + ALONE * 1e3; } } else if (!p.next && s) { this.seats[p.seat] = this.stand(s); this.wait.delete(s.u); if (this.st === 'juega') { this.all({ k: 'cast', l: this.list }); this.on.cast(); } this.news('sale', s.n); } this.doors(); this.tellRoom(); if (this.st === 'fin') this.count();
  }
  /** Manda el partido: los sucesos enseguida y las posiciones unas 30 veces por segundo. */
  cast(M, evs, plans) { const w = now(), to = [...this.links.values()].filter((p) => p.seat >= 0 && p.ready); if (!to.length) return; if (evs && evs.length) { const m = { k: 'e', r: this.round, w, l: evs.map(packEvent) }; for (const p of to) p.link.say(m); } if (w - this.sent > (to.length > 1 || this.board ? 38 : 31) || (evs && evs.length)) { this.sent = w; const m = { k: 's', r: this.round, w, ...pack(M, plans) }; for (const p of this.board ? to.slice(0, 1) : to) p.link.fast(m); } }

  // ---------- Quien entra ----------
  guest(m) {
    if (this.dead || this.host) return; if (m.k === 's' || m.k === 'e') return this.moving ? undefined : this.flow.take(m); const l = Array.isArray(m.l) ? m.l.slice(0, 4).map(person) : null, okv = Number.isInteger(m.v) && m.v > 0 && l && (l.length === 2 || l.length === 4) && m.v < l.length;
    if (m.k === 'sala' && okv) { Object.assign(this, { v: m.v, seats: l, size: l.length / 2, code: A.short(m.code, 4), fast: !!m.fast, opt: rules(m.o), until: m.left > 0 ? now() + m.left : 0 }); const was = this.st; if (was === 'busca') this.st = 'sala'; if (this.moving && was !== 'juega') this.found(); if (m.st === 'sala' && /juega|fin/.test(was)) { this.st = 'sala'; this.on.lobby(); } this.on.open(this.code, l.some((s) => !s || s.bot)); this.on.draw(); }
    else if (m.k === 'cfg' && okv && l.every(Boolean) && m.back && this.st === 'juega') { Object.assign(this, { v: m.v, seats: l, round: m.r | 0, opt: rules(m.o), fast: !!m.fast }); this.found(); this.on.back(); this.here(); }
    else if (m.k === 'cfg' && okv && l.every(Boolean)) { if (this.moving) this.found(); this.opt = rules(m.o); this.fast = !!m.fast; Object.assign(this, { v: m.v, seats: l, size: l.length / 2, place: PL.includes(m.place) ? m.place : PL[0], round: m.r | 0, st: 'juega', until: 0 }); this.flow.reset(this.round); this.on.begin(m.mid ? 1 : 0); }
    else if (m.k === 'cast' && l && l.length === this.seats.length && l.every(Boolean)) { this.seats = l; this.on.cast(); } else if (m.k === 'aviso') this.on.news(String(m.t), A.nick(m.n)); else if (m.k === 'otra') { this.until = m.left > 0 ? now() + m.left : 0; this.on.again(m.n | 0, m.of | 0); } else if (m.k === 'gesto') { if (Number.isInteger(m.i) && m.i >= 0 && m.i < this.seats.length && Number.isInteger(m.g) && m.g >= 0 && m.g < 4) this.on.gesto(m.i ^ this.v, m.g); } else if (m.k === 'no') { if (this.moving) this.take(); else this.fail(m.why === 'full' ? 'full' : 'old'); } else if (m.k === 'adios') this.lost(true);
  }
  /** Avisa de que ya tiene la pista en pantalla. */
  here() { if (!this.host && this.link) this.link.say({ k: 'listo', r: this.round }); if (document.hidden) this.away(true); }
  press(i) { if (this.link) this.link.fast(press(i, flips(this.v, this.seats.length) ? -1 : 1, ++this.n)); }
  play(M) { return this.flow.play(M, this.v); }
  /** Quién está en el sitio i, contando desde quien mira. */
  seat(i) { return this.seats[i ^ this.v] || null; }
  /** Se ha perdido a quien tenía la sala. bye: se ha despedido; si no, puede que solo se haya cortado la conexión. */
  lost(bye) {
    if (this.dead || this.moving || this.host) return; const h = this.seats[0], me = this.seats[this.v], l = this.link; this.link = null; if (l) l.close();
    if (!h || !me || me.bot) { this.close(); return this.on.gone(h ? h.n : ''); } if (this.fast && this.st === 'sala') { Object.assign(this, { st: 'busca', seats: [], code: '', v: 0, until: 0 }); this.on.open('', false); this.on.draw(); return this.again2(() => this.search()); } this.move(bye, h.n);
  }
  /** Vuelve a tener punto de encuentro, si se había cerrado al entrar. */
  again2(then) { if (this.cita && !this.cita.dead) then(); else this.meet(then); }
  /** Relevo: la primera persona de la lista toma la sala, y las demás llaman a la misma puerta hasta dar con ella. Si no contesta, le toca a la siguiente.
      Sin despedida, antes se mira si quien la tenía sigue ahí. */
  async move(bye, n) {
    const g = ++this.gen, on = () => !this.dead && this.moving && this.gen === g; this.moving = true; this.flow.reset(-1); this.on.move(n); const me = this.v, r = this.seats.map((s, i) => (i && s && !s.bot ? i : 0)).filter(Boolean).indexOf(me), t0 = now(), turn = (bye ? 0 : 3500) + r * TURN; if (!turn) return this.take();
    this.ads.clear(); this.again2(() => this.cita.listen(this.door)); while (on()) { if (now() - t0 > turn) return this.take(); const a = [...this.ads.values()].find((k) => k.v === VER); if (a) { if (await this.enter(a.id)) { await nap(4000); if (on()) { const l = this.link; this.link = null; if (l) l.close(); } } else this.ads.clear(); } else if (this.cita.id) this.cita.send(this.door, { k: 'hola' }); await nap(450); }
  }
  /** Ya se ha dado con quien tiene ahora la sala. */
  found() { this.moving = false; this.flow = new Flujo(); this.flow.reset(this.round); if (!this.board) this.cita.close(); if (this.wish) { this.wish = false; this.again(); } }
  /** Toma la sala. Cada sitio pasa a contarse desde aquí, así que nadie ve cambiar la pista. El punto en juego se repite cuando estén todos. */
  take() {
    const v = this.v, old = this.seats, play = this.st === 'juega'; Object.assign(this, { moving: false, host: true, v: 0, link: null, links: new Map(), more: new Set(), hid: false, until: 0, seats: old.map((_, i) => old[i ^ v]) }); const h = this.seats[v]; this.seats[v] = null; if (h && this.st !== 'sala') this.seats[v] = this.stand(h); this.round++; this.began = now();
    this.wait = new Set(this.seats.filter((s, i) => i && s && !s.bot).map((s) => s.u)); this.hold = play && this.wait.size ? now() + 13e3 : 0; this.again2(() => { if (!this.dead) this.doors(); }); this.on.host(); this.on.draw(); if (play && !this.hold) this.on.resume(); if (this.wish) { this.wish = false; this.again(); }
  }
  /** Quien toma la sala espera a los demás, pero no para siempre. */
  settle() {
    if (!this.host) return; const all = !this.wait.size && [...this.links.values()].every((p) => p.seat < 0 || p.next || p.ready); if (this.hold && (all || now() > this.hold)) { this.hold = 0; this.drop(); this.all({ k: 'cast', l: this.list }); this.on.cast(); this.on.resume(); }
    else if (!this.hold && this.wait.size && this.st !== 'juega' && now() - this.began > 13e3) { this.drop(); this.tellRoom(); if (this.st === 'fin') this.count(); }
  }
  /** Quien no ha llegado a tiempo deja su sitio al ordenador. */
  drop() { this.seats = this.seats.map((s, i) => (i && s && !s.bot && this.wait.has(s.u) ? (this.st === 'sala' ? null : this.stand(s)) : s)); this.wait.clear(); }

  // ---------- Los dos ----------
  /** Se ausenta o vuelve: mientras, juega un bot. */
  away(v) { if (this.dead) return; if (this.host) { this.hid = v; this.on.cast(); } else if (this.link) this.link.say({ k: 'pausa', v: v ? 1 : 0 }); }
  /** Un gesto, sin escribir nada: 0 a 3. */
  gesto(g) { if (this.dead || now() - this.gt < 1200 && this.gt) return false; this.gt = now(); if (this.host) this.all({ k: 'gesto', i: 0, g }); else if (this.link) this.link.say({ k: 'gesto', g }); return true; }
  /** Fin del partido. win: lo ha ganado el equipo de quien mira. Quien tiene la sala apunta las victorias. */
  over(win) { if (this.st === 'juega') { this.st = 'fin'; if (this.host) { this.seats.forEach((s, i) => { if (s && !s.bot && (i < this.size) === win) s.g = (s.g | 0) + 1; }); this.all({ k: 'cast', l: this.list }); } } if (this.host) { for (const p of this.links.values()) if (p.next) { this.seats[p.seat] = p.next; p.next = null; } this.doors(); } }
  /** Otro partido con los mismos: cuando lo piden todos, o al rato de pedirlo alguien. */
  again() { if (this.host) { this.more.add('yo'); this.count(); } else if (this.link && !this.moving) this.link.say({ k: 'otra' }); else this.wish = true; }
  count() { if (!this.host || this.st !== 'fin' || this.wait.size) return; for (const k of [...this.more]) if (k !== 'yo' && !this.links.has(k)) this.more.delete(k); const n = this.more.size, of = this.people; if (!n) return; if (n >= of) return this.begin(); if (!this.until) this.until = now() + AGAIN * 1e3; this.all({ k: 'otra', n, of, left: this.until - now() }); this.on.again(n, of); }
  get left() { return this.until ? Math.max(0, Math.ceil((this.until - now()) / 1000)) : 0; }
  beat() {
    if (this.dead) return; this.awake = document.hidden ? 0 : (this.awake | 0) + 1; const quiet = (l, s) => this.awake > 4 && now() - l.seen > s; if (this.link) { this.link.say({ k: 'vivo' }); if (quiet(this.link, this.st === 'juega' ? 7e3 : 12e3)) return this.lost(false); } this.settle();
    for (const p of [...this.links.values()]) if (p.up) { p.link.say({ k: 'vivo' }); if (quiet(p.link, 9e3)) this.lose(p); } if (this.host && this.until && now() >= this.until && this.st !== 'juega') return this.begin(); if (this.host && this.fast && this.st === 'sala') this.llena(); if (this.host && this.fast && this.st === 'sala' && this.free > 0 && ++this.shout % 3 === 0) this.ad(this.topic); if (this.until) this.on.draw();
  }
  fail(why) { if (this.dead) return; this.close(); this.on.fail(why); }
  close() { if (this.dead) return; const l = [...this.links.values()].map((p) => p.link).concat(this.link || []).filter(Boolean); for (const k of l) k.say({ k: 'adios' }); this.dead = true; clearInterval(this.hb); this.on.open('', false); for (const p of this.links.values()) clearTimeout(p.t); for (const k of l) k.close(); const c = this.cita; setTimeout(() => c && c.close(), this.board ? 1200 : 0); }
}
