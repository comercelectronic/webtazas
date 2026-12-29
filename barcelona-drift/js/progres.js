// Lo que da ganas de volver: nivel de rider, barrios por conquistar, panots dorados, misiones del día y el huevo que madura de un día para otro.
// Regla de la casa: faltar un día nunca quita nada. La racha sigue donde estaba y el huevo espera.
import { t, eur } from './textos.js';
import { BARRIOS, dayNo, PAY } from './datos.js';
import { barrioAt } from './retos.js';
import { PETS } from './cries.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = n => { let x = Math.imul(n ^ n >>> 15, 0x2c1b3c6d); x = Math.imul(x ^ x >>> 12, 0x297a2d39); return ((x ^ x >>> 15) >>> 0) / 4294967296; };
/** XP acumulada para estar en el nivel n. Nivel 2 en el primer derrape, el 10 en media hora, el 30 en unas tres horas, el 60 en unas quince. */
export const xpFor = n => n <= 1 ? 0 : Math.round(26 * (n - 1) ** 2.32), MAXL = 60;
export const TRAILS = { foc: [1, .30, .05], gel: [.35, .9, 1], acid: [.65, 1, .10], xiclet: [1, .25, .70], senyera: 'S', or: [1, .72, .12], arc: 'A', fantasma: [.75, .6, 1] };
export const HORNS = ['campana', 'vaixell', 'vuit', 'grall', 'sirena', 'gavina'];
/** Pinturas especiales: van detrás de las normales en el taller. */
export const RARE = { nit: { c: 0x14121f, e: 0x5a1fd0, m: .5, r: .25 }, crom: { c: 0xdfe6ee, m: 1, r: .08 }, perla: { c: 0xf2e6ff, m: .1, r: .15, i: 1 }, camaleo: { c: 0x1fa58c, m: .7, r: .18, i: 1 }, gold: { c: 0xffc02a, m: 1, r: .16 },
  // las de la semana: se ganan con el tema semanal, no por nivel
  neo: { c: 0x37e61c, e: 0x1c8f0a, m: .3, r: .3 }, motxilla: { c: 0x6a2bff, e: 0x260a70, m: .4, r: .25 }, coure: { c: 0xc8693a, m: 1, r: .22 }, tempesta: { c: 0x2b3a55, m: .9, r: .15, i: 1 }, sucre: { c: 0xff7ac8, m: .1, r: .12, i: 1 }, pedra: { c: 0xa3a7ac, m: 0, r: .95 },
  // las de cada fiesta: llevan dibujo y se ganan encontrando sus diez objetos (temporada.js pone la textura en t)
  f_reis: { c: 0x4a1a8a, m: .2, r: .3 }, f_carnaval: { c: 0xff5fa8, m: .1, r: .3 }, f_mona: { c: 0x5a3118, m: .1, r: .3 }, f_santjordi: { c: 0xd01a36, m: .1, r: .3 }, f_musica: { c: 0x8a5bff, m: .3, r: .25 }, f_santjoan: { c: 0xff7a1a, m: .2, r: .3 }, f_estiu: { c: 0x3fd8ff, m: .1, r: .25 }, f_merce: { c: 0xffd23a, m: .3, r: .25 }, f_castanyada: { c: 0xff8a2a, m: .1, r: .4 }, f_tio: { c: 0xb02632, m: .1, r: .5 } };
