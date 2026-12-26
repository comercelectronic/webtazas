/* Pantalla de Amigos: pruebas de la semana, tabla, invitaciones y liga con código. Los partidos en línea están en enlinea.js.
   g es lo que presta el juego: { $, el, face, faceX, save, L, mode, store, card, go, start, home, open, click, jingle, setViews, me0, touch, on } */
import { forma } from './evolucion.mjs';
import * as A from './amigos.mjs';
import { api, canLive } from './red.js';
import { enlinea } from './enlinea.js';
import { portal, inFrame, link, send, arrival } from './portal.js';
import { sube, baja } from './buzon.js';
const num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f');
export function pandilla(g) {
  const { $, el, face } = g; let day = A.dayIx(), busy = false, last = null, ask = null;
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
    const L = g.L, w = me().wk, now = A.dayIx(), t = test(), l = rows(); $('aBack').textContent = L.back; $('aN').disabled = !!portal.name; $('aN').querySelector('svg').style.display = portal.name ? 'none' : ''; $('aN').querySelector('span').textContent = me().n; g.cara($('aN').querySelector('.face'), g.save.who, g.fm(g.save.who)); $('aT').textContent = L.amiT; $('aH').textContent = L.leftT(A.hoursLeft());
    $('aD').replaceChildren(...Array.from({ length: 7 }, (_, i) => { const b = el('button', (me().p[i] ? 'ok' : '') + (i > now ? ' lk' : '') + (i === now && !me().p[i] ? ' nx' : '')); b.append(el('b', '', L.dias[i]), el('span', '', me().p[i] ? num(me().p[i]) : i > now ? '' : '–')); b.setAttribute('aria-label', `${L.retoN(L.diaN[i])}. ${i > now ? L.lockD(L.diaN[i]) : me().p[i] ? L.pts(me().p[i]) : ''}`); b.setAttribute('aria-pressed', i === day); b.onclick = () => { g.click(); day = i; draw(); }; return b; }));
    const lock = day > now; $('aG').textContent = `${L.place[t.place]}${t.dianas ? '. ' + L.gymR : t.mut ? '. ' + L.mut[t.mut][0] : ''}. ${lock ? L.lockD(L.diaN[day]) + '.' : t.dianas ? L.goal.dianas : L.goal.score(A.TIME)}`; $('aG').classList.toggle('m', lock); $('aP').textContent = L.play; $('aP').disabled = lock; $('aP').style.opacity = lock ? .45 : 1; g.cara($('aC').querySelector('.face'), g.save.who, g.fm(g.save.who)); $('aC').querySelector('span').textContent = L.change;
    $('aL').replaceChildren(...l.map((f) => { const e = el('div', f.me ? 'me' : ''), r = f.r && (f.r[0] || f.r[1]) ? el('small', '', `${f.r[0]}–${f.r[1]}`) : ''; const n = el('span', 'n', f.n); if (r) n.append(r); e.append(el('b', '', f.t ? f.pos : '–'), face(f.w, forma(f.lv)), n, el('strong', '', num(f.t))); return e; })); $('aO').hidden = l.length > 1; $('aO').textContent = L.alone;
    $('aS').textContent = L.invite; $('aV').textContent = L.net.t; $('aV').hidden = !canLive(); $('aJ').textContent = L.haveC; $('aQ').hidden = !me().liga; $('aQ').textContent = L.ligaC(me().liga);
  }
  /** Texto pequeño del botón de la portada. */
  const label = () => { week(); const l = rows(), k = l.find((f) => f.me); return l.length > 1 && k.t ? g.L.posn(k.pos, l.length) : l.length > 1 && l[0].t ? g.L.pts(l[0].t) + ': ' + l[0].n : g.L.amiC; };

  // ---------- Semana ----------
  let won = null;
  function week() { const a = me(), w = A.weekOf(); if (a.wk === w) return; const r = a.wk < w ? A.closeWeek(card(), a.f) : null; a.wk = w; a.p = [0, 0, 0, 0, 0, 0, 0]; day = A.dayIx(); if (r) { won = r; g.save.coins += r.coins; } g.store(); }
  function news() { if (!won || !$('dMsg').hidden) return; const r = won, L = g.L; won = null; msg({ t: L.weekT, p: `${L.weekP(r.pos, r.of, r.top)} ${L.weekN}`, big: L.gain(r.coins), b: [[L.ready, shut, 'go']], esc: shut }); g.jingle(r.pos === 1 ? [659, 784, 988, 1319] : [523, 659, 784], .1); }

  // ---------- Liga e invitaciones ----------
  const absorb = (l) => { for (const f of l) if (f.id !== me().id) me().f = A.merge(me().f, f); g.store(); };
  let said = '', saidAt = -1e9;
  /** Pone al día la liga. Sin puntos nuevos, como mucho una vez cada 30 segundos. */
  async function sync() { correo(); const a = me(), now = JSON.stringify([a.liga, card()]); if (!a.liga || !portal.api || busy || (now === said && performance.now() - saidAt < 3e4)) return; busy = true; said = now; saidAt = performance.now(); try { absorb((await api('liga', { code: a.liga, me: card(), key: a.key })).gente); } catch (e) { if (e.code === 'code') { a.liga = ''; g.store(); } } busy = false; if (g.mode === 'ami') draw(); if (g.mode === 'end' && last) row(); }
  let dejado = '', miro = -1e9;
  /** Deja mi ficha a los amigos si ha cambiado, y recoge las suyas. */
  async function correo(ya) {
    const a = me(); if (inFrame || !canLive()) return; const ids = a.f.map((f) => f.id), f = A.pack(card()), k = ids.join() + f; if (ids.length && k !== dejado) { dejado = k; sube(a.key, a.id, ids, f); } if (!ya && performance.now() - miro < 8e3) return; miro = performance.now();
    const foto = () => JSON.stringify(rows().map((q) => [q.id, q.n, q.t, q.w])), antes = foto(), l = (await baja(a.id)).map(A.unpack).filter(Boolean); if (!l.length) return; const nuevos = l.filter((q) => q.id !== a.id && !a.f.some((o) => o.id === q.id)); absorb(l); if (nuevos.length) correo(); if (foto() === antes) return; if (g.mode === 'ami') { draw(); if (nuevos.length) { g.toast(g.L.amiN(nuevos[0].n)); g.jingle([659, 784, 988], .07); } } if (g.mode === 'end' && last) row();
  }
  setInterval(() => { if (g.mode === 'ami' && !document.hidden) correo(); }, 15000);
  async function invite() {
    const L = g.L; if (portal.api && !me().liga) { try { me().liga = (await api('liga', { me: card(), key: me().key })).code; g.store(); if (g.mode === 'ami') draw(); } catch (e) { /* sin servidor también se puede retar */ } }
    const url = await link({ l: me().liga, a: A.pack(card()) }), code = me().liga || A.pack(card()); share({ t: L.invT, p: url ? L.invP : L.invC, text: url ? `${L.msgA(mine())}\n${url}` : `${L.msgA(mine())}\n${L.code}: ${code}`, big: me().liga });
  }
  function share({ t, p, text, big, more = [] }) { const L = g.L, able = g.touch && !inFrame && !!navigator.share; msg({ t, p, big, code: text, b: [[L.close, shut], ...more, [able ? L.sendB : L.copy, async () => { const r = await send(text, able); if (r === 'copia') note(L.copied); if (r === 'no') { $('xC').focus(); $('xC').select(); note(L.copyNo); } }, 'go']], esc: shut }); }
  async function enter(code) { const a = me(), r = await api('liga', { code, me: card(), key: a.key }); a.liga = r.code; absorb(r.gente); }
  function typeCode() {
    const L = g.L; msg({ t: L.codeT, p: L.codeP, input: { max: 4000 }, b: [[L.cancel, shut], [L.go, async (b) => { const v = $('xI').value, f = A.unpack(v), l = (/[#&]l=([A-Za-z0-9]{6})/.exec(v) || [])[1] || A.short(v, 6), s = (/[#&]s=([A-Za-z0-9]{4})/.exec(v) || [])[1] || A.short(v, 4); if (!f && !l && !s) return note(L.err.code); if (s && !f && !l) { if (!canLive()) return note(L.err.off); shut(); return N.join(s.toUpperCase()); } if (f) absorb([f]); if (l && portal.api) { b.disabled = true; try { await enter(l); } catch (e) { b.disabled = false; if (!f) return note(err(e.code)); } } else if (!f) return note(L.err.off); shut(); draw(); correo(1); g.jingle([659, 784, 988], .07); }, 'go']], esc: shut });
  }
  function rename() { const L = g.L; msg({ t: L.nameT, p: L.nameP, input: { v: me().n, max: 12 }, b: [[L.cancel, shut], [L.saveB, () => { const n = A.nick($('xI').value); if (!n) { $('xE').hidden = !$('xI').value.trim(); $('xE').textContent = L.nameX; return; } me().n = n; g.store(); shut(); draw(); sync(); }, 'go']], esc: shut }); $('xI').select(); }
  function leave() { const L = g.L; msg({ t: L.ligaC(me().liga), p: L.leaveP, b: [[L.leave, () => { const a = me(); api('salir', { code: a.liga, id: a.id, key: a.key }).catch(() => { /* se borra sola */ }); a.liga = ''; g.store(); shut(); draw(); }], [L.invite, () => { shut(); invite(); }, 'go']], esc: shut }); }
  /** Se ha entrado con el enlace de alguien. */
  function arrive() {
    const o = arrival(), L = g.L, f = o.a && A.unpack(o.a), l = o.l && A.short(o.l, 6), s = o.s && A.short(o.s, 4); if (s && canLive()) { N.join(s); return true; } if (f && f.id === me().id) { to(); return true; } if (!f && !l) return false; if (f) absorb([f]); const n = f ? A.total(f, me().wk) : 0;
    msg({ t: f ? L.chT(f.n) : L.ligaC(l), who: f ? f.w : '', p: L.chP(n), b: [[L.accept, async () => { shut(); if (l && portal.api) { try { await enter(l); } catch (e) { /* se queda la ficha del enlace */ } } to(A.dayIx()); }, 'go']], esc: shut }); return true;
  }

  // ---------- Final de una prueba ----------
  /** Apunta los puntos. Devuelve si es la mejor marca. */
  function score(n) { const a = me(), t = test(), was = a.p[day]; last = { n, was, rec: n > was, t }; if (n > was) { a.p[day] = Math.min(A.MAXS, n); g.store(); } sync(); return last; }
  function row() { const L = g.L, l = rows(), k = l.find((f) => f.me), up = [...l].reverse().find((f) => f.t > k.t), f = up || l.find((q) => !q.me), e = $('eF'); e.hidden = false; g.cara(e.querySelector('.face'), (f || k).w, forma((f || k).lv)); e.querySelector('span').textContent = up ? L.toPass(num(up.t - k.t + 5), up.n) : l.length > 1 ? L.first : L.alone; e.querySelector('.bar i').style.width = (up ? Math.max(4, k.t / up.t * 100) : l.length > 1 ? 100 : 4) + '%'; e.querySelector('.n').textContent = l.length > 1 ? L.posn(k.pos, l.length) : ''; }

  // ---------- En línea ----------
  /** Apunta quién ha ganado el partido en directo. */
  function tally(id, win) { const i = me().f.findIndex((f) => f.id === id); if (i < 0) return null; const r = (me().f[i].r || [0, 0]).slice(); r[win ? 0 : 1]++; me().f[i].r = r; g.store(); return r; }
  const N = enlinea(g, { msg, shut, note, share, err, absorb, pack: () => A.pack(card()) });

  for (const [i, fn] of [['aBack', () => g.home()], ['aP', () => { if (day <= A.dayIx()) g.reto(); }], ['aC', () => g.pick()], ['aN', rename], ['aS', invite], ['aV', () => N.to()], ['aJ', typeCode], ['aQ', leave]]) g.on(i, fn);
  return { canLive, to, draw, label, news, arrive, invite, score, row, sync, esc, tally, num, test, net: N, get day() { return day; }, get rec() { return last; }, get rows() { return rows(); } };
}
/** Datos de Amigos guardados, revisados; o nuevos. */
export function amiOf(o) { const c = A.clean({ ...(o || {}), w: 'zorro' }); if (!c || !/^[a-z0-9]{16,40}$/.test(o.key)) return { id: A.newId(), key: A.newId(24), n: A.nick(portal.name) || A.newNick(), wk: A.weekOf(), p: [0, 0, 0, 0, 0, 0, 0], liga: '', f: [] }; return { id: c.id, key: o.key, n: c.n, wk: c.wk, p: c.p, liga: A.short(o.liga, 6), f: (Array.isArray(o.f) ? o.f : []).map((f) => { const k = A.clean(f); if (k && Array.isArray(f.r)) k.r = [f.r[0] | 0, f.r[1] | 0]; return k; }).filter(Boolean).slice(-40) }; }
