// La guía: una sola tarjeta que dice qué hacer ahora, cómo se hace y cuánto paga, con la línea rosa hasta el sitio.
// Primero enseña lo básico (tres pasos), luego va proponiendo cosas. La tarea no cambia hasta que la terminas o pides otra (Tab o tocar la tarjeta).
import { t, eur, any } from './textos.js';
import { PAY, VEH, ORDER, UPS, upCost, evolveCost, levels, form, dayNo } from './datos.js';
import { aprop, forma } from './postals.js';
import { PREMI } from './temporada.js';
const D = (a, b, c, d) => Math.hypot(a - c, b - d);
export class Guia {
  constructor(G) { this.G = G; this.c = null; this.cd = {}; this.fet = 0; this.w = 0; this.rt = 0; this.pas = 0; }
  // ---------- los tres primeros pasos ----------
  tut(dt) {
    const { S, P, I, cav, der } = this.G, k = S.k, m = I.touch; if (k.w && k.w1 && k.d1) { this.acaba(true); return null; } if (this.G.fuig()) return null; if (k.w) this.pas += dt;
    // paso 2 hasta que sale; si a los 45 s no ha salido, se pasa al derrape y luego se vuelve
    const n = !k.w ? 1 : cav.on ? 2 : !k.w1 && (k.d1 || this.pas < 45) ? 2 : 3, prem = '+' + eur(PAY.first); if (cav.on) return { tut: n, a: t('g2h'), b: t(m ? 'g2hm' : 'g2hb'), p: k.w1 ? null : cav.t / .7, n: k.w1 ? '' : prem };
    if (P.dr && n === 3) return { tut: 3, a: t('g3h'), b: der.a > 1 ? t(m ? 'g3om' : 'g3ob', der.dd > 0 ? 'D' : 'A') : t('g3hb'), p: this.G.dtut(), n: prem };
    if (n > 1 && P.v < 5.6) return { tut: n, a: t('g' + n), b: t(m ? 'gGasM' : 'gGasB'), x: t('gSkip'), sel: m ? '#tG' : '', n: prem, p: n === 3 ? this.G.dtut() : null };
    return { p: n === 3 ? this.G.dtut() : null, tut: n, a: t('g' + n), b: t('g' + n + (m ? 'm' : 'b')), x: t('gSkip'), sel: m ? ['#tG', '#tW', '#tD'][n - 1] : '', n: n > 1 ? '+' + eur(PAY.first) : '' };
  }
  acaba(ok) { const k = this.G.S.k; k.tut = k.w = k.w1 = k.d1 = k.jobs = k.goals = k.mis = k.ev = 1; this.G.tutOk(ok); }
  // ---------- propuestas, por orden ----------
  L() {
    const G = this.G, { S, P, I, T, jobs, ev, prog, festa, week, goals } = G, m = I.touch, k = S.k, o = S.own[S.cur], rosa = t('gRosa'); return [
      ['up', () => { if (!o || o.try || form(o) > 2) return; const evo = S.eur >= evolveCost(S.cur, o), c = Math.min(...UPS.filter(u => (o[u] || 0) < 3).map(u => upCost(S.cur, o[u] || 0))); if (!evo && S.eur < c * (k.g ? 1.1 : 1)) return; const n = levels(o); return { a: t(evo ? 'gEvo' : 'gUp'), b: t(m ? 'gUpM' : 'gUpB'), go: 'garage', sel: m && !k.g ? '#bTaller' : '', ok: () => levels(S.own[S.cur]) > n, cd: 60 }; }],
      ['job', () => { if (!jobs.L.length && !S.st.jobs && !jobs.cur) jobs.offer(); const j = [...jobs.L].sort((a, b) => D(a.x, a.z, P.x, P.z) - D(b.x, b.z, P.x, P.z))[0], n = S.st.jobs | 0; return j && { a: t('gJ_' + j.k), b: rosa, to: [j.x, j.z], n: '+' + eur(j.k === 'd' ? PAY.order : j.k === 'r' ? PAY.caravana : PAY.mission), val: () => jobs.L.includes(j), ok: () => (S.st.jobs | 0) > n, cd: 50 }; }],
      ['trick', () => k.trick ? null : { a: t('gTr'), b: t(m ? 'm9' : 't9'), ok: () => k.trick }],
      ['parc', () => { const p = G.parcs.prop(P); if (!p || Math.hypot(p.x - P.x, p.z - P.z) > 1500 && !G.parcs.cur) return; return { a: t('gPa', p.n), b: () => G.parcs.cur === p ? t('gPaB', G.parcs.n) : rosa, to: () => G.parcs.cur === p ? null : [p.x, p.z], p: () => G.parcs.cur === p ? G.parcs.n / 5 : 0, n: '+' + eur(1000), ok: () => S.pa >> p.i & 1, cd: 240 }; }],
      ['pol', () => S.esd === dayNo() || !k.pol ? null : { a: t('gPol'), b: t('gPolB'), to: () => { let b = null, d = 260; for (const c of T.cars) if ((c.k === 'poli' || c.k === 'gu') && c.x < 1e8) { const q = D(c.x, c.z, P.x, P.z); if (q < d) { d = q; b = [c.x, c.z]; } } return b; }, n: '+' + eur(PAY.escape + PAY.escDia), ok: () => S.esd === dayNo() }],
      ['mi', () => { const q = prog.active; if (!q) return; const p = q.k === 'zona' ? prog.B[q.z] : q.k === 'panot' ? prog.L[0] : q.k === 'job' ? jobs.L[0] : null; return { a: prog.mtxt(q), b: t('how_' + q.k), to: p ? [p.x, p.z] : null, p: () => q.p / q.v, n: '+' + eur(q.pay), ok: () => q.p >= q.v, val: () => prog.p.mi.L.includes(q), cd: 1 }; }],
      ['ev', () => ev.done || ev.run ? null : { a: ev.text(), b: () => ev.inZone() ? t('gEvZ') : rosa, to: () => ev.inZone() ? null : ev.spot(), p: () => ev.e.kind === 'd' ? ev.p / ev.e.goal : null, n: '+' + eur(PAY.event), ok: () => ev.done }],
      ['te', () => { const f = festa.L.filter(q => !festa.has(q.i)).sort((a, b) => D(a.x, a.z, P.x, P.z) - D(b.x, b.z, P.x, P.z))[0], n = festa.n; return f && { a: t('teG', festa.L.length, festa.cosa.toLowerCase()), b: rosa, to: [f.x, f.z], p: () => festa.n / festa.L.length, n: '+' + eur(PREMI[0]), ok: () => festa.n > n }; }],
      ['pos', () => { const q = aprop(P.x, P.z, S.p.pos || [], 1)[0]; return q && { a: t('gPos', q.n), b: rosa, to: [q.x, q.z], ok: () => S.p.pos?.includes(q.id) }; }],
      ['buy', () => { const id = ORDER.find(v => VEH[v].price && !(S.own[v] && !S.own[v].try) && S.eur >= VEH[v].price); return id && { a: t('gBuy', forma(id, 0)), b: t(m ? 'gUpM' : 'gUpB'), go: 'garage', ok: () => S.own[id] && !S.own[id].try, cd: 300 }; }],
      ['gl', () => { const c = goals.get(); return { a: c.txt, b: t('how_' + c.q.k), p: () => c.p / c.v, n: '+' + eur(c.pay), ok: () => c.done, val: () => goals.c === c || c.done, cd: 30 }; }],
      ['wk', () => { const n = week.s.t; return n > 2 ? null : { a: week.goalTxt, b: week.name, p: () => week.frac, n: '+' + eur(week.premi), ok: () => week.s.t > n }; }],
    ];
  }
  tria(tm) { let q = null; for (const [id, f] of this.L()) if (!(this.cd[id] > tm)) { const c = f(); if (c) { q = { id, ...c }; break; } } if (!q) for (const k in this.cd) delete this.cd[k]; return q; }
  posa(c) { this.c = c; this.rt = 0; if (c) { this.G.ui.nova(); this.G.snd.coin?.(1); } if (this.G.routeBy === 'guia') this.G.clearRoute(); }
  /** Otra propuesta. En el tutorial, saltarlo. */
  altra(tm) { if (!this.G.S.k.tut) return this.acaba(false); if (this.am) { this.am = 0; this.G.snd.click(); return this.G.deixa(); } if (!this.c || this.fet > 0) return; this.cd[this.c.id] = tm + 90; this.posa(null); this.G.snd.click(); }
  /** Cómo se llega: media vuelta, ya estás o la línea rosa. */
  nav(d, dir, txt) { return dir != null && Math.abs(dir) > 2.1 && d > 20 ? t('gVolta') : d < 38 ? t('gCer') : txt || t('gRosa'); }
  toca(tm) { const c = this.c; if (!this.am && c?.go) this.G.action(c.go); else this.altra(tm); }
  /** La mano que señala un botón se decide una sola vez por fotograma. */
  step(dt, tm) { this.sel = ''; this.mira(dt, tm); this.G.ui.ma(this.sel); }
  mira(dt, tm) {
    const ma = s => { this.sel = s; }, G = this.G, { S, P, ui, jobs, ev, I } = G; this.to = null; if (!S.k.tut) { ma(''); const q = P.on && this.tut(dt); if (q) { ma(!G.cav.on && !P.dr && q.sel); return ui.guia({ ...q, s: t('gPas', q.tut) }); } }
    if (this.fet > 0) { if ((this.fet -= dt) <= 0) this.posa(null); return; }
    const c = this.c; if (c?.ok()) { this.cd[c.id] = tm + (c.cd || 40); this.fet = 1.5; ma(''); ui.guia({ a: typeof c.a === 'function' ? c.a() : c.a, b: any('yay', tm * 10 | 0), n: c.n, fet: 1, s: t('gOk'), p: 1 }); return; }
    if (ui.jb) { const j = ui.jb, r = jobs.cur || ev.run; ma(''); this.to = r?.to; return ui.guia({ s: j.b ? `${t('gMis')} · ${j.b}` : t('gMis'), a: j.a, b: j.c || (j.h && j.heat < .45 && j.heat % .1 > .04 ? j.h : this.nav(j.d, j.dir)), n: j.t, p: j.heat, dir: j.dir, d: j.d, hurry: j.hurry, feina: 1 }); }
    if (G.off()) { ma(''); return ui.guia(null); } if (!P.on) { const v = G.veh(); this.to = v; return ui.guia({ s: t('gMis'), a: t('gPuja'), b: t(I.touch ? 'gPujaM' : 'gPujaB') }); }
    const am = G.amic(dt); this.am = am ? 1 : 0; if (am) { const d = D(...am.to, P.x, P.z), dir = G.dir(am.to); this.to = am.to; ma(''); return ui.guia({ s: t('segT'), a: t('segA', am.n), b: this.nav(d, dir), dir, d, x: t('segX') }); }
    if (!c || c.val && !c.val()) { if ((this.w -= dt) > 0 && !c) return; this.w = .5; const q = this.tria(tm); if (!q) return ui.guia(null); this.posa(q); }
    else if (c.id !== 'up' && !(this.cd.up > tm) && (this.wu = (this.wu || 0) - dt) <= 0) { this.wu = 1; const u = this.L()[0][1](); if (u && !(c.p?.() > .3)) this.posa({ id: 'up', ...u }); }
    const q = this.c, to = typeof q.to === 'function' ? q.to() : q.to, own = !G.routeBy || G.routeBy === 'guia'; this.to = to; if (to && own && (this.rt -= dt) <= 0 && D(...to, P.x, P.z) > 25) { this.rt = typeof q.to === 'function' ? 5 : 1e9; G.route(...to); G.routeBy = 'guia'; } if (!to && G.routeBy === 'guia') G.clearRoute();
    const d = to ? D(...to, P.x, P.z) : null, dir = to ? G.dir(to) : null, b = typeof q.b === 'function' ? q.b() : q.b; ma(q.sel || ''); ui.guia({ s: t('gMis'), a: q.a, b: to && b === t('gRosa') ? this.nav(d, dir, b) : b, n: q.n || '', p: q.p?.(), dir, d, go: q.go, x: q.go ? '' : t('gOtra') });
  }
}