// qué se desbloquea en cada nivel; los múltiplos de 5 dan rango y un 2 % más de dinero; el resto, dinero
const G = { 2: ['tr', 'foc'], 3: ['h', 'gat'], 6: ['b', 'campana'], 7: ['h', 'barretina'], 8: ['tr', 'gel'], 9: ['p', 'nit'], 11: ['h', 'cotorra'], 12: ['b', 'vaixell'], 13: ['tr', 'acid'], 16: ['h', 'senglar'], 17: ['p', 'crom'], 18: ['b', 'vuit'], 19: ['tr', 'xiclet'], 21: ['h', 'tauro'], 23: ['b', 'grall'], 24: ['tr', 'senyera'], 26: ['h', 'ratpenat'], 27: ['p', 'perla'], 29: ['b', 'sirena'], 31: ['h', 'panot'], 32: ['tr', 'or'], 34: ['p', 'camaleo'], 36: ['b', 'gavina'], 39: ['h', 'drac'], 42: ['tr', 'arc'], 46: ['p', 'gold'], 51: ['tr', 'fantasma'], 58: ['h', 'corona'] };
export const gift = n => G[n] || (n % 5 === 0 ? ['r', Math.min(11, n / 5 - 1)] : ['e', n * PAY.level]);
export const giftTxt = g => g[0] === 'e' ? '+' + eur(g[1]) : g[0] === 'r' ? `${t('rk' + (g[1] + 1))} · ${t('perk')}` : `${t('u_' + g[0])}: ${t(`${g[0]}_${g[1]}`)}`;
export const rank = lv => t('rk' + Math.min(12, Math.floor(lv / 5)));
export const has = (lv, k, id) => { for (const n in G) if (G[n][0] === k && G[n][1] === id) return lv >= +n; return false; };
export const levelOf = (k, id) => { for (const n in G) if (G[n][0] === k && G[n][1] === id) return +n; };
export const owned = (lv, k) => Object.entries(G).filter(([, g]) => g[0] === k).map(([n, g]) => ({ id: g[1], n: +n, ok: lv >= +n }));
export const PDEF = { xp: 0, lv: 1, days: 0, bz: {}, mi: null, egg: null, pets: [], pet: '', hat: '', tr: '', horn: '', bat: 0, seen: 0 };
// barrios de tierra firme: los de mar no se conquistan
const SEA = new Set(['Mediterrani', 'Port']); export const LAND = [...new Set(BARRIOS.map(b => b.n))].filter(n => !SEA.has(n));
export const CROWN = { drift: 350, jobs: 2, panots: 3 };
// misiones del día: una fácil, una de recorrer la ciudad y una difícil
const EASY = [['wsec', l => 15 + l], ['metres', l => 400 + l * 14], ['trick', l => 6 + (l / 5 | 0)], ['smash', l => 20 + l], ['close', l => 6 + (l / 4 | 0)]], MID = [['job', l => 2 + (l > 12)], ['panot', () => 2], ['bici', () => 640], ['zona', l => 80 + l * 4]], HARD = [['combo', l => 200 + l * 25, 1], ['crown', () => 1], ['mult', l => l < 12 ? 2 : 2.8, 1], ['wbest', l => 8 + Math.min(20, l / 2 | 0), 1]];
const NEED = [1, 2, 3, 3, 4, 4, 5];

