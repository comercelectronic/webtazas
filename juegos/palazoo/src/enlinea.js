/* Pantalla «En línea»: buscar partido, sala propia, código y la sala con sus sitios. Las reglas de la sala están en sala.mjs.
   g es lo que presta el juego y F, la pantalla de Amigos: { msg, shut, note, share, err, absorb }. */
import * as A from './amigos.mjs';
import { Sala } from './sala.mjs';
import { Nostr, Tablon, Hilo } from './cita.js';
import { canLive, Enlace } from './red.js';
import { portal, link, room, onJoin, instant } from './portal.js';
export function enlinea(g, F) {
  const { $, el, face } = g; let sala = null, slow = false, news = '', newsT = 0, want = null; const size = () => (g.save.tips.net === 1 ? 1 : 2);
  /** Con desconocidos solo se enseña un nombre que no haya escrito nadie a mano: el del portal o uno de los que pone el juego. */
  const alias = () => (portal.name || A.auto(g.save.ami.n) ? g.save.ami.n : (alias.n = alias.n || A.newNick())), me = (open) => ({ ...g.card(), n: open ? alias() : g.save.ami.n, pala: g.save.pala, e: g.save.trail, c: open ? '' : F.pack() });
  const on = {
    draw: () => { if (g.mode === 'net') draw(); }, open: (c, f) => room(c, f), slow: () => { slow = true; draw(); },
    begin: () => { slow = false; want = null; if (!sala.fast) for (const s of sala.seats) if (s && s.c && s.n !== g.save.ami.n) { const f = A.unpack(s.c); if (f && f.id !== g.save.ami.id) F.absorb([f]); } g.live(); }, cast: () => g.cast(),
    news: (t, n) => { const L = g.L.net; if (!L[t] || (t === 'entra' && sala.seat(0) && !sala.seat(0).bot && sala.seat(0).n === n)) return; news = L[t](n); newsT = performance.now(); g.jingle(t === 'sale' ? [523, 392] : [659, 880], .08); },
    again: (n, of) => { want = [n, of]; g.want(); }, gone: (n) => { const was = sala && sala.fast; sala = null; g.gone(); F.msg({ t: g.L.gone(n || g.L.net.t), p: g.L.goneP, b: was ? [[g.L.close, F.shut], [g.L.net.go, () => { F.shut(); quick(); }, 'go']] : [[g.L.ready, F.shut, 'go']], esc: F.shut }); draw(); },
    fail: (w) => { sala = null; draw(); F.msg({ t: g.L.net.t, p: F.err(w), b: [[g.L.ready, F.shut, 'go']], esc: F.shut }); },
  };
  const fresh = (open) => { drop(); slow = false; g.store(); return (sala = new Sala(me(open), on, portal.board ? { board: 1, cita: (o) => new Tablon(o, portal.board), link: (c, id, o) => new Hilo(c, id, o) } : { cita: (o) => new Nostr(o, window.PZ_CITAS), link: (c, id, o) => new Enlace(o) })); };
  const quick = () => { to(); fresh(true).quick(size()); draw(); }, make = (n = size()) => { to(); fresh(false).create(n); draw(); }, join = (c) => { to(); fresh(false).join(c); draw(); };
  function drop() { const s = sala; sala = null; if (s) s.close(); room('', false); }
  function to() { if (g.mode !== 'net') g.open('net'); draw(); }
  function back() { if (sala) { drop(); draw(); } else g.home(); }
  function draw() {
    if (g.mode !== 'net') return; const L = g.L, N = L.net, s = sala, wait = s && s.st !== 'juega', inside = !!s && s.seats.length > 0; $('nBack').textContent = L.back; $('nM').hidden = !!s; $('nR').hidden = !wait;
    if (!s) { $('nT').textContent = N.t; $('nP').textContent = N.p; $('nS').replaceChildren(...[1, 2].map((k) => { const b = el('button', '', N.size[k - 1]); b.setAttribute('aria-pressed', size() === k); b.onclick = () => { g.click(); g.save.tips.net = k; g.store(); draw(); }; return b; })); $('nG').textContent = N.go; $('nV').textContent = N.priv; $('nJ').textContent = L.haveC; $('nC').querySelector('.face').style.setProperty('--x', g.faceX(g.save.who)); $('nC').querySelector('span').textContent = L.change; return; }
    if (!wait) return; const left = s.left, first = s.seats[0]; $('nA').textContent = !inside ? (s.fast ? N.seek : N.knock(s.code)) : s.fast ? N.seek : s.host ? N.room : first ? N.of(first.n) : ''; $('nL').hidden = !inside; $('nL').className = s.size === 1 ? 'uno' : '';
    if (inside) { const h = s.size; $('nL').replaceChildren(...[0, 1].map((t) => { const d = el('div'); d.style.setProperty('--c', g.team[t]); d.append(el('em', '', t ? N.them : N.us)); for (let k = 0; k < h; k++) { const i = t * h + k, ix = i ^ s.v, p = s.seats[ix], b = el('button', p ? '' : 'v'), can = s.st === 'sala' && !s.fast && h > 1 && (s.host ? !!ix && !!p : !p); if (p) b.append(face(p.w)); b.append(el('span', '', p ? (i ? (p.bot ? 'Bot' : p.n) : L.you) : N.free)); b.disabled = !can; b.onclick = () => { g.click(); s.sit(ix); }; d.append(b); } return d; })); }
    const t = !inside ? (slow ? N.slow : '') : left ? N.left(left) : s.host ? (s.seats.some((k) => !k) ? N.bots : '') : first ? N.wait(first.n) : ''; $('nI').textContent = t; $('nI').hidden = !t; const tip = inside && !s.fast && s.size > 1 && s.st === 'sala' ? (s.host ? (s.people > 1 ? N.swap : '') : N.move) : ''; $('nH').textContent = tip; $('nH').hidden = !tip;
    $('nK').hidden = !inside || s.fast; $('nK').textContent = s.code; $('nN').textContent = N.inv; $('nN').hidden = !inside || !s.seats.some((k) => !k); $('nO').textContent = s.fast ? N.now : N.start; $('nO').hidden = !inside || !s.host; $('nX').textContent = L.quit;
  }
  /** Manda el enlace o el código de la sala. */
  async function invite() { const L = g.L, c = sala && sala.code; if (!c) return; const url = await link({ s: c }); if (!sala || sala.code !== c) return; F.share({ t: L.net.t, p: url ? L.net.invP : L.net.invC, big: c, text: `${L.msgS}\n${url || `${L.code}: ${c}`}` }); }
  function code() { const L = g.L; F.msg({ t: L.codeT, p: L.net.codeP, input: { max: 400 }, b: [[L.cancel, F.shut], [L.go, () => { const v = $('xI').value, s = (/[#&?]s=([A-Za-z0-9]{4})/.exec(v) || [])[1] || A.short(v, 4); if (!s) return F.note(L.err.code); F.shut(); join(s.toUpperCase()); }, 'go']], esc: F.shut }); }
  addEventListener('pagehide', () => { if (sala) sala.close(); }); onJoin((s) => { const c = A.short(s, 4); if (c && canLive()) { F.shut(); join(c); } });
  for (const [i, fn] of [['nBack', back], ['nG', quick], ['nV', () => make()], ['nJ', code], ['nC', () => g.pick('net')], ['nN', invite], ['nO', () => sala && sala.begin()], ['nX', back], ['hNet', to]]) g.on(i, fn);
  return { to, join, make, drop, back, canLive, instant, get want() { return want; }, get live() { return sala; }, get news() { return performance.now() - newsT < 3600 ? news : ''; }, quick };
}
