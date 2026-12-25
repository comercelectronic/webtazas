/* Pantalla de Amigos: pruebas de la semana, tabla, invitaciones, liga con código y partidos en directo.
   g es lo que presta el juego: { $, el, face, faceX, save, L, mode, store, card, go, start, home, open, click, jingle, setViews, me0, touch, on } */
import * as A from './amigos.mjs';
import { api, canLive, Live } from './red.js';
import { portal, inFrame, link, send, room, arrival } from './portal.js';
const VER = 6, num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f');
export function pandilla(g) {
  const { $, el, face } = g; let day = A.dayIx(), live = null, foe = null, cfg = null, busy = false, last = null, ask = null;
  const me = () => g.save.ami, card = () => ({ id: me().id, n: me().n, wk: me().wk, p: me().p, ...g.card() }), mine = () => A.total(card(), me().wk), rows = () => A.table(card(), me().f, me().wk), test = () => A.prueba(me().wk, day);

  // ---------- Aviso con botones, y a veces con un texto para copiar o una casilla ----------
  function msg({ t, p = '', code = '', big = '', input = null, b = [], who = '', esc = null }) {
    $('xT').textContent = t; $('xP').textContent = p; $('xP').hidden = !p; $('xE').hidden = true; $('xF').hidden = !who; if (who) $('xF').replaceChildren(face(who)); $('xK').hidden = !big; $('xK').textContent = big; $('xC').hidden = !code; $('xC').value = code; const i = $('xI'); i.hidden = !input; if (input) { i.value = input.v || ''; i.maxLength = input.max; i.setAttribute('aria-label', t); i.placeholder = input.ph || ''; }
    $('xB').replaceChildren(...b.map(([label, fn, cls = '']) => { const k = el('button', cls, label); k.onclick = () => { g.click(); fn(k); }; return k; })); $('xB').className = b.length > 1 ? 'two' : 'one'; ask = esc; $('dMsg').hidden = false; if (input && !g.touch) i.focus(); else if (!input) (g.touch ? $('xT') : $('xB').lastChild || $('xT')).focus();
  }
  const shut = () => { $('dMsg').hidden = true; ask = null; }, err = (code) => g.L.err[code] || g.L.err.off, note = (t) => { $('xE').textContent = t; $('xE').hidden = !t; };
  /** Esc o atrás con el aviso abierto. */
  function esc() { if ($('dMsg').hidden) return false; if (ask) ask(); return true; }
  $('xI').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const b = $('xB').querySelector('.go'); if (b) b.click(); } });

  // ---------- Pantalla ----------
  function to(d) { week(); g.store(); if (typeof d === 'number') day = d; g.open('ami'); draw(); sync(); }
  function draw() {
    const L = g.L, w = me().wk, now = A.dayIx(), t = test(), l = rows(); $('aBack').textContent = L.back; $('aN').disabled = !!portal.name; $('aN').querySelector('svg').style.display = portal.name ? 'none' : ''; $('aN').querySelector('span').textContent = me().n; $('aN').querySelector('.face').style.setProperty('--x', g.faceX(g.save.who)); $('aT').textContent = L.amiT; $('aH').textContent = L.leftT(A.hoursLeft());
    $('aD').replaceChildren(...Array.from({ length: 7 }, (_, i) => { const b = el('button', (me().p[i] ? 'ok' : '') + (i > now ? ' lk' : '') + (i === now && !me().p[i] ? ' nx' : '')); b.append(el('b', '', L.dias[i]), el('span', '', me().p[i] ? num(me().p[i]) : i > now ? '' : '–')); b.setAttribute('aria-label', `${L.retoN(L.diaN[i])}. ${i > now ? L.lockD(L.diaN[i]) : me().p[i] ? L.pts(me().p[i]) : ''}`); b.setAttribute('aria-pressed', i === day); b.onclick = () => { g.click(); day = i; draw(); }; return b; }));
    const lock = day > now; $('aG').textContent = `${L.place[t.place]}${t.dianas ? '. ' + L.gymR : t.mut ? '. ' + L.mut[t.mut][0] : ''}. ${lock ? L.lockD(L.diaN[day]) + '.' : t.dianas ? L.goal.dianas : L.goal.score(A.TIME)}`; $('aG').classList.toggle('m', lock); $('aP').textContent = L.play; $('aP').disabled = lock; $('aP').style.opacity = lock ? .45 : 1; $('aC').querySelector('.face').style.setProperty('--x', g.faceX(g.save.who)); $('aC').querySelector('span').textContent = L.change;
    $('aL').replaceChildren(...l.map((f) => { const e = el('div', f.me ? 'me' : ''), r = f.r && (f.r[0] || f.r[1]) ? el('small', '', `${f.r[0]}–${f.r[1]}`) : ''; const n = el('span', 'n', f.n); if (r) n.append(r); e.append(el('b', '', f.t ? f.pos : '–'), face(f.w), n, el('strong', '', num(f.t))); return e; })); $('aO').hidden = l.length > 1; $('aO').textContent = L.alone;
    $('aS').textContent = L.invite; $('aV').textContent = L.live; $('aV').hidden = !canLive(); $('aJ').textContent = L.haveC; $('aQ').hidden = !me().liga; $('aQ').textContent = L.ligaC(me().liga);
  }
  /** Texto pequeño del botón de la portada. */
  const label = () => { week(); const l = rows(), k = l.find((f) => f.me); return l.length > 1 && k.t ? g.L.posn(k.pos, l.length) : l.length > 1 && l[0].t ? g.L.pts(l[0].t) + ': ' + l[0].n : g.L.amiT; };

  // ---------- Semana ----------
  let won = null;
  function week() { const a = me(), w = A.weekOf(); if (a.wk === w) return; const r = a.wk < w ? A.closeWeek(card(), a.f) : null; a.wk = w; a.p = [0, 0, 0, 0, 0, 0, 0]; day = A.dayIx(); if (r) { won = r; g.save.coins += r.coins; } g.store(); }
  function news() { if (!won || !$('dMsg').hidden) return; const r = won, L = g.L; won = null; msg({ t: L.weekT, p: `${L.weekP(r.pos, r.of, r.top)} ${L.weekN}`, big: L.gain(r.coins), b: [[L.ready, shut, 'go']], esc: shut }); g.jingle(r.pos === 1 ? [659, 784, 988, 1319] : [523, 659, 784], .1); }

  // ---------- Liga e invitaciones ----------
  const absorb = (l) => { for (const f of l) if (f.id !== me().id) me().f = A.merge(me().f, f); g.store(); };
  let said = '', saidAt = -1e9;
  /** Pone al día la liga. Sin puntos nuevos, como mucho una vez cada 30 segundos. */
  async function sync() { const a = me(), now = JSON.stringify([a.liga, card()]); if (!a.liga || !portal.api || busy || (now === said && performance.now() - saidAt < 3e4)) return; busy = true; said = now; saidAt = performance.now(); try { absorb((await api('liga', { code: a.liga, me: card(), key: a.key })).gente); } catch (e) { if (e.code === 'code') { a.liga = ''; g.store(); } } busy = false; if (g.mode === 'ami') draw(); if (g.mode === 'end' && last) row(); }
  async function invite() {
    const L = g.L; if (portal.api && !me().liga) { try { me().liga = (await api('liga', { me: card(), key: me().key })).code; g.store(); if (g.mode === 'ami') draw(); } catch (e) { /* sin servidor también se puede retar */ } }
    const url = await link({ l: me().liga, a: A.pack(card()) }), code = me().liga || A.pack(card()); share({ t: L.invT, p: url ? L.invP : L.invC, text: url ? `${L.msgA(mine())}\n${url}` : `${L.msgA(mine())}\n${L.code}: ${code}`, big: me().liga });
  }
  function share({ t, p, text, big, more = [] }) { const L = g.L, able = g.touch && !inFrame && !!navigator.share; msg({ t, p, big, code: text, b: [[L.close, shut], ...more, [able ? L.sendB : L.copy, async () => { const r = await send(text, able); if (r === 'copia') note(L.copied); if (r === 'no') { $('xC').focus(); $('xC').select(); note(L.copyNo); } }, 'go']], esc: shut }); }
  async function enter(code) { const a = me(), r = await api('liga', { code, me: card(), key: a.key }); a.liga = r.code; absorb(r.gente); }
  function typeCode() {
    const L = g.L; msg({ t: L.codeT, p: L.codeP, input: { max: 4000 }, b: [[L.cancel, shut], [L.go, async (b) => { const v = $('xI').value, f = A.unpack(v), l = (/[#&]l=([A-Za-z0-9]{6})/.exec(v) || [])[1] || A.short(v, 6), s = (/[#&]s=([A-Za-z0-9]{4})/.exec(v) || [])[1] || A.short(v, 4); if (!f && !l && !s) return note(L.err.code); if (s && !f && !l) { if (!canLive()) return note(L.err.off); shut(); return join(s.toUpperCase()); } if (f) absorb([f]); if (l && portal.api) { b.disabled = true; try { await enter(l); } catch (e) { b.disabled = false; if (!f) return note(err(e.code)); } } else if (!f) return note(L.err.off); shut(); draw(); g.jingle([659, 784, 988], .07); }, 'go']], esc: shut });
  }
  function rename() { const L = g.L; msg({ t: L.nameT, p: L.nameP, input: { v: me().n, max: 12 }, b: [[L.cancel, shut], [L.saveB, () => { const n = A.nick($('xI').value); if (!n) return; me().n = n; g.store(); shut(); draw(); sync(); }, 'go']], esc: shut }); $('xI').select(); }
  function leave() { const L = g.L; msg({ t: L.ligaC(me().liga), p: L.leaveP, b: [[L.leave, () => { const a = me(); api('salir', { code: a.liga, id: a.id, key: a.key }).catch(() => { /* se borra sola */ }); a.liga = ''; g.store(); shut(); draw(); }], [L.invite, () => { shut(); invite(); }, 'go']], esc: shut }); }
  /** Se ha entrado con el enlace de alguien. */
  function arrive() {
    const o = arrival(), L = g.L, f = o.a && A.unpack(o.a), l = o.l && A.short(o.l, 6), s = o.s && A.short(o.s, 4); if (s && canLive()) { join(s); return true; } if (f && f.id === me().id) { to(); return true; } if (!f && !l) return false; if (f) absorb([f]); const n = f ? A.total(f, me().wk) : 0;
    msg({ t: f ? L.chT(f.n) : L.ligaC(l), who: f ? f.w : '', p: L.chP(n), b: [[L.accept, async () => { shut(); if (l && portal.api) { try { await enter(l); } catch (e) { /* se queda la ficha del enlace */ } } to(A.dayIx()); }, 'go']], esc: shut }); return true;
  }

  // ---------- Final de una prueba ----------
  /** Apunta los puntos. Devuelve si es la mejor marca. */
  function score(n) { const a = me(), t = test(), was = a.p[day]; last = { n, was, rec: n > was, t }; if (n > was) { a.p[day] = Math.min(A.MAXS, n); g.store(); } sync(); return last; }
  function row() { const L = g.L, l = rows(), k = l.find((f) => f.me), up = [...l].reverse().find((f) => f.t > k.t), f = up || l.find((q) => !q.me), e = $('eF'); e.hidden = false; e.querySelector('.face').style.setProperty('--x', g.faceX((f || k).w)); e.querySelector('span').textContent = up ? L.toPass(num(up.t - k.t + 5), up.n) : l.length > 1 ? L.first : L.alone; e.querySelector('.bar i').style.width = (up ? Math.max(4, k.t / up.t * 100) : l.length > 1 ? 100 : 4) + '%'; e.querySelector('.n').textContent = l.length > 1 ? L.posn(k.pos, l.length) : ''; }

  // ---------- En directo ----------
  const on = () => ({
    code: async (c) => { const L = g.L; room(c); const url = await link({ s: c }); if (!live || live.up) return; share({ t: L.liveT, p: L.liveP, big: c, text: `${L.msgS}\n${url || `${L.code}: ${c}`}` }); const x = $('xB').firstChild; x.textContent = L.cancel; x.onclick = () => { g.click(); drop(); }; ask = drop; note(L.liveW); },
    near: () => note(g.L.liveN), open: () => { room(''); live.say({ k: 'hola', v: VER, c: A.pack(card()), pala: g.save.pala, e: g.save.trail }); beat(); },
    msg: hear, gone: () => { stop(); const n = foe ? foe.n : ''; g.gone(); msg({ t: g.L.gone(n), p: g.L.goneP, b: [[g.L.ready, shut, 'go']], esc: shut }); live = null; }, fail: (w) => { stop(); live = null; room(''); msg({ t: g.L.liveT, p: err(w), b: [[g.L.ready, shut, 'go']], esc: shut }); },
  });
  let hb = 0, ok = 0; const stop = () => { clearInterval(hb); hb = 0; };
  /** Late una vez por segundo; si el otro deja de latir, se ha ido. */
  function beat() { stop(); ok = 0; hb = setInterval(() => { if (!live || !live.up) return stop(); live.say({ k: 'vivo' }); ok = document.hidden ? 0 : ok + 1; if (ok > 4 && performance.now() - live.seen > (live.hold ? 45e3 : 9e3)) live.bye(); }, 1000); }
  function host() { const L = g.L; if (live) drop(); live = new Live(on()); foe = null; msg({ t: L.liveT, p: L.liveO, b: [[L.cancel, drop]], esc: drop }); live.open(); }
  function join(c) { const L = g.L; if (live) drop(); live = new Live(on()); foe = null; msg({ t: L.liveT, p: L.liveJ(c), b: [[L.cancel, drop]], esc: drop }); note(L.liveN); live.join(c); }
  function drop() { const l = live; live = null; stop(); room(''); shut(); if (l) l.close(); }
  function hear(m) {
    if (m.k === 'hola') { foe = A.unpack(m.c); if (!foe || m.v !== VER) { const l = live; live = null; l.close(); stop(); return msg({ t: g.L.liveT, p: g.L.err.old, b: [[g.L.ready, shut, 'go']], esc: shut }); } foe.pala = String(m.pala || ''); foe.e = String(m.e || ''); absorb([foe]); if (live.host) begin(); }
    else if (m.k === 'cfg' && !live.host && foe) { cfg = { place: String(m.place) }; shut(); live.reset(); live.ready = false; live.again = live.want = false; g.live(); }
    else if (m.k === 'listo') live.ready = true; else if (m.k === 'pausa') { live.hold = !!m.v; } else if (m.k === 'otra') { live.want = true; if (live.again) begin(); else g.ask(); }
  }
  function begin() { if (!live || !live.host) return; const l = ['azotea', 'playa', 'selva', 'nieve', 'feria'].filter((p) => !cfg || p !== cfg.place); cfg = { place: l[Math.floor(Math.random() * l.length)] }; live.reset(); live.ready = false; live.again = live.want = false; live.say({ k: 'cfg', place: cfg.place }); shut(); g.live(); }
  /** Revancha: empieza cuando la han pedido los dos. */
  function again() { live.again = true; live.say({ k: 'otra' }); if (live.want && live.host) begin(); }
  /** Apunta quién ha ganado el partido en directo. */
  function tally(win) { const i = me().f.findIndex((f) => f.id === foe.id); if (i < 0) return [0, 0]; const r = (me().f[i].r || [0, 0]).slice(); r[win ? 0 : 1]++; me().f[i].r = r; g.store(); return r; }
  addEventListener('pagehide', () => { if (live) live.close(); });

  for (const [i, fn] of [['aBack', () => g.home()], ['aP', () => { if (day <= A.dayIx()) g.reto(); }], ['aC', () => g.pick()], ['aN', rename], ['aS', invite], ['aV', host], ['aJ', typeCode], ['aQ', leave]]) g.on(i, fn);
  return { canLive, to, draw, label, news, arrive, invite, score, row, sync, esc, host, join, drop, again, tally, num, test, get day() { return day; }, get live() { return live && live.up ? live : null; }, get foe() { return foe; }, get cfg() { return cfg; }, get rec() { return last; }, get rows() { return rows(); } };
}
/** Datos de Amigos guardados, revisados; o nuevos. */
export function amiOf(o) { const c = A.clean({ ...(o || {}), w: 'zorro' }); if (!c || !/^[a-z0-9]{16,40}$/.test(o.key)) return { id: A.newId(), key: A.newId(24), n: A.nick(portal.name) || A.newNick(), wk: A.weekOf(), p: [0, 0, 0, 0, 0, 0, 0], liga: '', f: [] }; return { id: c.id, key: o.key, n: c.n, wk: c.wk, p: c.p, liga: A.short(o.liga, 6), f: (Array.isArray(o.f) ? o.f : []).map((f) => { const k = A.clean(f); if (k && Array.isArray(f.r)) k.r = [f.r[0] | 0, f.r[1] | 0]; return k; }).filter(Boolean).slice(-40) }; }