export class Progres {
  constructor(G) { this.G = G; const S = G.S; this.p = S.p = { ...PDEF, ...(S.p || {}) }; if (!this.p.lv) this.p.lv = 1; this.L = []; this.map(); this.acc = 0; this.q = []; }
  // ---------- XP ----------
  xp(v) { const p = this.p; p.xp += v * (p.pet === 'drac' ? 1.05 : 1); while (p.xp >= xpFor(p.lv + 1)) this.up(); }
  up() {
    const p = this.p, G = this.G, n = ++p.lv, g = gift(n), e = Math.min(n, 30) * PAY.level * (n % 5 ? 1 : 3); G.S.eur += e; if (g[0] === 'e') { } else if (g[0] === 'h') { if (!p.pk?.h) p.hat = g[1]; } else if (g[0] === 'tr') { if (!p.pk?.tr) p.tr = g[1]; } else if (g[0] === 'b' && !p.pk?.b) p.horn = g[1];   // si lo elegiste tú, no se cambia solo
    if (g[0] === 'h' || g[0] === 'tr') G.wear(); p.seen = 0;
    this.q.push([t('lvUp', n), `+${eur(e)}${g[0] === 'e' ? '' : ' · ' + giftTxt(g)}`]); G.snd.win(); G.happy(n % 5 ? .4 : 1); G.keep();
  }
  get frac() { const p = this.p, a = xpFor(p.lv), b = xpFor(p.lv + 1); return (p.xp - a) / (b - a); }
  /** Multiplicador de lo que pagan derrapes y trucos: rango, barrios completos, cría y batería cargada. */
  mult(kind) { const p = this.p, night = this.G.night() > .5; return 1 + Math.min(12, p.lv / 5 | 0) * .02 + this.full * .01 + (p.pet === 'gat' && kind === 'd' ? .05 : p.pet === 'cotorra' && kind === 't' ? .10 : p.pet === 'tauro' && this.G.P.water ? .15 : p.pet === 'ratpenat' && night ? .10 : p.pet === 'senglar' && kind === 's' ? .5 : 0) + (p.bat > 0 ? .5 : 0); }
  // ---------- barrios y panots ----------
  map() {
    const { C } = this.G, B = this.B = {}; for (const n of LAND) B[n] = { n, x: 0, z: 0, k: 0, c: [], P: [] }; for (const b of BARRIOS) { const q = B[b.n]; if (q) { q.x += b.p[0]; q.z += b.p[1]; q.k++; } } for (const n in B) { B[n].x /= B[n].k; B[n].z /= B[n].k; }
    for (const e of C.edges) { if (e.cls < 4 || e.cls > 7 || e.len < 30 || e.br || rnd(e.id * 91 + 5) > .4) continue; const o = C.at(e, e.len * .5, {}); if (Math.abs(o.x) > 6100 || Math.abs(o.z) > 6100 || C.water(o.x, o.z)) continue; const q = B[barrioAt(o.x, o.z)]; if (!q) continue; const d = Math.hypot(o.x - q.x, o.z - q.z); if (d < 900) q.c.push([rnd(e.id * 7 + 3) + d / 1800, o.x, o.z]); }
    for (const n in B) { const q = B[n]; q.c.sort((a, b) => a[0] - b[0]); for (const [, x, z] of q.c) { if (q.P.length >= CROWN.panots) break; if (q.P.every(p => Math.hypot(p.x - x, p.z - z) > 130)) q.P.push({ x, z, n, i: q.P.length }); } q.c = null; if (q.P.length < CROWN.panots) delete B[n]; }
    this.names = Object.keys(B); this.count0();
  }
  bz(n) { return this.p.bz[n] ||= [0, 0, 0, 0]; }                     // [€ derrapando, encargos, máscara de panots, coronas dadas (bits)]
  crowns(n) { const b = this.p.bz[n]; return b ? (b[3] & 1) + (b[3] >> 1 & 1) + (b[3] >> 2 & 1) : 0; }
  count0() { this.tot = 0; this.full = 0; for (const n of this.names) { const c = this.crowns(n); this.tot += c; if (c === 3) this.full++; } }
  check(n) {
    const b = this.bz(n), G = this.G, ok = [b[0] >= CROWN.drift, b[1] >= CROWN.jobs, b[2] === 7]; for (let i = 0; i < 3; i++) if (ok[i] && !(b[3] & 1 << i)) { b[3] |= 1 << i; const c = this.crowns(n); G.S.k.bz = 1; this.count0(); if (c === 3) { G.earn(3000); this.xp(400); this.q.push([t('bzFull', n), `+${eur(3000)} · +1 %`]); G.happy(1); } else { G.earn(500); this.xp(120); this.q.push([t('bzC', c), `${n} · ${t('bz' + i)}`]); } G.snd.coin(9); this.count('crown', 1); G.keep(); }
  }
  drift(v) { this.acc += v; }                              // se vuelca al barrio dos veces por segundo
  job([x, z]) { const n = barrioAt(x, z); if (!this.B[n]) return; this.bz(n)[1]++; this.check(n); }
  // ---------- misiones del día ----------
  day0() {
    const p = this.p, d = dayNo(); if (p.mi?.d === d) return false; const l = p.lv, pick = (L, s) => L[(d * 5 + s) % L.length], M = [pick(EASY, 1), pick(MID, 2), pick(HARD, 0)]; let z = null; if (M[1][0] === 'zona') z = this.names[(d * 11 + 4) % this.names.length];
    p.mi = { d, L: M.map(([k, f, best], i) => ({ k, v: f(l), p: 0, best: best || 0, z: i === 1 ? z : null, pay: Math.round([400, 700, 1200][i] * (1 + l * .03) / 10) * 10, xp: [120, 200, 320][i] + l * 6 })) }; return true;
  }
  mtxt(m) { return t('mi_' + m.k, m.k === 'combo' ? eur(m.v) : m.k === 'mult' ? '×' + m.v : m.v, m.z); }
  get active() { return this.p.mi?.L.find(m => m.p < m.v); }
  get done() { return this.p.mi ? this.p.mi.L.filter(m => m.p >= m.v).length : 0; }
  count(k, v) {
    const mi = this.p.mi; if (!mi || !this.G.S.k.mis) return; for (const m of mi.L) { if (m.p >= m.v) continue; if (m.k === 'zona' ? k !== 'metres' || this.now !== m.z : m.k !== k) continue; m.p = m.best ? Math.max(m.p, v) : m.p + v; if (m.p < m.v) continue; m.p = m.v; const G = this.G, n = this.done; G.earn(m.pay); this.xp(m.xp); this.q.push([t('miOk', n), '+' + eur(m.pay)]); G.snd.coin(10); if (n === 3) { const e = this.p.egg; if (e) { e.w++; this.q.push([t('miAll'), t('eggWarm')]); } else this.q.push([t('miAll'), '']); G.happy(1); } G.keep(); }
  }
  // ---------- huevo ----------
  give() { const p = this.p, i = p.pets.length; if (p.egg || i >= PETS.length * 2) return false; p.egg = { i: i % PETS.length, rar: i >= PETS.length ? 1 : 0, w: 0, need: NEED[Math.min(i, NEED.length - 1)], d: dayNo() }; this.G.wear(); return true; }
  get ripe() { const e = this.p.egg; return !!e && e.w >= e.need && dayNo() > e.d; }      // cada huevo pasa al menos una noche
  eggLeft() { const e = this.p.egg; return e ? Math.max(1, e.need - e.w) : 0; }
  hatch() { const p = this.p, e = p.egg, id = PETS[e.i]; p.pets.push(id + (e.rar ? '*' : '')); p.pet = id; p.rar = e.rar; p.egg = null; this.xp(250); this.G.keep(); return { id, rar: e.rar }; }
  equip(k, id) { const p = this.p; if (k === 'pet') { p.pet = id.replace('*', ''); p.rar = id.endsWith('*') ? 1 : 0; } else { p[{ h: 'hat', tr: 'tr', b: 'horn' }[k]] = id; (p.pk ||= {})[k] = 1; } this.G.wear(); this.G.keep(); }
  /** Al entrar cada día nuevo. Devuelve si no es el primero. */
  newDay() { const p = this.p; p.days++; this.day0(); if (p.days > 1) { p.bat = 300; if (p.egg) p.egg.w++; } return p.days > 1; }
  // ---------- cada fotograma ----------
  step(dt, tm) {
    const G = this.G, { P, S, C } = G, p = this.p; if (P.on && p.bat > 0) p.bat = Math.max(0, p.bat - dt);
    this.tk = (this.tk || 0) - dt; if (this.tk <= 0) { this.tk = .5; this.now = barrioAt(P.x, P.z); const q = this.B[this.now]; if (this.acc > 0) { if (q) { this.bz(this.now)[0] += this.acc; this.check(this.now); } this.acc = 0; } this.L = []; for (const n of this.names) { const b = this.B[n]; if (Math.abs(b.x - P.x) > 1200 || Math.abs(b.z - P.z) > 1200) continue; const m = p.bz[n]?.[2] || 0; for (const k of b.P) if (!(m & 1 << k.i) && Math.hypot(k.x - P.x, k.z - P.z) < 190) this.L.push(k); } }
    if (!C.mt.sub) for (const k of this.L) { const d = Math.hypot(k.x - P.x, k.z - P.z); if (d < 55 && !S.k.pan && S.k.d1) { S.k.pan = 1; G.hint(t('panH'), 5); } if (d < 2.4) { const b = this.bz(k.n); b[2] |= 1 << k.i; this.L = this.L.filter(q => q !== k); const c = (b[2] & 1) + (b[2] >> 1 & 1) + (b[2] >> 2 & 1); const pv = 150 * G.week.mult('panot'); G.earn(pv); this.xp(60); G.week.add('panot', 1); G.ui.pop(`${t('panot')} ${c}/3 +${eur(pv)}`); G.snd.coin(7); G.burst(k.x, k.z); S.st.panot = (S.st.panot || 0) + 1; this.count('panot', 1); this.check(k.n); break; } }
    this.pan?.draw(this.L, tm, (x, z) => C.h(x, z));
    // avisos en cola: nunca dos a la vez ni encima de otro
    this.w = (this.w || 0) - dt; if (this.w <= 0 && this.q.length && !G.busy()) { const [a, b] = this.q.shift(); this.w = 2.7; G.ui.toast(a, b); }
    if (S.k.job && !p.egg && !p.pets.length && !G.jobs.cur && this.give()) { this.q.push([t('eggNew'), t('eggTom')]); }
    if (!S.k.mis && S.k.goals && ((S.goal | 0) >= 2 || S.ses > 1)) { S.k.mis = 1; this.day0(); this.q.push([t('miT'), t('miH')]); }
  }
  /** Coronas del barrio para el marcador. */
  hud() { const b = this.p.bz[this.now]; return this.B[this.now] ? [b?.[3] || 0, b ? clamp(b[0] / CROWN.drift, 0, 1) : 0] : null; }
  marks() { return this.L.map(k => ({ x: k.x, z: k.z, c: '#ffc21a', r: 4.5 })); }
  /** Para el mapa grande: cada barrio con sus coronas; los panots que faltan se enseñan cuando solo queda eso. */
  big() { return this.names.map(n => { const b = this.B[n], c = this.crowns(n), m = this.p.bz[n]; return { n, x: b.x, z: b.z, c, P: m && (m[3] & 3) === 3 ? b.P.filter(k => !(m[2] & 1 << k.i)) : [] }; }); }
}
