/* Pantalla «En línea»: tu ficha, buscar partido, sala propia con sus reglas, código y la sala con sus sitios. Las reglas de quién entra y quién sigue
   están en sala.mjs. g es lo que presta el juego y F, la pantalla de Amigos: { msg, shut, note, share, err, absorb }. */
import { forma } from './evolucion.mjs';
import * as A from './amigos.mjs';
import { DIVS, divOf } from './liga.mjs';
import { Sala, TOS, reach } from './sala.mjs';
import { Nostr, Tablon, Hilo } from './cita.js';
import { canLive, Enlace } from './red.js';
import { portal, link, room, onJoin, instant } from './portal.js';
export function enlinea(g, F) {
  const { $, el, face } = g; let sala = null, dentro = [], slow = 0, news = '', newsT = 0, want = null; const size = () => (g.save.tips.net === 1 ? 1 : 2), PL = ['', 'azotea', 'playa', 'selva', 'nieve', 'feria', 'puerto', 'canon', 'metro', 'torre'];
  /** Con desconocidos solo se enseña un nombre que no haya escrito nadie a mano: el del portal o uno de los que pone el juego. */
  const alias = () => (portal.name || A.auto(g.save.ami.n) ? g.save.ami.n : (alias.n = alias.n || A.newNick())), me = (open) => ({ ...g.card(), n: open ? alias() : g.save.ami.n, a: alias(), pala: g.save.pala, e: g.save.trail, d: g.save.dance, c: open ? '' : F.pack() });
  const tell = (t, ms = 3600) => { news = t; newsT = performance.now() + ms; };
  const on = {
    draw: () => { if (g.mode === 'net') draw(); }, open: (c, f) => room(c, f), slow: (k) => { slow = k ? 2 : slow || 1; draw(); },
    begin: (mid) => { slow = 0; want = null; if (!sala.fast) for (const s of sala.seats) if (s && s.c && s.n !== g.save.ami.n) { const f = A.unpack(s.c); if (f && f.id !== g.save.ami.id) F.absorb([f]); } g.live(!!mid && sala.size > 1); }, cast: () => g.cast(),
    news: (t, n) => { const L = g.L.net; if (t === 'redo') return tell(L.redo); if (t === 'red') return g.toast(L.red); if (!/^(viene|entra|sale)$/.test(t) || (t === 'entra' && sala.seat(0) && !sala.seat(0).bot && sala.seat(0).n === n)) return; tell(L[t](n)); g.jingle(t === 'sale' ? [523, 392] : [659, 880], .08); if (/end|net/.test(g.mode)) g.toast(L[t](n)); },
    again: (n, of) => { want = [n, of]; g.want(); }, gone: (n) => { const was = sala && sala.fast; sala = null; g.gone(); F.msg({ t: g.L.gone(n || g.L.net.t), p: g.L.goneP, b: was ? [[g.L.close, F.shut], [g.L.net.go, () => { F.shut(); quick(); }, 'go']] : [[g.L.ready, F.shut, 'go']], esc: F.shut }); draw(); },
    fail: (w) => { sala = null; g.gone(); draw(); F.msg({ t: g.L.net.t, p: F.err(w), b: [[g.L.ready, F.shut, 'go']], esc: F.shut }); },
    gesto: (i, k) => g.gesto(i, k), move: (n) => { want = null; g.jingle([523, 392], .08); g.move(n); }, host: () => g.host(), resume: () => g.resume(), back: () => g.back(), lobby: () => { want = null; g.lobby(); draw(); },
  };
  const fresh = (open) => { drop(); slow = 0; dentro = []; g.store(); return (sala = new Sala(me(open), on, portal.board ? { board: 1, cita: (o) => new Tablon(o, portal.board), link: (c, id, o) => new Hilo(c, id, o) } : { cita: (o) => new Nostr(o, window.PZ_CITAS), link: (c, id, o) => new Enlace(o) })); };
  const quick = () => { to(); fresh(true).quick(size()); draw(); }, make = (n = size()) => { to(); fresh(false).create(n); draw(); }, join = (c) => { to(); fresh(false).join(c); draw(); };
  function drop() { const s = sala; sala = null; if (s) s.close(); room('', false); }
  function to() { if (g.mode !== 'net') g.open('net'); draw(); }
  function back() { if (sala) { drop(); draw(); } else g.home(); }
  const div = (c) => g.L.div[DIVS[divOf(c)].id];
  /** Tu ficha y los últimos partidos. */
  function card() {
    const L = g.L, N = L.net, s = g.save, d = divOf(s.cup), t = $('nE'), w = $('nW'); $('nD').dataset.d = d; $('nD').querySelector('.em').innerHTML = g.CUP; t.replaceChildren(el('b', '', `${div(s.cup)} ${s.cup}`)); if (g.lost) t.append(' ', el('em', '', String(g.lost))); if (s.on[0] + s.on[1]) t.append(`. ${N.rec(...s.on)}`);
    w.replaceChildren(...(s.riv.length ? [el('h3', '', N.last)] : []), ...s.riv.slice(0, 3).map((r) => { const e = el('div', r.r[0] > r.r[1] ? 'w' : ''), f = el('div', 'f'); f.append(...r.w.map((k) => face(k))); e.append(f, el('span', '', `${N.vs} ${r.n.join(', ')}`), el('strong', '', `${r.r[0]} – ${r.r[1]}`)); return e; }));
  }
  /** Reglas de la sala: tres botones que van cambiando. Los invitados solo las ven. */
  function rules(s) {
    const L = g.L, N = L.net, o = s.opt, next = (l, v) => l[(l.indexOf(v) + 1) % l.length]; $('nF').replaceChildren(...[[N.to(o.to), { to: next(TOS, o.to) }], [N.loco[o.loco], { loco: o.loco ? 0 : 1 }], [o.place ? L.place[o.place] : N.any, { place: next(PL, o.place) }]].map(([t, ch]) => { const b = el('button', '', t); b.disabled = !s.host; b.onclick = () => { g.click(); s.rule(ch); }; return b; }));
  }
  function draw() {
    if (g.mode !== 'net') return; const L = g.L, N = L.net, s = sala, wait = s && s.st !== 'juega', inside = !!s && s.seats.length > 0; $('nBack').textContent = L.back; $('nM').hidden = !!s; $('nR').hidden = !wait;
    if (!s) { $('nT').textContent = N.t; $('nP').textContent = N.p; card(); $('nS').replaceChildren(...[1, 2].map((k) => { const b = el('button', '', N.size[k - 1]); b.setAttribute('aria-pressed', size() === k); b.onclick = () => { g.click(); g.save.tips.net = k; g.store(); draw(); }; return b; })); $('nG').textContent = N.go; $('nV').textContent = N.priv; $('nJ').textContent = L.haveC; g.cara($('nC').querySelector('.face'), g.save.who, g.fm(g.save.who)); $('nC').querySelector('span').textContent = L.change; return; }
    if (!wait) return; const left = s.left, first = s.seats[0], mine = inside && !s.fast, free = inside && s.seats.some((k) => !k); $('nA').textContent = !inside ? (s.fast ? N.seek : N.knock(s.code)) : s.fast ? N.seek : s.host ? N.room : first ? N.of(first.n) : ''; $('nL').hidden = !inside; $('nL').className = s.size === 1 ? 'uno' : '';
    if (inside) { const h = s.size, antes = dentro; dentro = s.seats.map((k) => (k ? k.n : '')); if (s.fast && antes.length && dentro.some((n, i) => n && n !== antes[i])) g.jingle([659, 880], .07); $('nL').replaceChildren(...[0, 1].map((t) => { const d = el('div'); d.style.setProperty('--c', g.team[t]); d.append(el('em', '', t ? N.them : N.us)); for (let k = 0; k < h; k++) { const i = t * h + k, ix = i ^ s.v, p = s.seats[ix], b = el('button', p ? (i && antes.length && antes[ix] !== p.n ? 'nu' : '') : 'v'), can = s.st === 'sala' && !s.fast && h > 1 && (s.host ? !!ix && !!p : !p), q = el('div'); if (p) b.append(face(p.w, forma(p.lv))); q.append(el('span', '', p ? (i ? p.n : L.you) : N.free)); if (p) { const m = el('small', '', p.g ? N.wins(p.g) : div(p.cup)); if (!p.g) m.dataset.d = divOf(p.cup); q.append(m); } b.append(q); b.disabled = !can; b.onclick = () => { g.click(); s.sit(ix); }; d.append(b); } return d; })); }
    const t = !inside ? (slow ? (slow === 2 ? N.otraV : N.slow) : s.fast ? (reach(s.waited) > 1 ? N.far : N.near) : '') : left && !(s.fast && free) ? N.left(left) : s.host ? (free && !s.fast ? N.bots : '') : first ? N.wait(first.n) : ''; $('nI').textContent = t; $('nI').hidden = !t; const tip = inside && s.st === 'sala' ? (s.fast ? `${free ? `${reach(s.waited) > 1 ? N.far : N.near}. ` : ''}${N.as(s.seat(0).n)}` : s.size > 1 ? (s.host ? (s.people > 1 ? N.swap : N.fun) : N.move) : N.fun) : ''; $('nH').textContent = tip; $('nH').hidden = !tip;
    $('nF').hidden = !mine; if (mine) rules(s); $('nK').hidden = !mine; $('nK').textContent = s.code; $('nN').textContent = N.inv; $('nN').hidden = !free || (s.fast && s.people < 2); $('nO').textContent = s.fast ? N.now : N.start; $('nO').hidden = !inside || !s.host; $('nX').textContent = L.quit; $('nY').textContent = N.others; $('nY').hidden = !(mine && s.host && free && s.st === 'sala' && s.size === 2 && s.people > 1);
  }
  /** Manda el enlace o el código de la sala. */
  async function invite() { const L = g.L, c = sala && sala.code; if (!c) return; const url = await link({ s: c }); if (!sala || sala.code !== c) return; F.share({ t: L.net.t, p: url ? L.net.invP : L.net.invC, big: c, text: `${L.msgS}\n${url || `${L.code}: ${c}`}` }); }
  function code() { const L = g.L; F.msg({ t: L.codeT, p: L.net.codeP, input: { max: 400 }, b: [[L.cancel, F.shut], [L.go, () => { const v = $('xI').value, s = (/[#&?]s=([A-Za-z0-9]{4})/.exec(v) || [])[1] || A.short(v, 4); if (!s) return F.note(L.err.code); F.shut(); join(s.toUpperCase()); }, 'go']], esc: F.shut }); }
  /** Mientras se busca, el texto cambia al ampliar la búsqueda. */
  setInterval(() => { if (sala && sala.st === 'busca' && sala.fast && g.mode === 'net') draw(); }, 1000);
  addEventListener('pagehide', () => { if (sala) sala.close(); }); onJoin((s) => { const c = A.short(s, 4); if (c && canLive()) { F.shut(); join(c); } });
  for (const [i, fn] of [['nBack', back], ['nG', quick], ['nV', () => make()], ['nJ', code], ['nC', () => g.pick('net')], ['nN', invite], ['nO', () => sala && sala.begin()], ['nX', back], ['nY', () => sala && sala.seek()], ['hNet', to]]) g.on(i, fn);
  return { to, join, make, drop, back, canLive, instant, tell, div, get want() { return want; }, get live() { return sala; }, get news() { return performance.now() < newsT ? news : ''; }, quick };
}
