// Las normas del patinete: por dónde vas, a cuánto y quién te mira. Solo te multa quien te ve (patrulla, radar o cámara).
import { limit } from './cruces.js';
import { t, eur } from './textos.js';
import { PAY } from './datos.js';
import { ESTRELLA } from './placa.js';
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
/** Importe base, búsqueda que añade y espera entre dos iguales. */
export const FALTES = { vorera: [40, .34, 10], semafor: [70, .5, 5], velocitat: [60, .34, 11], contra: [55, .4, 10], ronda: [80, .6, 12], avanc: [45, .34, 8], atropell: [120, .9, 3], radar: [60, .25, 6], foto: [70, .3, 6] };
export class Normes {
  constructor(G) { this.G = G; this.tk = 0; this.cd = {}; this.g = 0; this.sup = 'lliure'; this.w = false; this.dur = 0; this.bk = 0; this.o = {}; }
  bike(x, z) { const C = this.G.C; for (const p of C.cells[C.cell(x, z)].p) if (p.t === 1 && C.lineDist(p.p, x, z) < 1.8) return p; return null; }
  where(x, z) {
    const { C } = this.G; if (C.water(x, z)) return ['mar']; if (this.G.parcs?.at(x, z)) return ['lliure']; if (Math.hypot(x - ESTRELLA[0], z - ESTRELLA[1]) < 78) { const q = C.near(x, z, 12, 5); if (!q || q.d > q.e.w / 2 + .25) return ['lliure', q]; } const q = C.near(x, z, 26, 7), b = this.bike(x, z); if (b) return ['bici', q]; if (!q) return ['lliure']; const e = q.e; if (q.d >= e.w / 2 + .25 && C.oct(x, z)) return ['lliure', q]; if (q.d < e.w / 2 + .25) return e.cls === 0 ? ['ronda', q] : e.cls === 7 ? ['vorera', q] : ['via', q];
    if (e.cls <= 5 && e.cls > 0 && q.d < e.w / 2 + 6.5) { for (const a of C.cells[C.cell(x, z)].a) if ([1, 2, 5, 6, 7, 10].includes(a.t) && C.pip(a.r[0], x, z)) return ['lliure', q]; return ['vorera', q]; } return ['lliure', q];
  }
  /** ¿Hay una patrulla mirando? */
  watch(P) { const { C, T } = this.G; for (const c of T.cars) if ((c.k === 'poli' || c.k === 'gu') && c.x < 1e8 && c.mode !== 'phys') { const d = Math.hypot(c.x - P.x, c.z - P.z); if (d < 78 && (d < 14 || C.see(c.x, c.z, P.x, P.z))) return true; } return !!T.hel?.see; }
  step(dt) {
    const { P, S, C, ui, heat } = this.G; this.g -= dt; for (const k in this.cd) this.cd[k] -= dt; if (!P.on || P.air) { if (!P.on) ui.via(null); return; } if ((this.tk += dt) < .1) return; const D = this.tk; this.tk = 0;
    const [s, q] = this.where(P.x, P.z), v = Math.abs(P.v), k = v * 3.6; if (s !== this.sup) { this.sup = s; this.dur = 0; } this.dur += D; this.wt = (this.wt || 0) - D; if (this.wt <= 0) { this.wt = .25; this.w = this.watch(P); }
    const pol = S.k.pol && heat.g <= 0, e = q?.e; let bad = false, lim = s === 'bici' ? 25 : s === 'vorera' ? 10 : e && s !== 'lliure' && s !== 'mar' ? limit(e) : 0, tag = s;
    if (s === 'bici') { this.bk += v * D; if (v > 3) P.nit = Math.min(1, P.nit + D * .035); if (!heat.chase) heat.t = Math.max(0, heat.t - D * .08); if (this.bk > 160) { this.bk = 0; this.G.earn(14); ui.pop(`${t('bikeP')} +${eur(14)}`, 'menta'); S.st.bici = (S.st.bici || 0) + 160; this.G.prog.count('bici', 160); } if (!S.k.bici && this.dur > 1.2 && S.k.tut) { S.k.bici = 1; this.G.hint(t('bikeH'), 6); } }
    let dir = 0; if (e && e.cls < 6 && q.d < e.w / 2 + 3) {
      C.at(e, q.s, this.o); const dot = (Math.sin(P.phi) * this.o.dx + Math.cos(P.phi) * this.o.dz) * Math.sign(P.v || 1); dir = dot > 0 ? 1 : -1; const h = Math.abs(dot) > .6 && e.sg?.[dir > 0 ? 1 : 0], rem = dir > 0 ? e.len - q.s : q.s;
      if (h && this.lh === h && this.lr > h.sb && rem <= h.sb && v > 3 && !h.dead && C.sig.state(h) === 2 && h.left < 19 && (s === 'via' || s === 'bici')) { const cam = e.cls < 3 && (e.id * 13) % 9 === 0; if (pol && (this.w || cam)) this.fault(cam && !this.w ? 'foto' : 'semafor'); else if (S.k.tut) ui.pop(t('red'), 'rojo'); this.G.story.h && (S.st.red = (S.st.red || 0) + 1); }
      this.lh = h; this.lr = rem;
      if (s === 'via' && e.one && dot < -.6 && v > 4 && e.cls < 5) { tag = 'contra'; bad = true; this.ct = (this.ct || 0) + D; if (pol && this.w && this.ct > 1.3) this.fault('contra'); } else this.ct = 0;
    }
    if (s === 'vorera' && v > 2.9) { bad = true; if (pol && this.dur > 1.1) { if (this.w) this.fault('vorera'); else if (v > 4.5 && !heat.chase) heat.t += D * .06; } }
    if (s === 'ronda') { bad = true; if (this.dur > 1) { if (!S.k.ronda) { S.k.ronda = 1; this.G.hint(t('rondaH'), 6); } if (pol) { if (this.w) this.fault('ronda'); else heat.t += D * .04; } this.rk = (this.rk || 0) + v * D; if (this.rk > 250) { this.rk = 0; this.G.earn(30); ui.pop(`${t('rondaP')} +${eur(30)}`, 'azul'); S.st.ronda = (S.st.ronda || 0) + 250; } } }
    if (pol && this.w && s === 'via' && k > lim * 1.5 + 9) { this.sp = (this.sp || 0) + D; if (this.sp > 1) this.fault('velocitat'); } else this.sp = 0;
    if (pol && v > 5) for (const r of C.sig.radars) { if (r.cd > 0) { r.cd -= D; continue; } if (Math.abs(r.x - P.x) > 16 || Math.abs(r.z - P.z) > 16) continue; if (k > r.lim + 7) { r.cd = 14; ui.flash(); this.G.snd.radar(); this.fault('radar', `${Math.round(k)} km/h`); } }
    this.mal = bad; ui.via({ k: tag, lim, over: lim > 0 && k > lim * 1.15 + 3 && s !== 'mar', bad, eye: pol && this.w });
  }
  /** Adelantar rozando o por la derecha con la patrulla delante. */
  pass(c) { const { P, S, heat } = this.G; if (!S.k.pol || heat.g > 0 || !this.w || c.v < 2.5 || this.sup === 'bici') return; const lat = -(P.x - c.x) * Math.cos(c.a) + (P.z - c.z) * Math.sin(c.a); if (Math.abs(wrap(P.phi - c.a)) < 1 && (lat > 0 || Math.abs(lat) < c.hw + .8)) this.fault('avanc'); }
  knocked() { const { S, heat } = this.G; if (!S.k.pol || heat.g > 0) return; if (this.w) this.fault('atropell'); else heat.t = heat.chase ? Math.min(5, heat.lv + .35) : heat.t + .5; }
  fault(k, extra = '') {
    const { S, ui, snd, heat, story } = this.G, [eu, h, cd] = FALTES[k]; if ((this.cd[k] || 0) > 0 || this.g > 0) return; this.cd[k] = cd; this.g = 2.2; S.st.falt = (S.st.falt || 0) + 1; const n = S.st['f_' + k] = (S.st['f_' + k] || 0) + 1;
    if (heat.chase) { heat.t = Math.min(5, heat.lv + h * .7); heat.lv = Math.max(heat.lv, heat.t); ui.pop(`★ ${t('f_' + k)}`, 'rojo'); return; }
    if (n === 1) { ui.ticket(t('warn'), t('f_' + k), t('w_' + k)); snd.whistle(); return; }        // la primera vez, solo aviso
    const v = Math.max(5, Math.round(Math.min(eu * (1 + Math.min(1, S.ses * .1)), S.eur * .07) * (story.h.pap ? PAY.papersCut : 1))); if (S.eur >= v) S.eur -= v; else S.eur = 0; S.st.mult = (S.st.mult || 0) + v; story.h.mu += v; if (n % 4 === 2) story.fine(0); heat.t = Math.min(1.05, heat.t + h); ui.ticket(t('fineT'), t('f_' + k) + (extra ? ` · ${extra}` : ''), '−' + eur(v)); snd.whistle();
  }
}
