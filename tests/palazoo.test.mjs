import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as S from '../juegos/palazoo/src/sim.mjs';
import { Bot } from '../juegos/palazoo/src/bots.mjs';
import { TXT } from '../juegos/palazoo/src/textos.js';
import * as N from '../juegos/palazoo/src/niveles.mjs';
import * as R from '../juegos/palazoo/src/retos.mjs';
import * as G from '../juegos/palazoo/src/liga.mjs';
import { update } from '../juegos/palazoo/src/guardado.mjs';

const seeded = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
const H = 1 / 120, FOUR = ['zorro', 'toro', 'gorila', 'rana'];
const run = (m, t, inp = []) => { const ev = []; for (let i = 0; i < t / H; i++) { m.step(H, inp); ev.push(...m.events.splice(0)); } return ev; };
/** Partido ya en juego, con la bola quieta donde se pida. */
const live = (cast = FOUR, last = 1) => { const m = new S.Match({ cast, rng: seeded(3) }); Object.assign(m, { phase: 'play', last, lastId: last ? cast.length / 2 : 0, bounces: 0, rally: 3, serve: false, hitAt: 0 }); Object.assign(m.ball, { held: 0, team: last }); return m; };

test('la bola se frena en la red y rebota en el cristal', () => {
  const q = { p: [0, .5, 1], v: [0, 0, -10], n: 0 }; let hit = ''; for (let i = 0; i < 60 && !hit; i++) hit = S.ballStep(q, H); assert.equal(hit, 'net'); assert.ok(q.p[2] > 0);
  const w = { p: [0, 2, -12], v: [0, 0, -12], n: 0 }; hit = ''; for (let i = 0; i < 60 && !hit; i++) hit = S.ballStep(w, H); assert.equal(hit, 'wall'); assert.ok(w.v[2] > 0);
  const o = { p: [0, 5, -12], v: [0, 3, -14], n: 0 }; hit = ''; for (let i = 0; i < 60 && !hit; i++) hit = S.ballStep(o, H); assert.equal(hit, 'out');
});
test('solve lleva la bola al punto pedido por encima de la red', () => {
  const p = [2, 1, 9], { v, T } = S.solve(p, -3, -8, .8, .2), q = { p: p.slice(), v, n: 0 }; let t = 0, e = ''; while (e !== 'floor' && t < 4) { e = S.ballStep(q, H); t += H; assert.notEqual(e, 'net'); } assert.ok(Math.hypot(q.p[0] + 3, q.p[2] + 8) < .5); assert.ok(T >= .8);
});
test('reglas: dos botes, cristal directo y bola que vuelve', () => {
  let m = live(FOUR, 0); m.ball.p = [0, .2, -6]; m.touch('floor'); assert.equal(m.phase, 'play'); m.touch('floor'); assert.deepEqual(m.pts, [1, 0]);
  m = live(FOUR, 0); m.ball.p = [0, 1, -12.8]; m.touch('wall'); assert.deepEqual(m.pts, [0, 1]);
  m = live(FOUR, 0); m.ball.p = [0, .2, 4]; m.touch('floor'); assert.deepEqual(m.pts, [0, 1]);
  m = live(FOUR, 0); m.ball.p = [0, .2, -6]; m.touch('floor'); m.ball.p = [0, .2, 3]; m.touch('floor'); assert.deepEqual(m.pts, [1, 0]);
});
test('marcador 15, 30, 40, punto de oro y fin a dos juegos', () => {
  const m = live(); m.pts = [3, 3]; assert.ok(m.golden); assert.equal(m.label(0), '40'); m.point(0, 'double'); assert.deepEqual(m.games, [1, 0]); m.phase = 'play'; m.pts = [3, 0]; m.point(0, 'double'); assert.ok(m.over); const ev = run(m, 5); assert.ok(ev.some((e) => e.type === 'end'));
});
test('cada poder hace algo y solo con la barra llena', () => {
  for (const { id } of S.CAST) {
    const m = live([id, 'toro', 'gorila', 'rana']), b = m.men[0]; b.energy = 99; assert.equal(m.power(b), false); b.energy = 100; assert.equal(m.power(b), true); assert.equal(b.energy, 0);
    assert.ok(b.sup || b.fast > 0 || m.fx.length > 0, id); if (m.fx.length) assert.ok(m.fx.every((f) => f.team === (f.type === 'shell' ? 0 : 1)));
  }
});
test('el poder pedido entre puntos no se pierde: sale al empezar a jugar', () => {
  for (const phase of ['serve', 'point']) { const m = live(), b = m.men[0]; Object.assign(m, { phase, phaseT: 0 }); b.energy = 100; m.move(b, { power: true }, H); assert.equal(b.energy, 100); assert.ok(b.pide); m.move(b, {}, H); assert.equal(b.energy, 100); m.phase = 'play'; m.move(b, {}, H); assert.equal(b.energy, 0, phase); assert.ok(!b.pide); b.energy = 100; b.fast = 0; m.move(b, {}, H); assert.equal(b.energy, 100); }
  const m = live(), b = m.men[0]; m.phase = 'serve'; b.energy = 60; m.move(b, { power: true }, H); assert.ok(!b.pide);
});
test('un nivel de monedas, dianas o aguante pide menos cada vez que se pierde', () => {
  for (let i = 0; i < N.TOTAL; i++) { const lv = N.levelAt(i); assert.equal(N.alivia(lv, 0), lv); let to = lv.to; for (let n = 1; n < 7; n++) { const q = N.alivia(lv, n); if (/points|boss/.test(lv.t)) assert.equal(q, lv); else { assert.ok(q.to <= to && q.to >= 2, `${i} ${n}`); to = q.to; } } if (!/points|boss/.test(lv.t)) assert.ok(to <= Math.max(2, lv.to / 2), `${i}`); }
});
test('la pala mejora solo a quien juega', () => {
  const a = new S.Match({ cast: FOUR }), b = new S.Match({ cast: FOUR, mod: 'power' }); assert.equal(b.men[0].power, a.men[0].power + 1); assert.equal(b.men[1].power, a.men[1].power);
});
test('los rivales terminan los partidos, sin valores raros, y el mejor gana más', () => {
  let good = 0; const N = 12, ids = S.CAST.map((c) => c.id), rng = seeded(21);
  for (let i = 0; i < N; i++) {
    const per = i % 3 ? 2 : 1, cast = Array.from({ length: per * 2 }, (_, k) => ids[(i * 3 + k) % 8]), m = new S.Match({ cast, rng }), bots = m.men.map((b) => new Bot(b.id, b.team ? .15 : .9, rng)); let t = 0;
    while (m.phase !== 'end' && t < 1200) { m.step(H, bots.map((b) => b.think(m, H))); m.events.length = 0; t += H; for (const b of m.men) assert.ok(Math.abs(b.x) <= S.W + S.OUTW && Math.abs(b.z) <= S.L && b.z * S.side(b.team) > 0); }
    assert.equal(m.phase, 'end'); assert.ok(m.ball.p.every(Number.isFinite)); good += m.games[0] > m.games[1];
  }
  assert.ok(good >= N * .7, `gana ${good} de ${N}`);
});
test('los tres idiomas tienen los mismos textos', () => {
  const shape = (o) => (Array.isArray(o) ? o.map(shape) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, shape(o[k])])) : typeof o); assert.deepEqual(shape(TXT.en), shape(TXT.es)); assert.deepEqual(shape(TXT.ca), shape(TXT.es));
});
test('la página carga lo que hay en la carpeta', () => {
  const dir = new URL('../juegos/palazoo/', import.meta.url), html = readFileSync(new URL('index.html', dir), 'utf8'); assert.match(html, /<script src="game\.js">/); for (const f of ['game.js', 'caras.webp', 'animales.json', 'animales2.json', 'materiales-m.webp', 'publico-m.webp', 'three.LICENSE.txt']) assert.ok(readFileSync(new URL(f, dir)).length > 500, f);
  const de = (f) => Object.keys(JSON.parse(readFileSync(new URL(f, dir), 'utf8')).head), uno = de('animales.json'); assert.deepEqual([...uno, ...de('animales2.json')].sort(), S.CAST.map((c) => c.id).sort());
  assert.deepEqual(uno.sort(), [...Q.INI].sort(), 'la primera descarga trae justo los tres que se pueden elegir'); const peso = ['index.html', 'letras.css', 'animales.json', 'materiales-m.webp', 'publico-m.webp', 'cielo-azotea.webp'].reduce((a, f) => a + readFileSync(new URL(f, dir)).length, 0); assert.ok(peso < 2e6, `antes de jugar: ${peso}`);
});
test('la estrella llena media barra a quien pasa la bola por ella y caduca si nadie la toca', () => {
  let m = live(FOUR, 0); m.men[0].energy = 20; m.star = { x: 0, y: 2, z: 0, t: 9 }; m.ball.p = [0, 2, .1]; m.ball.v = [0, 0, -6]; let ev = run(m, H);
  assert.equal(m.star, null); assert.ok(m.men[0].energy >= 70 && m.men[0].energy < 72); assert.equal(ev.filter((e) => e.type === 'star').length, 1);
  m = live(FOUR, 0); m.star = { x: 4, y: 2, z: 0, t: H / 2 }; m.ball.p = [-4, 3, 6]; m.ball.v = [0, 0, 0]; ev = run(m, H); assert.equal(m.star, null); assert.ok(!ev.some((e) => e.type === 'star'));
});

const POOL = S.CAST.map((c) => c.id);
/** Juega un partido entero con bots en los dos lados. */
const whole = (o, sk, seed, max = 400) => {
  const r = seeded(seed), m = new S.Match({ ...o, rng: r }), bots = m.men.map((b) => new Bot(b.id, b.team ? sk : .7, r)), ev = []; let t = 0;
  while (m.phase !== 'end' && t < max) { m.step(H, bots.map((b) => b.think(m, H))); ev.push(...m.events.splice(0)); t += H; for (const b of m.men) assert.ok(Number.isFinite(b.x + b.z + b.energy + b.sz), 'posición'); assert.ok(m.ball.p.every(Number.isFinite), 'bola'); }
  return { m, ev, t };
};
test('aventura: 54 niveles con rivales, regla y textos propios', () => {
  assert.equal(N.TOTAL, 54); assert.equal(POOL.length, 12); assert.equal(new Set(N.WORLDS.map((w) => w.prize)).size, 9);
  for (let i = 0; i < N.TOTAL; i++) { const lv = N.levelAt(i); assert.equal(lv.t === 'boss', i % N.PER === N.PER - 1, `jefe en ${i}`); for (const l of Object.values(TXT)) { assert.ok(l.goal[lv.t] && l.type[lv.t] && l.place[lv.place]); if (lv.mut) assert.equal(l.mut[lv.mut].length, 2); }
    for (const who of POOL) { const mate = POOL[(POOL.indexOf(who) + 1) % POOL.length], o = N.setup(lv, who, mate, POOL); if (lv.t !== 'boss') assert.equal(new Set(o.cast).size, o.cast.length, `repetidos en ${i} con ${who}`); assert.ok(o.cast.every((k) => POOL.includes(k))); } }
});
for (const w of N.WORLDS.keys()) test(`mundo ${w + 1}: todos los niveles terminan y sin valores raros`, () => {
  for (let i = w * N.PER; i < (w + 1) * N.PER; i++) { const lv = N.levelAt(i), { m, t } = whole(N.setup(lv, 'zorro', 'toro', POOL), lv.sk, 31 + i); assert.equal(m.phase, 'end', `nivel ${i + 1} no acaba en ${Math.round(t)} s`); assert.ok(m.win === 0 || m.win === 1); assert.ok(m.stars >= 0 && m.stars <= 3); }
});
test('modo locura: cambia de regla cada dos puntos y sin repetir la anterior', () => {
  const { m, ev } = whole(N.crazy(FOUR), .6, 5), k = ev.filter((e) => e.type === 'mut').map((e) => e.k); assert.equal(m.phase, 'end'); assert.ok(Math.max(...m.pts) >= 7); assert.ok(k.length >= 3, k.join()); k.forEach((v, i) => { assert.ok(S.MUTS.includes(v)); if (i) assert.notEqual(v, k[i - 1]); });
});
test('cada caja sorpresa se recoge y hace su efecto', () => {
  for (const k of S.ITEMS) { const m = live(FOUR, 0); m.star = { k, x: 0, y: 1.6, z: 0, t: 3 }; m.ball.p = [0, 1.6, .05]; m.ball.v = [0, 1, -9]; const ev = run(m, k === 'coco' ? .15 : .05), got = ev.some((e) => e.type === (k === 'star' ? 'star' : 'item')); assert.ok(got, k); assert.ok(!m.star || m.star.k !== k);
    if (k === 'bomb') assert.ok(m.fuse > 0); if (k === 'x2') assert.equal(m.x2, 2); if (k === 'ban' || k === 'coco') assert.ok(m.haz.length > 0); if (k === 'big') assert.ok(m.men[0].sz > 1); if (k === 'small') assert.ok(m.men[2].sz < 1); }
});
test('la bomba da el punto al equipo contrario de donde explota', () => {
  const m = live(FOUR, 0); m.setMut('bomb', true); m.fuse = .02; m.ball.p = [0, 2, -5]; m.ball.v = [0, 2, 0]; const ev = run(m, .1); assert.ok(ev.some((e) => e.type === 'boom')); assert.deepEqual(m.pts, [1, 0]);
});
const court = (gim) => { const m = new S.Match({ cast: FOUR, rng: seeded(9), rule: { type: 'points', to: 7 }, items: [], gim }); Object.assign(m, { phase: 'play', last: 0, lastId: 0, bounces: 0, rally: 3, serve: false, hitAt: 0 }); return m; };
const still = (m, t) => { const ev = []; for (let i = 0; i < t / H; i++) { m.ball.p = [0, 4, 0]; m.ball.v = [0, 0, 0]; m.hitAt = m.t; m.step(H, []); ev.push(...m.events.splice(0)); } return ev; };
test('cada pista tiene lo suyo, avisa antes y no toca el partido clásico', () => {
  for (const [place, gim] of Object.entries(S.GIMS)) { assert.equal(N.crazy(FOUR, place).gim, gim); for (const l of Object.values(TXT)) assert.equal(l.gim[gim].length, 2); const { m } = whole(N.crazy(FOUR, place), .5, 12); assert.equal(m.phase, 'end', place); }
  assert.equal(new S.Match({ cast: FOUR }).gim, ''); assert.equal(N.setup(N.levelAt(0), 'zorro', 'toro', POOL).gim, '', 'el primer nivel va limpio'); assert.equal(N.setup(N.levelAt(5), 'zorro', 'toro', POOL).gim, '', 'los jefes ya tiran cosas');
});
test('la ola arrastra, la bola de nieve tira y la seta hace saltar', () => {
  let m = court('ola'), x = m.men.map((b) => b.x), ev = still(m, 8); assert.ok(ev.some((e) => e.type === 'wave')); assert.ok(ev.filter((e) => e.type === 'splash').length >= 4); assert.ok(m.men.every((b, i) => Math.abs(b.x - x[i]) > .5)); assert.ok(m.men.every((b) => Math.abs(b.x) <= S.W));
  m = court('bola'); m.haz.push({ k: 'bola', team: 0, x: -7, z: m.men[0].z, v: 6.6, w: .5, t: 9 }); m.gt = 99; ev = still(m, .3); assert.ok(m.men[0].stun === 0, 'antes avisa'); ev = still(m, 2.5); assert.ok(ev.some((e) => e.type === 'crash' && e.id === 0));
  m = court('seta'); m.gz[0].x = m.men[0].x; m.gz[0].z = m.men[0].z; ev = still(m, .1); assert.ok(ev.some((e) => e.type === 'boing' && e.id === 0)); assert.ok(m.men[0].y > .2);
});
test('el tope manda la bola dentro del campo y la seta la levanta', () => {
  for (let k = 0; k < 20; k++) { const m = court('pin'); m.rng = seeded(k + 1); m.gz[1].x0 = 50; m.gz[0].f = 0; m.gz[0].x0 = 0; m.t = 0; m.ball = { p: [0, 1.8, .7], v: [0, 1, -10], n: 0, held: 0, big: 0, pow: '', team: 0, spin: null }; m.men.forEach((b) => { b.z = Math.sign(b.z) * 12; }); const ev = run(m, 1.6); assert.ok(ev.some((e) => e.type === 'ping'), 'toca'); const b = ev.find((e) => e.type === 'bounce'); assert.ok(b && b.side === 1 && Math.abs(b.p[0]) < S.W && b.p[2] < 0, 'bota en el otro campo'); }
  const m = court('seta'); m.gz[2].x = 2; m.gz[2].z = -6; m.ball = { p: [2, .5, -6], v: [0, -5, -2], n: 0, held: 0, big: 0, pow: '', team: 0, spin: null }; run(m, .15); assert.ok(m.ball.v[1] > 5);
});
test('retos del día: tres distintos por fecha, premio una sola vez y racha', () => {
  const D = new Date(2026, 11, 25, 9); for (let i = 0; i < 60; i++) { const l = R.pickDay(R.dayOf(D, i)); assert.equal(new Set(l).size, 3); for (const t of Object.values(TXT)) for (const id of l) assert.ok(t.reto[id](R.RETOS[id])); }
  assert.equal(R.dayOf(D), '2026-12-25'); assert.equal(R.dayOf(D, -25), '2026-11-30'); let day = R.today(null, D); const all = Object.fromEntries(Object.entries(R.RETOS)); let r = R.advance(day, all); assert.equal(r.coins, 3 * R.PAY + R.BONUS); assert.ok(r.all); assert.equal(day.run, 1); r = R.advance(day, all); assert.equal(r.coins, 0); assert.ok(!r.all);
  day = R.today(day, new Date(2026, 11, 26, 9)); assert.deepEqual(day.n, [0, 0, 0]); assert.equal(day.run, 1); R.advance(day, all); assert.equal(day.run, 2); assert.equal(R.today(day, new Date(2026, 11, 28, 9)).run, 0); assert.equal(R.today({ d: 'x', n: 3 }, D).run, 0);
});
test('el portal saca la bola por el otro aro, hacia el mismo campo y sin perderla', () => {
  for (let k = 0; k < 24; k++) { const m = court('portal'), i = k % 2, g = m.gz[i], o = m.gz[1 - i], d = k % 4 < 2 ? 1 : -1; m.rng = seeded(k + 1); assert.equal(m.gz.length, 2); m.last = d > 0 ? 1 : 0; m.lastId = d > 0 ? 2 : 0; m.step(H, []); m.ball = { p: [g.x, g.y, -d * .1], v: [0, 0, d * 9], n: 0, held: 0, big: 0, pow: '', team: m.last, spin: null }; const e0 = m.men[m.lastId].energy, ev = run(m, .02), w = ev.filter((e) => e.type === 'warp'); assert.equal(w.length, 1, `aro ${k}`); assert.ok(Math.abs(w[0].p2[0] - o.x) < .2); assert.ok(m.ball.v[2] * d > 0, 'sigue hacia el mismo campo'); assert.ok(m.men[m.lastId].energy > e0 || e0 >= 100); const land = run(m, 2).find((e) => e.type === 'bounce' || e.type === 'hit' || e.type === 'point'); assert.ok(land && land.type !== 'point', 'cae dentro'); }
});
test('liga: sube al ganar, baja al perder, no pierde la división y se puede llegar arriba', () => {
  let c = 0, run2 = 0, ups = []; for (let i = 0; i < 200 && G.divOf(c) < 6; i++) { const win = i % 3 !== 2; run2 = win ? run2 + 1 : 0; const r = G.result(c, win, { mine: 5, theirs: 3, run: run2 }), d = G.divOf(c); assert.ok(G.divOf(r.cup) >= d); assert.ok(win ? r.d >= 24 && r.d <= 42 : r.d <= 0); assert.equal(r.cup, c + r.d); if (r.up) ups.push(r.up); c = r.cup; } assert.deepEqual(ups, [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(G.result(0, false), { cup: 0, d: 0, up: 0 }); let last = 0; for (let k = 0; k <= 3000; k += 50) { const s = G.skillOf(k); assert.ok(s >= last && s < 1); last = s; } for (const l of Object.values(TXT)) for (const d of G.DIVS) { assert.ok(l.div[d.id]); if (d.trail) assert.ok(l.trails[d.trail]); }
  for (const w of N.WORLDS) { void w; const o = N.league(FOUR); assert.ok(!o.gim && !o.mut && !o.items.length, 'pista limpia'); assert.equal(whole(o, .5, 77).m.phase, 'end'); }
});
test('niveles de personaje: crecen con el uso y mejoran el poder', () => {
  assert.equal(G.levelOf(0), 1); assert.equal(G.levelOf(150), 3); assert.equal(G.levelOf(1e6), 10); assert.ok(G.earn(true, { hits: 20, winners: 3 }) > G.earn(false, { hits: 20, winners: 1 })); assert.ok(G.earn(true, { hits: 999 }) <= 95); assert.deepEqual([1, 3, 5, 7, 10].map(G.nextPerk), [3, 5, 7, 10, 0]);
  for (const { id } of S.CAST) { const mk = (f) => { const m = new S.Match({ cast: [id, ...FOUR.filter((k) => k !== id).slice(0, 3)], rng: seeded(3), evo: [{ f }] }); Object.assign(m, { phase: 'play', last: 1, lastId: 2, bounces: 0, rally: 3, hitAt: 0 }); m.men[0].energy = 100; m.power(m.men[0]); return m; }, a = mk(0), b = mk(1), c = mk(2), size = (m) => (m.men[0].fast || 0) + m.fx.reduce((v, f) => v + (f.t || 0) + (typeof f.r === 'number' ? f.r : 0), 0); assert.equal(b.men[0].pro, 1, id); assert.equal(c.men[0].pro, 2, id); assert.equal(b.men[1].pro | 0, 0, id); if (/zorro|elefante|pulpo|lobo/.test(id)) assert.ok(size(b) > size(a) && size(c) >= size(b), id); }
  const g = (q) => { const m = new S.Match({ cast: FOUR, evo: [{ f: 0, q }] }); m.men[0].energy = 0; m.give(m.men[0], 20); return m.men[0].energy; }; assert.ok(g(1) > g(0)); assert.equal(g(undefined), g(0));
});
test('evoluciones: tres formas con nombre propio, mejoran a cada nivel y nada se guarda mal', () => {
  assert.deepEqual([1, 2, 3, 6, 7, 10].map(V.forma), [0, 0, 1, 1, 2, 2]); assert.deepEqual([1, 3, 7].map(V.proxima), [3, 7, 0]); const suma = (l) => l.reduce((a, b) => a + b, 0);
  for (const { id } of S.CAST) { let was = -1; for (let l = 1; l <= 10; l++) { const n = suma(V.mejoras(id, l)); assert.ok(n > was, `${id} ${l}`); was = n; if (l > 1 && !V.EVO.includes(l)) assert.ok(V.sube(id, l) >= 0 && V.sube(id, l) < 5); } const b0 = new S.Match({ cast: [id, 'zorro'] }).men[0], b1 = new S.Match({ cast: [id, 'zorro'], evo: [{ f: 2, up: V.mejoras(id, 10) }] }).men[0]; assert.ok(b1.speed > b0.speed && b1.reach > b0.reach, id); assert.ok(b1.speed < b0.speed * 1.3 && b1.reach < b0.reach * 1.35, `${id}: sin pasarse`); }
  for (const l of Object.values(TXT)) { const todos = S.CAST.flatMap(({ id }) => { assert.equal(l.evo.n[id].length, 2); assert.equal(l.evo.p[id].length, 2); return [l.names[id], ...l.evo.n[id]]; }); assert.equal(new Set(todos).size, 36, 'ningún nombre repetido'); }
  assert.deepEqual(V.limpiaEvo({ zorro: 9, rana: -2, nadie: 1, lobo: '1' }, S.CAST.map((c) => c.id)), { zorro: 2, lobo: 1 }); assert.deepEqual(V.limpiaEvo(null, ['zorro']), {});
});
test('ranking mundial: mil puestos, siempre los mismos rivales, se sube al ganar y la gente real se mezcla', () => {
  const yo = (cup) => ({ n: 'Prueba', w: 'zorro', cup, lv: 3 }), pos = (l) => l.find((k) => k.me).pos; assert.equal(new Set(MIL).size, 999); for (const n of MIL) { assert.equal(A.nick(n), n); assert.ok(!/bot|cpu/i.test(n)); }
  const l = U.tabla(yo(300), { d: 20000 }); assert.equal(l.length, 1000); assert.deepEqual(l.map((k) => k.pos), l.map((k, i) => i + 1)); for (let i = 1; i < l.length; i++) assert.ok(l[i].cup <= l[i - 1].cup); assert.deepEqual(U.tabla(yo(300), { d: 20000 }), l); assert.notDeepEqual(U.tabla(yo(300), { d: 20001 }).map((k) => k.cup), l.map((k) => k.cup));
  let was = 1001; for (const c of [0, 30, 100, 250, 450, 700, 1000, 1400, 1900, 2500]) { const p = pos(U.tabla(yo(c), { d: 20000 })); assert.ok(p < was, `${c}: ${p}`); was = p; } assert.equal(was, 1); assert.ok(pos(U.tabla(yo(0), { d: 20000 })) > 960);
  for (let d = 20000; d < 20040; d++) { const a = pos(U.tabla(yo(300), { d })), b = pos(U.tabla(yo(300), { d: d + 1 })); assert.ok(Math.abs(a - b) < 40, 'de un día a otro no salta'); }
  const g = [{ n: 'Ana real', w: 'rana', c: 310, l: 4 }, { n: '<b>x</b>', w: 'lobo', c: 20, l: 99 }].map(U.persona), m = U.tabla(yo(300), { d: 20000, gente: g, amigos: [{ n: 'Colega', w: 'toro', cup: 305, lv: 2 }] }); assert.equal(m.length, 1003); assert.equal(pos(m), pos(l) + 2); assert.equal(m.filter((k) => k.real).length, 3); assert.equal(g[1].n, 'bxb'); assert.equal(g[1].lv, 10);
  for (const o of [null, 5, {}, { n: '', w: 'rana', c: 1 }, { n: 'a', w: 'perro', c: 1 }, { n: 'a', w: 'rana', c: -1 }, { n: 'a', w: 'rana', c: 1e9 }, { n: 'a', w: 'rana', c: 'x' }]) assert.equal(U.persona(o), null);
  const v = U.ventana(l); assert.equal(v.length, 2); assert.equal(v[0].length, 10); assert.ok(v[1].some((k) => k.me)); assert.equal(U.ventana(U.tabla(yo(2500), { d: 20000 })).length, 1); const pa = U.pasados(l, 270, 300); assert.ok(pa.mas > 5 && MIL.includes(pa.n)); assert.equal(U.pasados(l, 300, 300), null);
  const r = seeded(5); for (let i = 0; i < 60; i++) { const c = i * 30, f = U.cerca(2, { cup: c, d: 20000, skip: ['zorro', 'lobo'], no: ['Kiko07'], r }); assert.equal(f.length, 2); assert.ok(f.every((k) => !/zorro|lobo/.test(k.w) && k.n !== 'Kiko07' && Math.abs(k.cup - c) < (c > 1500 ? 900 : c > 900 ? 330 : 130))); assert.notEqual(f[0].w, f[1].w); }
  const q = U.quien(MIL[5], 20000), e = apuntaRival([], [q], true), e2 = apuntaRival(e, [q], true); assert.equal(e2[0].dt, -16); assert.ok(U.quien(MIL[5], 20000, conocidos(e2)).cup <= q.cup);
});
test('ningún comentario de línea se come el código que le sigue', () => {
  const dir = new URL('../juegos/palazoo/src/', import.meta.url); for (const f of readdirSync(dir)) readFileSync(new URL(f, dir), 'utf8').split('\n').forEach((l, i) => { const k = l.match(/[;{}] \/\/ (.*)$/); assert.ok(!k || !/\b(else|if|for|const|return) ?[({]|=> |; [a-z$]+[.(]/i.test(k[1]), `${f}:${i + 1} ${k && k[1].slice(0, 80)}`); });
});
test('la pareja hace caso: mía, tuya, globo y poder', () => {
  const juega = (pon, quieta) => { const c = { yo: 0, el: 0, lob: 0, n: 0, van: 0 }; for (let s = 1; s < 5; s++) { const r = seeded(s * 31), m = new S.Match({ cast: FOUR, rng: r, rule: { type: 'points', to: 9 }, pure: 1 }), B = m.men.map((b) => new Bot(b.id, .55, r)); B[1].mand = true;
    for (let t = 0; t < 60 * 120 && !m.over; t++) { pon(B[1]); if (quieta) B[0].quien = 'mia'; m.step(1 / 120, B.map((b) => b.think(m, 1 / 120))); for (const e of m.events) if (e.type === 'hit' && e.team === 1) c.van++; else if (e.type === 'hit' && m.rally > 1) { c[e.id ? 'el' : 'yo']++; if (e.id) { c.n++; if (/lob/.test(e.kind)) c.lob++; } } m.events.length = 0; } } return c; };
  const nada = juega(() => {}), mia = juega((b) => { b.quien = 'mia'; }), tuya = juega((b) => { b.quien = 'tuya'; }, true), sola = juega(() => {}, true), glo = juega((b) => { b.glo = true; }); const q = (c) => c.el / c.van;
  assert.equal(mia.el, 0, 'con «mía» no toca la bola'); assert.ok(mia.yo > 10); assert.ok(q(tuya) > q(sola) + .1 && q(tuya) > .6, `si la persona se aparta, con «tuya» devuelve ${q(tuya).toFixed(2)}, y sin pedírselo ${q(sola).toFixed(2)}`); assert.ok(glo.lob / glo.n > .75 && nada.lob / nada.n < .35, `globos ${glo.lob}/${glo.n} contra ${nada.lob}/${nada.n}`);
  const poder = (pod) => { const r = seeded(9), m = new S.Match({ cast: FOUR, rng: r, rule: { type: 'points', to: 9 } }), B = m.men.map((b) => new Bot(b.id, .55, r)); B[1].mand = true; let t0 = 0; for (let t = 0; t < 40 * 120; t++) { if (m.phase !== 'play' && !t0) { m.men[1].energy = 100; } if (m.phase === 'play') { t0 += 1 / 120; if (pod) B[1].pod = true; } m.step(1 / 120, B.map((b) => b.think(m, 1 / 120))); if (m.events.some((e) => e.type === 'power' && e.id === 1)) return t0; m.events.length = 0; } return 99; };
  assert.ok(poder(true) < .3, `lo usa al momento (${poder(true)})`); assert.ok(poder(false) > 3, `si no se le pide, espera (${poder(false)})`);
});
test('apodos: fuera insultos, dentro los nombres normales, y la ficha de un amigo no se pierde', () => {
  for (const n of ['FuCk_you', 'f.u.c.k', 'sh1t', 'p u t a', 'h1tler', 'cabrón', 'GILIPOLLAS']) assert.equal(A.nick(n), '', n); for (const n of ['Cassandra', 'Dickson', 'Computer', 'Amputado', 'Pollastre', 'Peacock', 'Zorrito', 'Àlex', 'Class 5', 'CoolPlayer99']) assert.equal(A.nick(n), n); for (let i = 0; i < 300; i++) { const n = A.newNick(); assert.equal(A.nick(n), n); }
  const c = { id: 'abcdefgh23', n: 'sh1t', w: 'rana' }, k = A.clean(c); assert.ok(k && A.nick(k.n) === k.n && k.n); assert.equal(A.clean(c).n, k.n, 'siempre el mismo'); assert.equal(A.clean({ ...c, n: '<>' }), null);
});
test('las partidas guardadas con la primera versión se conservan', () => {
  const r = update({ who: 'panda', mate: 'pinguino', st: [3, 2, 1], open: 2, hats: ['fiesta', 'gorra', 'mago'], hat: 'mago', pala: 'sandia', coins: 77, place: 'nieve' }); assert.equal(r.who, 'toro'); assert.equal(r.mate, 'lobo'); assert.deepEqual(r.st, [0, 0, 0, 0, 0, 0, 3, 2, 1]); assert.equal(r.open, 3); assert.deepEqual(r.hats, ['gorro', 'gorra', 'aureola']); assert.equal(r.hat, 'aureola'); assert.equal(r.pala, 'calavera'); assert.equal(r.coins, 77); assert.deepEqual(update(r), r); assert.deepEqual(update(null), {}); assert.deepEqual(update([]), {}); assert.ok(!('who' in update({ coins: 3 })));
});

// ---------- Amigos ----------
import * as A from '../juegos/palazoo/src/amigos.mjs';
import { handle } from '../netlify/functions/palazoo.mjs';
const yo = (o = {}) => ({ id: 'abcdef23', n: 'Marc', w: 'toro', h: 'corona', s: 'lava', wk: 2973, p: [100, 0, 250, 0, 0, 0, 0], cup: 120, lv: 4, ...o });

test('contrarreloj: puntúa, el multiplicador sube y baja, y al acabar el tiempo se termina el último punto', () => {
  const t = A.prueba(2973, 0), M = new S.Match(A.setup(t, 'zorro', 'gorila')), B = M.men.map((b) => new Bot(b.id, b.team ? t.sk : .7, A.dice('b' + b.id))); let sum = 0, top = 0, last = 0, k = 0;
  for (; k < 120 * 400 && M.phase !== 'end'; k++) { const m0 = M.mult; M.step(1 / 120, B.map((b) => b.think(M, 1 / 120))); for (const e of M.events) { if (e.type === 'sc') { sum += e.n; top = Math.max(top, e.m); assert.ok(e.n > 0 && e.n % 5 === 0); } if (e.type === 'lastBall') last++; if (e.type === 'point' && e.team === 1) assert.equal(M.mult, 1); void m0; } M.events.length = 0; }
  assert.equal(M.phase, 'end'); assert.equal(M.win, 0); assert.equal(last, 1); assert.equal(sum, M.count); assert.ok(M.count > 300, `puntos ${M.count}`); assert.ok(top > 1 && top <= 5); assert.equal(M.stars, 0);
});

test('pruebas de la semana: iguales para todos, distintas cada día y cada semana', () => {
  const mon = new Date('2026-12-21T00:00:00Z'), sun = new Date('2026-12-27T23:59:59Z'); assert.equal(A.weekOf(mon), A.weekOf(sun)); assert.equal(A.weekOf(new Date('2026-12-28T00:00:00Z')), A.weekOf(mon) + 1); assert.deepEqual([A.dayIx(mon), A.dayIx(sun)], [0, 6]); assert.equal(A.hoursLeft(sun), 1); assert.equal(A.hoursLeft(mon), 168);
  for (let w = 2960; w < 3040; w++) { const l = Array.from({ length: 7 }, (_, d) => A.prueba(w, d)); assert.deepEqual(l, Array.from({ length: 7 }, (_, d) => A.prueba(w, d))); assert.equal(new Set(l.slice(1).map((t) => t.mut)).size, 6); l.forEach((t, i) => { assert.ok(N.WORLDS.some((k) => k.place === t.place)); assert.ok(!t.mut || S.MUTS.includes(t.mut)); assert.ok(t.foes.length === 2 && t.foes[0] !== t.foes[1]); if (i) assert.notEqual(t.place, l[i - 1].place); }); }
  assert.notDeepEqual(A.prueba(2973, 2), A.prueba(2974, 2));
});

test('código de amigo: va y vuelve, se lee dentro de un mensaje y rechaza lo roto', () => {
  const f = yo({ n: 'Zoë 7' }), c = A.pack(f); assert.deepEqual(A.unpack(c), f); assert.ok(c.length < 130, `${c.length}`); assert.deepEqual(A.unpack(`Te reto! https://x.com/juegos/palazoo/#a=${c} a ver`), f);
  assert.equal(A.unpack(c.slice(0, -3)), null); assert.equal(A.unpack(c.slice(0, 10) + 'x' + c.slice(11)), null); assert.equal(A.unpack(''), null); assert.equal(A.unpack(null), null); assert.equal(A.unpack('hola que tal'), null);
  assert.equal(A.nick('<b>Ana</b> María de los Ángeles'), 'bAnab María'); assert.equal(A.clean(yo({ n: '<>' })), null); assert.equal(A.clean(yo({ id: '../x' })), null); assert.deepEqual(A.clean(yo({ p: ['x', -5, 1e9], w: 'nadie', h: 'x', s: 1 })).p, [0, 0, A.MAXS, 0, 0, 0, 0]); assert.equal(A.clean(yo({ w: 'nadie' })).w, S.CAST[0].id);
  for (let i = 0; i < 50; i++) assert.ok(A.clean(yo({ id: A.newId(), n: A.newNick() })));
});

test('tabla: orden, empates, semanas viejas y premio al cerrar', () => {
  const me = yo(), l = A.merge(A.merge(A.merge([], yo({ id: 'bbbbbb22', n: 'Ana', p: [400, 0, 0, 0, 0, 0, 0] })), yo({ id: 'cccccc22', n: 'Leo', wk: 2972, p: [9000, 0, 0, 0, 0, 0, 0] })), yo({ id: 'dddddd22', n: 'Bea', p: [350, 0, 0, 0, 0, 0, 0] }));
  assert.deepEqual(A.table(me, l, 2973).map((f) => [f.n, f.pos, f.t]), [['Ana', 1, 400], ['Marc', 2, 350], ['Bea', 2, 350], ['Leo', 4, 0]]);
  assert.deepEqual(A.closeWeek(me, l), { pos: 2, of: 3, coins: 90, top: 'Ana' }); assert.equal(A.closeWeek(me, []), null); assert.equal(A.closeWeek(yo({ p: [] }), l), null);
  const m = A.merge(l, yo({ id: 'bbbbbb22', n: 'Ana', p: [300, 50, 0, 0, 0, 0, 0] })); assert.deepEqual(m.find((f) => f.id === 'bbbbbb22').p.slice(0, 2), [400, 50]); assert.equal(A.merge(l, yo({ id: 'bbbbbb22', wk: 2970 })), l); assert.equal(A.merge(l, { id: 1 }), l);
});

const mem = () => { const m = new Map(); return { m, get: async (k) => (m.has(k) ? JSON.parse(m.get(k)) : null), set: async (k, v, o = {}) => { if (o.onlyIfNew && m.has(k)) return false; m.set(k, JSON.stringify(v)); return true; }, del: async (k) => { m.delete(k); }, list: async (p) => [...m.keys()].filter((k) => k.startsWith(p)) }; };
const K1 = 'k'.repeat(20), K2 = 'j'.repeat(20);

test('servidor: liga de amigos', async () => {
  const s = mem(), a = await handle(s, { a: 'liga', me: yo(), key: K1 }); assert.equal(a.status, 200); assert.match(a.body.code, /^[A-Z2-9]{6}$/); const code = a.body.code, ana = yo({ id: 'bbbbbb22', n: 'Ana', p: [400] });
  const b = await handle(s, { a: 'liga', code: code.toLowerCase(), me: ana, key: K2 }); assert.deepEqual(b.body.gente.map((f) => f.n).sort(), ['Ana', 'Marc']); assert.ok(!JSON.stringify(b.body).includes('"k"')); assert.ok(![...s.m.values()].join().includes(K1));
  assert.equal((await handle(s, { a: 'liga', code, me: yo({ p: [1] }), key: K2 })).status, 403, 'nadie escribe en la ficha de otro'); assert.equal((await handle(s, { a: 'liga', code: 'ZZZZZZ', me: ana, key: K2 })).status, 404); assert.equal((await handle(s, { a: 'liga', code: '../../x', me: ana, key: K2 })).status, 404);
  const c = await handle(s, { a: 'liga', code, me: yo({ p: [50, 70] }), key: K1 }); assert.deepEqual(c.body.gente.find((f) => f.n === 'Marc').p.slice(0, 3), [100, 70, 250], 'se queda lo mejor de cada día');
  for (let i = 0; i < 18; i++) assert.equal((await handle(s, { a: 'liga', code, me: yo({ id: 'person' + String(i).padStart(2, '0') }), key: K1 })).status, 200); assert.equal((await handle(s, { a: 'liga', code, me: yo({ id: 'sobra222' }), key: K1 })).status, 409);
  const late = await handle(s, { a: 'liga', code, me: ana, key: K2 }, Date.now() + 61 * 864e5); assert.equal(late.body.gente.length, 1, 'se borra a quien no vuelve');
  assert.equal((await handle(s, { a: 'salir', code, id: 'bbbbbb22', key: K1 })).status, 403); assert.equal((await handle(s, { a: 'salir', code, id: 'bbbbbb22', key: K2 })).status, 200); assert.equal(s.m.size, 0);
});

test('servidor: rechaza lo que no entiende', async () => { for (const x of [null, {}, { a: 'x' }, { a: 'abrir', key: K1 }, { a: 'liga', me: {}, key: K1 }]) assert.ok((await handle(mem(), x)).status >= 400); });

// ---------- En línea ----------
import * as E from '../juegos/palazoo/src/estado.mjs';
import { Sala, person, reach, rules } from '../juegos/palazoo/src/sala.mjs';
import * as V from '../juegos/palazoo/src/evolucion.mjs'; import * as U from '../juegos/palazoo/src/mundo.mjs';
import { rivales, NICKS, MIL } from '../juegos/palazoo/src/gente.mjs';
import * as T from '../juegos/palazoo/src/temporada.mjs';

test('en línea: cada sitio ve el mismo partido, desde su lado y con su pareja al lado', () => {
  for (const n of [2, 4]) for (let k = 1; k <= 3; k++) {
    const cast = FOUR.slice(0, n), M = new S.Match({ ...N.league(cast), rng: seeded(k) }), B = cast.map((_, i) => new Bot(i, .7, seeded(i + k))); for (let i = 0; i < 120 * 6; i++) { M.step(H, B.map((b) => b.think(M, H))); M.events.length = 0; }
    const s = JSON.parse(JSON.stringify(E.pack(M, M.men.map((_, i) => ({ mine: true, x: i + 1, z: 9, t: 1 }))))), t = (n === 2 ? [0, 1] : [0, 1, 2, 3]);
    for (const v of t) { const G2 = new S.Match(N.league(cast.map((_, i) => cast[i ^ v]))), w = E.turn(s, v), d = E.flips(v, n) ? -1 : 1; E.put(G2, w, w, 0); const near = (a, b) => assert.ok(Math.abs(a - b) < .02, `${a} ${b}`); t.forEach((i) => { near(G2.men[i].x, d * M.men[i ^ v].x); near(G2.men[i].z, d * M.men[i ^ v].z); assert.equal(G2.men[i].kind, M.men[i ^ v].kind); }); near(G2.ball.p[0], d * M.ball.p[0]); near(G2.ball.p[2], d * M.ball.p[2]); assert.deepEqual(G2.pts, d < 0 ? [M.pts[1], M.pts[0]] : M.pts); assert.equal(G2.serverId, M.serverId ^ v); near(G2.plan.x, d * (v + 1)); assert.ok(G2.men[0].z > -.01, 'se ve abajo'); }
  }
  const e = { type: 'point', team: 1, id: 2, p: [1, 0, -4] }; assert.deepEqual(E.turnEvent(e, 0, 4), e); assert.deepEqual(E.turnEvent(e, 1, 4), { ...e, id: 3 }); const f = E.turnEvent(e, 3, 4); assert.equal(f.id, 1); assert.equal(f.team, 0); assert.deepEqual([f.p[0], f.p[2]], [-1, 4]);
});
test('en línea: los botones que llegan se revisan y caducan', () => { const i = E.read({ x: 9, z: 'a', h: 1, a: -7, c: 99, at: performance.now() }); assert.deepEqual([i.mx, i.mz, i.hit, i.ax, i.ch], [1, 0, true, -1, 2]); assert.equal(E.read({ x: 1, at: performance.now() - 900 }).mx, 0); assert.equal(E.read(null).mx, 0); });
test('en línea: cambiar de personaje a media partida no toca el marcador', () => { const M = new S.Match(N.league(FOUR)); M.pts = [3, 2]; const o = S.CAST.map((c) => c.id).find((k) => !FOUR.includes(k)), b = M.men[3], x = b.x; M.sub(3, o); assert.equal(M.men[3].kind, o); assert.equal(M.men[3].id, 3); assert.equal(M.men[3].team, 1); assert.equal(M.men[3].x, x); assert.deepEqual(M.pts, [3, 2]); for (let i = 0; i < 600; i++) M.step(H, []); });
/** Red de mentira: un tablón y conexiones que tardan unos milisegundos. */
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), till = async (f, t, n = 500) => { for (let i = 0; i < n && !f(); i++) await nap(10); assert.ok(f(), t); };
function red(corta = 0) { /* corta: cuántas conexiones fallan antes de que una funcione */
  const bus = new Set(), pend = new Map(), all = []; let ids = 0;
  class Cita { constructor(on) { this.on = on; this.id = String(1000 + ids++); this.t = new Set(); } open() { bus.add(this); setTimeout(() => this.dead || this.on.up(), 5); } listen(t) { this.t.add(t); } unlisten(t) { this.t.delete(t); } send(t, m) { const s = JSON.stringify(m); for (const c of bus) if (c !== this && c.t.has(t)) setTimeout(() => bus.has(c) && c.on.msg(t, JSON.parse(s), this.id), 5); } tell(id, m) { const s = JSON.stringify(m); for (const c of bus) if (c.id === id) setTimeout(() => bus.has(c) && c.on.msg('', JSON.parse(s), this.id), 5); } close() { this.dead = true; bus.delete(this); } }
  class Link { constructor(on) { this.on = on; this.seen = performance.now(); } async offer() { const k = 'k' + ids++; pend.set(k, this); return k; } async answer(k) { this.o = pend.get(k); this.o.o = this; return 'ok'; } async accept() { if (corta-- > 0) return setTimeout(() => { this.dead = true; this.on.close(); }, 5); setTimeout(() => { for (const l of [this.o, this]) { l.up = true; l.on.open(); } }, 5); } say(m) { if (this.up && !this.dead) { const s = JSON.stringify(m), o = this.o; setTimeout(() => { if (!o.dead) { o.seen = performance.now(); o.on.msg(JSON.parse(s)); } }, 2); } } fast(m) { this.say(m); } close() { if (this.dead) return; this.dead = true; const o = this.o; if (o && !o.dead) setTimeout(() => { if (!o.dead) { o.close(); o.on.close(); } }, 5); } }
  const env = { cita: (o) => new Cita(o), link: (c, i, o) => new Link(o) }, EV = ['draw', 'begin', 'cast', 'news', 'again', 'slow', 'gone', 'fail', 'open', 'gesto', 'move', 'host', 'resume', 'back', 'lobby'];
  return { mk(n, o = {}) { const p = { log: [] }, on = {}; for (const k of EV) on[k] = (...a) => { p.log.push(k + ':' + a.join()); if (k === 'begin') setTimeout(() => p.s.here(), 5); }; p.s = new Sala({ n, w: 'zorro', h: '', s: '', pala: '', e: '', ...o }, on, env); all.push(p); return p; }, end() { for (const p of all) p.s.close(); } };
}
const ver = (p) => p.s.seats.map((_, i) => p.s.seat(i)).map((k) => (k ? (k.bot ? '*' : k.n) : '-'));
const had = 'document' in globalThis; if (!had) globalThis.document = { hidden: false };

test('en línea: sala privada, sitios, bots, quien llega tarde, quien se va y revancha', async () => {
  const R = red(), [a, b, c, d, e] = ['Ana', 'Bea', 'Cai', 'Dan', 'Eva'].map((n) => R.mk(n)); try {
    a.s.create(2); await till(() => a.s.code, 'código'); b.s.join(a.s.code); await till(() => a.s.people === 2); c.s.join(a.s.code); await till(() => a.s.people === 3 && c.s.seats.filter(Boolean).length === 3, 'tres'); a.s.rule({ to: 9, loco: 1, place: 'nieve' }); await till(() => c.s.opt.to === 9 && c.s.opt.place === 'nieve', 'reglas para todos'); b.s.rule({ to: 3 }); await nap(20); assert.equal(a.s.opt.to, 9, 'las cambia quien tiene la sala'); a.s.begin(); await till(() => a.s.ready && c.s.st === 'juega', 'empieza'); assert.equal(c.s.place, 'nieve');
    const bots = a.s.seats.filter((k) => k.bot); assert.equal(bots.length, 1); assert.ok(bots[0].n && !/bot/i.test(bots[0].n), 'el hueco tiene nombre'); assert.equal(c.s.seats.find((k) => k.bot).n, bots[0].n, 'el mismo para todos'); for (const p of [a, b, c]) assert.equal(p.s.seat(0).n, p.s.me.n, 'cada persona se ve la primera');
    d.s.join(a.s.code); await till(() => d.log.includes('begin:1'), 'entra a medias'); assert.ok(a.s.bot(d.s.v), 'mientras, sigue el ordenador'); await nap(40); a.s.enterNew(); await till(() => !a.s.bot(d.s.v) && d.s.seat(0).n === 'Dan', 'y luego juega'); e.s.join(a.s.code); await till(() => e.log.includes('fail:full'), 'no cabe nadie más');
    b.s.gesto(2); await till(() => a.log.some((k) => k === `gesto:${b.s.v},2`) && c.log.some((k) => k === `gesto:${b.s.v ^ c.s.v},2`), 'los gestos llegan a todos'); assert.ok(!b.log.some((k) => /^gesto/.test(k))); assert.equal(b.s.gesto(1), false, 'sin repetir a lo loco');
    b.s.close(); await till(() => a.s.seats.filter((k) => k.bot).length === 1, 'el ordenador en su sitio'); c.s.away(true); await till(() => a.s.bot(c.s.v), 'en pausa juega el ordenador'); c.s.away(false); await till(() => !a.s.bot(c.s.v)); for (const p of [a, c, d]) p.s.over(p.s.v < 2); await till(() => d.s.seats.reduce((n, k) => n + k.g, 0) === a.s.seats.slice(0, 2).filter((k) => !k.bot).length, 'victorias apuntadas'); for (const p of [c, d, a]) p.s.again(); await till(() => a.s.round === 2 && c.s.round === 2 && d.s.st === 'juega', 'revancha');
    for (const p of [a, c, d]) p.s.over(p.s.v > 1); a.s.lobby(); await till(() => c.log.includes('lobby:') && d.s.st === 'sala' && d.s.seats.filter(Boolean).length === 3, 'todos de vuelta a la sala');
  } finally { R.end(); }
});
test('en línea: si la red no deja conectar se vuelve a probar, y nunca se dice que está lleno', async () => {
  const R = red(1), a = R.mk('Ana'), b = R.mk('Bea'); try { a.s.create(1); await till(() => a.s.code); b.s.join(a.s.code); await till(() => a.s.people === 2 && b.s.seats.length, 'a la segunda entra'); assert.ok(b.log.includes('slow:1'), 'lo cuenta mientras'); assert.ok(!b.log.some((k) => /^fail/.test(k))); } finally { R.end(); }
  const Q = red(99), c = Q.mk('Cai'), d = Q.mk('Dan'); try { c.s.create(1); await till(() => c.s.code); d.s.join(c.s.code); await till(() => d.log.some((k) => /^fail/.test(k)), 'se rinde', 900); assert.deepEqual(d.log.filter((k) => /^fail/.test(k)), ['fail:p2p']); } finally { Q.end(); }
});
test('en línea: mientras se busca, los sitios se ocupan de uno en uno, y la gente de verdad se queda con ellos', async () => {
  const R = red(), a = R.mk('Ana', { cup: 100 }), b = R.mk('Bea', { cup: 100 }), llenos = () => a.s.seats.filter(Boolean).length; try {
    a.s.quick(2); await till(() => a.s.host, 'abre'); clearInterval(a.s.hb); const fin = a.s.until; for (let n = 2; n <= 4; n++) { a.s.beat(); assert.equal(llenos(), n - 1, 'no llegan antes de hora'); a.s.sig = 0; a.s.beat(); assert.equal(llenos(), n, 'uno cada vez'); }
    assert.ok(a.s.until < fin && a.s.until - performance.now() <= 3000, 'con todos, empieza enseguida'); assert.equal(a.s.people, 1); assert.equal(new Set(a.s.seats.map((s) => s.n)).size, 4); assert.equal(new Set(a.s.seats.map((s) => s.w)).size, 4); assert.equal(a.s.free, 3, 'para la gente siguen libres'); a.s.until = performance.now() + 9e3; b.s.join(a.s.code); await till(() => a.s.people === 2 && b.s.seats.length === 4, 'entra una persona'); assert.equal(llenos(), 4); const v = a.s.seats.map((s) => s.n); a.s.begin(); await till(() => b.s.st === 'juega'); assert.deepEqual(a.s.seats.map((s) => s.n), v, 'juegan los mismos que se veían');
    const c = R.mk('Cai'); c.s.create(2); await till(() => c.s.code); c.s.sig = 0; c.s.beat(); assert.equal(c.s.seats.filter(Boolean).length, 1, 'en una sala con amigos no se llena sola');
  } finally { R.end(); }
});
test('amigos: la ficha viaja cifrada y solo la abre quien tiene el enlace', async () => {
  const B = await import('../juegos/palazoo/src/sobre.mjs'), A2 = await import('../juegos/palazoo/src/amigos.mjs'), yo = A2.newId(), f = A2.pack({ id: A2.newId(), n: 'Bea', w: 'lobo', h: '', s: '', wk: A2.weekOf(), p: [900, 0, 0, 0, 0, 0, 0], cup: 120, lv: 3 }), c = await B.cierra(yo, f);
  assert.ok(!c.includes(f.slice(0, 12)) && c.length < 1200); assert.equal(await B.abre(yo, c), f); assert.equal(await B.abre(A2.newId(), c), ''); assert.equal(await B.abre(yo, 'basura'), ''); assert.equal(A2.unpack(await B.abre(yo, c)).n, 'Bea');
});
test('cada punto dice de quién es y qué ha pasado, con una frase entera', async () => {
  const { cartel } = await import('../juegos/palazoo/src/punto.mjs'), { TXT } = await import('../juegos/palazoo/src/textos.js'), src = (await import('node:fs')).readFileSync(new URL('../juegos/palazoo/src/sim.mjs', import.meta.url), 'utf8');
  const motivos = new Set([...src.matchAll(/\.point\([^;]*/g)].flatMap((m) => [...m[0].matchAll(/'([a-z]+)'/g)].map((k) => k[1]))); assert.deepEqual([...motivos].sort(), ['back', 'boom', 'double', 'glass', 'net', 'out', 'over']);
  for (const l in TXT) for (const why of motivos) for (const us of [true, false]) for (const uno of [true, false]) for (const yo of [true, false]) { const [a, b] = cartel({ why, end: false, game: false, ace: 0, rally: 5 }, { us, uno, vs: false, yo, n: 'Kira', quien: 'Kira' }, TXT[l].pto); assert.ok(a && b.split(' ').length >= 5, `${l} ${why}: ${b}`); assert.ok(why === 'boom' || yo !== /Kira/.test(b), `${l} ${why} dice quién`); assert.ok(b.length < 84, `${l} ${why} es largo: ${b}`); }
  const T0 = TXT.es.pto, c = { us: true, uno: false, vs: false, yo: true, n: 'Kira', quien: 'Kira' }; assert.equal(cartel({ why: 'back', rally: 4 }, c, T0)[0], '¡Punto vuestro!'); assert.equal(cartel({ why: 'back', rally: 4 }, { ...c, us: false }, T0)[0], 'Punto rival'); assert.equal(cartel({ why: 'back', rally: 4 }, { ...c, us: false, uno: true }, T0)[0], 'Punto para Kira'); assert.match(cartel({ why: 'double', rally: 1, ace: 1 }, c, T0)[1], /Saque directo/); assert.match(cartel({ why: 'out', rally: 3, long: 1 }, c, T0)[1], /pasado de fuerza/); assert.match(cartel({ why: 'net', rally: 3, end: true }, { ...c, vs: true, yo: false }, T0)[0], /Partido para Kira/);
});
test('en línea: si se va quien tiene la sala, sigue otra persona y nadie cambia de sitio', async () => {
  const R = red(), [a, b, c] = ['Ana', 'Bea', 'Cai'].map((n) => R.mk(n)), [x, y] = ['Xim', 'Yan'].map((n) => R.mk(n)); try {
    a.s.create(2); await till(() => a.s.code); b.s.join(a.s.code); await till(() => a.s.people === 2); c.s.join(a.s.code); await till(() => a.s.people === 3); a.s.begin(); await till(() => a.s.ready && c.s.st === 'juega' && b.s.st === 'juega'); const heir = b.s.v < c.s.v ? b : c, other = heir === b ? c : b, v1 = ver(heir), v2 = ver(other), code = a.s.code;
    a.s.close(); await till(() => heir.s.host && other.log.includes('back:'), 'relevo'); const star = (l) => l.map((n) => (n === 'Ana' ? '*' : n)); assert.deepEqual(ver(heir), star(v1)); assert.deepEqual(ver(other), star(v2)); assert.equal(heir.s.code, code); await till(() => heir.log.includes('resume:'), 'se sigue'); assert.equal(heir.log.filter((k) => k === 'resume:').length, 1); assert.ok(!heir.s.hold && !heir.s.bot(other.s.v) && heir.s.bot(heir.s.seats.findIndex((k) => k.bot)));
    other.s.link.up = false; other.s.link.seen = heir.s.links.values().next().value.link.seen = -1e5; const keepV = other.s.v; other.s.lost(false); await till(() => other.log.filter((k) => k === 'back:').length === 2, 'vuelve tras un corte'); /* El juego llama a enterNew entre punto y punto. */ await till(() => (heir.s.enterNew(), !heir.s.bot(keepV) && other.s.v === keepV), 'a su mismo sitio');
    heir.s.close(); await till(() => other.s.host && other.log.includes('resume:'), 'la última persona sigue con el ordenador'); assert.equal(other.s.people, 1);
    x.s.create(1); await till(() => x.s.code); y.s.join(x.s.code); await till(() => x.s.people === 2); x.s.begin(); await till(() => x.s.ready && y.s.st === 'juega'); const l = y.s.link; l.say = l.fast = () => {}; y.s.lost(false); await nap(50); assert.ok(y.s.moving, 'antes mira si ha sido un corte'); y.s.close();
  } finally { R.end(); }
});
test('en línea: primero gente de tu nivel, y con el rato, cualquiera; y con un amigo, contra otros', async () => {
  assert.deepEqual([0, 5, 10].map(reach), [1, 2, 9]); assert.deepEqual(rules({ to: 4, loco: 'x', place: 'marte' }), { to: 5, loco: 1, place: '' });
  const R = red(), a = R.mk('Ana', { cup: 0 }), z = R.mk('Zoe', { cup: 1500 }), b = R.mk('Bea', { cup: 60 }); try {
    z.s.quick(1); await till(() => z.s.host, 'abre'); a.s.quick(1); await till(() => a.s.host, 'no se juntan si acaban de llegar y son muy distintos'); b.s.quick(1); await till(() => (a.s.people === 2 || b.s.people === 2), 'se juntan las parecidas'); assert.equal(z.s.people, 1); z.s.t0 -= 2e4; const d = R.mk('Dan', { cup: 0 }); d.s.quick(1); await till(() => z.s.people === 2 || d.s.people === 2, 'quien lleva rato ya juega con cualquiera');
    const p = R.mk('Pau', { cup: 300 }), q = R.mk('Quim', { cup: 300 }), r = R.mk('Ruth', { cup: 300 }); p.s.create(2); await till(() => p.s.code); q.s.join(p.s.code); await till(() => p.s.people === 2); await till(() => q.s.v === 2, 'quien entra primero, en su sitio'); p.s.seek(); await till(() => q.s.fast && q.s.v === 1, 'tu amigo, en tu equipo'); r.s.quick(2); await till(() => p.s.people === 3, 'llega gente'); await till(() => r.s.v > 1, 'enfrente'); p.s.begin(); assert.equal(p.s.seats.filter((k) => k.bot).length, 1);
    const w = R.mk('Nombre Propio', { cup: 300, a: 'Ninja 36' }), o = R.mk('Otro Nombre', { cup: 300, a: 'Rocket 85' }); w.s.create(1); await till(() => w.s.code); w.s.seek(); o.s.quick(1); await till(() => [w, o].some((k) => k.s.host && k.s.people === 2) && [w, o].every((k) => k.s.people === 2), 'se encuentran'); for (const k of [w, o]) assert.ok(!/Nombre/.test(JSON.stringify(k.s.seats)), 'la gente desconocida no ve el nombre escrito');
  } finally { R.end(); }
});
test('rivales del ordenador: con nombre, sin repetir y mejor vestidos cuanto más arriba', () => {
  for (const n of NICKS) { assert.equal(A.nick(n), n); assert.ok(!/bot|cpu/i.test(n)); } assert.equal(new Set(NICKS).size, NICKS.length); const r = seeded(4); let lo = 0, hi = 0; for (let i = 0; i < 200; i++) { const l = rivales(3, { cup: 0, no: ['Kiko07'], skip: ['zorro'], r }), h = rivales(3, { cup: 1500, r }); assert.equal(new Set([...l.map((k) => k.n), 'Kiko07']).size, 4); assert.equal(new Set(l.map((k) => k.w)).size, 3); assert.ok(!l.some((k) => k.w === 'zorro')); for (const k of [...l, ...h]) { const p = person(k); assert.deepEqual([p.n, p.w, p.h, p.s, p.pala, p.e, p.d, p.cup, p.lv, p.bot], [k.n, k.w, k.h, k.s, k.pala, k.e, k.d, k.cup, k.lv, 1]); } lo += l.filter((k) => k.h || k.s).length; hi += h.filter((k) => k.h || k.s).length; } assert.ok(hi > lo * 1.5, `${lo} ${hi}`); assert.deepEqual(rivales(2, { kinds: ['toro', 'lobo'], r }).map((k) => k.w), ['toro', 'lobo']);
});
test('temporada: un mes, dos premios que se quedan para siempre y el mes nuevo empieza de cero', () => {
  assert.equal(T.MESES.length, 12); assert.equal(new Set(T.MESES.map((k) => k.id)).size, 12); for (const k of T.MESES) { assert.match(k.id, /^[a-z]{1,16}$/); assert.ok(A.SKINK.includes(k.id)); } assert.deepEqual(A.SKINK.slice(0, 7), ['', 'sombra', 'toxico', 'lava', 'hielo', 'neon', 'oro'], 'los códigos viejos siguen valiendo');
  const dec = new Date(2026, 11, 25), s = T.abre(null, dec); assert.equal(T.quedan(dec), 7); assert.equal(T.tema(s.m).id, 'medianoche'); let won = []; for (let i = 0; i < 4; i++) won.push(...T.suma(s, true, true).won); assert.deepEqual(won, ['trail']); assert.equal(T.falta(s).k, 'skin'); for (let i = 0; i < 12; i++) won.push(...T.suma(s, true, false).won); assert.deepEqual(won, ['trail', 'skin']); assert.equal(T.falta(s), null); assert.ok(T.vale(false, false) > 0 && T.vale(true, true) > T.vale(true, false));
  const e = T.abre(JSON.parse(JSON.stringify(s)), new Date(2027, 0, 1)); assert.equal(e.p, 0); assert.ok(T.tiene(e, 'skin', 'medianoche')); assert.equal(T.tema(e.m).id, 'aurora'); assert.deepEqual(T.abre({ m: s.m, p: 1e9, got: ['skin:nada', 'skin:jade', 'skin:jade', 7] }, dec).got, ['skin:jade']);
});
test('liga contra personas: ganar a quien va por encima da más y perder contra quien va por debajo cuesta más', () => {
  const o = { mine: 5, theirs: 3, run: 1 }, w = (foe) => G.result(300, true, { ...o, foe }).d, l = (foe) => G.result(400, false, { ...o, foe }).d; assert.ok(w(900) > w(300) && w(300) > w(0)); assert.equal(w(300), G.result(300, true, o).d); assert.ok(l(0) < l(400) && l(400) < l(1200) && l(1200) < 0); assert.ok(w(1e6) - w(300) <= 8, 'unos trofeos inventados no dan más de la cuenta');
});

test('historia: mismas escenas en los tres idiomas y cada una en su momento', async () => {
  const { SCENES, CAPS, CUENTO, TITULOS, APUROS, PIQUES, due, dueLiga, seenOf } = await import('../juegos/palazoo/src/cuento.mjs'), kinds = S.CAST.map((c) => c.id).sort(), all = Object.keys(SCENES);
  for (const l of ['es', 'en', 'ca']) { assert.deepEqual(Object.keys(CUENTO[l]).sort(), [...all].sort()); for (const k of all) { assert.equal(CUENTO[l][k].length, SCENES[k].s.length, l + k); for (const t of CUENTO[l][k]) assert.ok(t.length > 3 && t.length < 150, t); } assert.deepEqual(Object.keys(PIQUES[l]).sort(), kinds); for (const k of kinds) { assert.equal(PIQUES[l][k].length, 4); for (const t of PIQUES[l][k]) assert.ok(t.length < 34, t); } assert.equal(TITULOS[l].length, CAPS.length, l); assert.deepEqual(Object.keys(APUROS[l]).sort(), Object.keys(APUROS.es).sort()); }
  assert.deepEqual(CAPS.flat().sort(), [...all].sort(), 'todas las escenas se pueden volver a ver');
  for (const k of all) for (const s of SCENES[k].s) for (const w of [s.by, ...(s.on || [])]) assert.ok(['', 'yo', 'col', 'riv', ...kinds].includes(w));
  const cuenta = (riv) => { const st = [], seen = [], told = []; for (let i = 0; i < N.TOTAL; i++) { for (const k of due(st, seen, i, 1, riv)) { seen.push(k); told.push(k); } st[i] = 1; } told.push(...due(st, seen, 0, 0, riv)); return { st, told }; }, mundos = N.WORLDS.flatMap((_, w) => [...(w ? ['w' + w] : []), 'm' + w, 'b' + w, 'f' + w]), { st, told } = cuenta('');
  assert.deepEqual(told.filter((k, i) => told.indexOf(k) !== i), [], 'ninguna se repite'); assert.deepEqual([...told].sort(), ['intro', ...mundos].sort()); assert.deepEqual(told.filter((k) => /^[wbf]/.test(k)), mundos.filter((k) => k[0] !== 'm')); assert.deepEqual(due(st, told, N.TOTAL - 1, 1), []);
  const con = cuenta('zorro').told; assert.equal(con[0], 'w0', 'el primer rival se presenta antes del primer partido'); assert.ok(con.indexOf('d0') > con.indexOf('intro') && con.indexOf('d0') < con.indexOf('m0'), 'y se une al pasar el nivel 3'); assert.deepEqual(con.filter((k) => !/^[wd]0$/.test(k)).sort(), [...told].sort());
  const vis = []; for (const d of [0, 1, 2, 3, 4, 5, 6]) vis.push(...dueLiga(vis, d).map((k) => { return k; })); assert.deepEqual(vis, ['l0', 'l3', 'l6']);
  assert.deepEqual(due(Array(8).fill(1), seenOf(undefined, Array(8).fill(1)), 8, 1), ['intro'], 'quien ya jugaba solo ve el principio'); assert.deepEqual(seenOf(['intro', 'x', 3], []), ['intro']);
});

/* Golpe con puntería y fuerza: lo que decide la mano de quien juega. */
import { grade, medal, MEDALS, BALLS } from '../juegos/palazoo/src/tecnica.mjs';
/** Punto donde bota la bola que golpea una persona con esa fuerza (0 a 1.32) y esa puntería (-1 a 1). */
const tira = (f, ax, { k = 'hit', seed = 3, cast = ['zorro', 'gorila'], x = 0, ease = 0 } = {}) => {
  const m = new S.Match({ cast, home: cast.length / 2, items: [], rng: seeded(seed), ease }); Object.assign(m, { phase: 'play', last: 1, lastId: cast.length / 2, bounces: 1, rally: 3, serve: false, hitAt: 0 }); Object.assign(m.ball, { held: 0, team: 1, p: [x + .6, 1, 8], v: [0, 0, 0], n: 0 }); const b = m.men[0]; Object.assign(b, { x, z: 8.2, vx: 0, vz: 0, want: k, charge: f * S.FULL, ax });
  m.shoot(b, { d: .6 }); const q = { p: m.ball.p.slice(), v: m.ball.v.slice(), n: 0 }; let t = 0, e = ''; const v = Math.hypot(...q.v); while (!/floor|wall|out|net/.test(e) && t < 5) { e = S.ballStep(q, H); t += H; } return { x: q.p[0], z: q.p[2], v, t, e, perf: b.perf, kind: b.swing && b.swing.kind };
};
const media = (f, ax, o, g) => { let s = 0; for (let i = 1; i <= 30; i++) s += g(tira(f, ax, { ...o, seed: i * 7 })); return s / 30; };
test('apuntar: la bola va al lado que se pide, con cualquier fuerza', () => {
  for (const f of [.15, .5, .93]) { const l = media(f, -1, {}, (r) => r.x), c = media(f, 0, {}, (r) => r.x), r = media(f, 1, {}, (q) => q.x); assert.ok(l < -3 && r > 3 && Math.abs(c) < .6, `${f}: ${l} ${c} ${r}`); const h = media(f, .5, {}, (q) => q.x); assert.ok(h > 1.2 && h < r, 'a medias, a medio camino'); }
  assert.ok(media(.8, -1, { k: 'lob' }, (r) => r.x) < -3);
});
test('fuerza: floja cae cerca y lenta, fuerte va al fondo y rápida, y pasada se va fuera', () => {
  const z = (f, k) => media(f, 0, { k }, (r) => -r.z), v = (f) => media(f, 0, {}, (r) => r.v); assert.ok(z(.1) < z(.5) - 1 && z(.5) < z(.95) - 1, `${z(.1)} ${z(.5)} ${z(.95)}`); assert.ok(v(.95) > v(.5) * 1.15 && v(.5) > v(.1) * 1.1); assert.ok(z(.1, 'lob') < 5 && z(.9, 'lob') > 8, 'toque de globo: dejada');
  const fuera = (f) => media(f, 0, {}, (r) => +(r.e !== 'floor' || r.z < -S.L)); assert.ok(fuera(.95) < .05); assert.ok(fuera(1.3) > .8);
});
test('soltar en verde es golpe perfecto, y el verde es más ancho en los niveles fáciles y con más control', () => {
  assert.ok(tira(.95, 0).perf); assert.ok(!tira(.5, 0).perf); assert.ok(!tira(1.2, 0).perf); const m = new S.Match({ cast: FOUR, ease: 0 }), e = new S.Match({ cast: FOUR, ease: 1 }), [a, b] = [...m.men].sort((p, q) => p.control - q.control).flatMap((p, i, l) => (i === 0 || i === l.length - 1 ? [p] : [])); assert.ok(m.sweet(b) < m.sweet(a)); assert.ok(e.sweet(e.men[0]) < m.sweet(m.men[0])); assert.equal(S.easeOf(.35), 0); assert.ok(S.easeOf(.1) > .5);
});
test('entreno: las lecciones se superan apuntando y midiendo la fuerza, y a ciegas no', () => {
  const TODO = [...S.LESSON, ...S.MINI.flatMap((k) => S.PASOS[k])]; assert.ok(S.LESSON.length <= 4 && Math.max(...S.LESSON.map((s) => s.p)) === 3 && S.MINI.every((k) => S.PASOS[k].length <= 2), 'cada parte, corta');
  const juega = (bien, balls) => { const m = new S.Match({ cast: ['zorro', 'gorila'], home: 1, items: [], rng: seeded(5), rule: balls ? { type: 'gym', balls } : { type: 'gym', steps: TODO, to: TODO.reduce((a, k) => a + k.n, 0) } }), c = new Bot(1, .5, seeded(9)), g = new Bot(0, .7, seeded(4)), inp = {}; const out = []; let plan = null, at = -1, done = 0;
    for (let i = 0; i < 200 / H && m.phase !== 'end'; i++) { const b = m.men[0], z = m.gym.zone, st = m.rule.steps && m.rule.steps[Math.min(m.gym.i, m.rule.steps.length - 1)]; Object.assign(inp, { mx: 0, mz: 0, hit: false, lob: false, smash: false, power: false, ax: null }); const now = m.t - m.hitAt - m.pathT;
      if (m.phase === 'play' && m.last === 1) { if (at !== m.hitAt) { at = m.hitAt; done = 0; } plan = g.choose(m, b, null); if (plan) { const dx = plan.x - b.x, dz = plan.z - b.z, d = Math.hypot(dx, dz); if (d > .12) { inp.mx = dx / d * Math.min(1, d); inp.mz = dz / d * Math.min(1, d); } const f = !bien ? .4 : st ? (st.k === 'lob' ? .7 : .93) : Math.max(.05, Math.min(.97, (-z.z - 5) / 6.7)); { const key = bien && st ? ({ smash: 'smash', pared: 'smash', lob: 'lob' })[st.k] || 'hit' : 'hit'; if (plan.t - now < f * S.FULL + .25 && !done) { inp[key] = true; if (b.want && b.charge >= f * S.FULL) { inp[key] = false; done = 1; } } } } inp.ax = bien ? (z ? Math.max(-1, Math.min(1, z.x / (S.W * S.AIM))) : 0) : null; inp.power = !!st && st.k === 'pow' && b.energy >= 100; }
      if (m.phase === 'serve' && m.serverId === 0) { inp.ax = 0; inp.hit = m.toss < 0 ? m.phaseT > .6 && !(b.want && b.charge > .6) : m.toss > (bien ? S.TOSS.peak : .95); }
      m.step(H, [inp, c.think(m, H)]); out.push(...m.events.splice(0).filter((e) => e.type === 'gym')); } return { m, out }; };
  const a = juega(true), b = juega(false); assert.equal(a.m.phase, 'end'); const mal = (r) => r.out.filter((e) => !e.ok).length; assert.ok(mal(a) <= 4, 'bien: ' + mal(a)); assert.ok(mal(b) > mal(a) + 8, 'a ciegas: ' + mal(b)); assert.equal(b.m.phase, 'end', 'nadie se queda atascado en una lección');
  const c = juega(true, BALLS), d = juega(false, BALLS); assert.equal(c.m.phase, 'end'); assert.ok(c.m.count > 1000 && c.m.count > d.m.count * 2.5, `${c.m.count} ${d.m.count}`);
});
test('técnica: nota según golpes limpios, colocación y excesos, con un consejo', () => {
  assert.equal(grade({ hits: 3 }), null); const q = (perfect, edge, over = 0) => grade({ hits: 40, perfect, edge, over }); assert.equal(q(0, 0).l, 'D'); assert.equal(q(30, 20).l, 'S'); assert.equal(q(30, 20).tip, 'top'); assert.ok(q(20, 8).n > q(10, 8).n && q(20, 8).n > q(20, 2).n && q(20, 8, 6).n < q(20, 8).n); assert.equal(q(20, 8, 6).tip, 'over'); assert.equal(q(2, 14).tip, 'perf'); assert.equal(q(28, 2).tip, 'edge');
  assert.equal(medal(0), 0); assert.equal(medal(MEDALS[3][1]), 4); assert.ok(MEDALS.every((m, i) => !i || m[1] > MEDALS[i - 1][1]));
});
test('cada poder explica qué hace, cuándo usarlo y cómo defenderse, en los tres idiomas', () => {
  for (const l of ['es', 'en', 'ca']) { for (const { id } of S.CAST) { const p = TXT[l].pow[id]; assert.equal(p.length, 4, l + id); assert.ok(p[1].length > 25 && p[2].length > 12 && p[3].length > 8 && p[3].length < 44, l + id + p[3]); } for (const k of new Set(Object.values(S.PASOS).flat().map((s) => s.k))) assert.equal(TXT[l].gym[k.replace(/\d+$/, '')].length, 2, k); }
});

// ---------- Escuela de golpes y dianas para todos ----------
/** Juega un ejercicio entero golpeando como diga how: (partido) => { f: fuerza, a: puntería, k: botón }. */
function escuela(rule, how, { seed = 5, dice = null } = {}) {
  const r = A.dice('esc' + seed), m = new S.Match({ cast: ['zorro', 'toro'], items: [], home: 1, rule: dice ? { ...rule, dice } : rule, rng: r, ease: .3 }), g = new Bot(0, .72, r), c = new Bot(1, .1, r), ev = [], zonas = [], H = 1 / 120, i = {}; let ball = -1, plan = null, path = null, done = 0, at = 0, q = null;
  for (let n = 0; n < 260 / H && m.phase !== 'end'; n++) {
    const b = m.men[0], now = m.t - m.hitAt - m.pathT; Object.assign(i, { mx: 0, mz: 0, hit: false, lob: false, smash: false, power: false, ax: null }); if (path !== m.path) { path = m.path; plan = null; done = 0; at = 0; q = null; }
    if (m.phase === 'play' && m.last === 1 && now > .2) {
      if (!plan || now > plan.t + .05 || (!plan.mine && now > at)) { plan = g.choose(m, b, null) || { mine: false }; at = now + .15; }
      if (plan.mine) { q = q || how(m); const d = Math.hypot(plan.x - b.x, plan.z - b.z); if (d > .12) { i.mx = (plan.x - b.x) / d * Math.min(1, d / .5); i.mz = (plan.z - b.z) / d * Math.min(1, d / .5); } i.ax = q.a; if (!done && plan.t - now < q.f * S.FULL + .24) { if (b.want && b.charge >= q.f * S.FULL) done = 1; else i[q.k] = true; } }
    } else if (m.phase === 'serve' && m.serverId === 0) { q = q || how(m); i.ax = q.a; if (m.toss < 0) i.hit = m.phaseT > .6 && !(b.want && b.charge >= q.f * S.FULL); else i.hit = m.toss > (q.at || S.TOSS.peak);
    } else if (b.want && q) i.ax = q.a;
    if (m.gym.ball !== ball && m.phase === 'serve') { ball = m.gym.ball; if (m.gym.zone) zonas.push([m.gym.zone.x, m.gym.zone.z]); } m.step(H, [i, c.think(m, H)]); ev.push(...m.events.splice(0).filter((e) => e.type === 'gym'));
  }
  return { m, ev, zonas };
}
const bien = (m) => (m.rule.pack === 'saque' ? { f: (-m.gym.zone.z - 4.9) / 2.9, a: Math.max(-1, Math.min(1, (m.gym.zone.x + 3) / 2.1)) } : { f: m.rule.pack === 'globo' ? (m.gym.zone.z > -5 ? .13 : .85) : .93, a: m.gym.zone ? Math.max(-1, Math.min(1, m.gym.zone.x / (S.W * .87))) : 0, k: m.rule.pack === 'globo' ? 'lob' : m.rule.pack === 'remate' ? 'smash' : 'hit' });

test('escuela: cada ejercicio tiene diez bolas y quien hace bien el golpe saca estrellas', () => {
  assert.deepEqual([0, 4, 5, 7, 9, 10].map(S.drillStars), [0, 0, 1, 2, 3, 3]);
  for (const pack of Object.keys(S.DRILLS)) { const { m, ev } = escuela({ type: 'gym', pack, balls: S.TEN }, bien); assert.equal(m.phase, 'end', pack); assert.equal(ev.length, S.TEN); assert.equal(ev.filter((e) => e.ok).length, m.count); assert.ok(m.count >= 7, `${pack}: ${m.count} (${ev.map((e) => e.why).join()})`); for (const e of ev) { assert.equal(e.k, pack); assert.ok(e.ok || Object.values(TXT).every((x) => x.gymNo[e.why]), e.why); } }
});

test('escuela: si no es el golpe que toca no cuenta, y dice por qué', () => {
  const no = (pack, how, why) => { const { m, ev } = escuela({ type: 'gym', pack, balls: S.TEN }, how); assert.ok(m.count <= 1, `${pack}: ${m.count}`); assert.ok(ev.filter((e) => e.why === why).length >= 6, `${pack}: ${ev.map((e) => e.why).join()}`); };
  no('globo', (m) => ({ ...bien(m), k: 'hit' }), 'boton'); no('fuego', (m) => ({ ...bien(m), f: .35 }), 'weak'); no('saque', (m) => ({ ...bien(m), at: .36 }), 'soon'); no('saque', (m) => ({ ...bien(m), at: .94 }), 'slow');
});

test('dianas de la semana: las mismas bolas para todos, se juegue como se juegue', () => {
  const t = A.prueba(2973, A.RING), o = (who) => A.setup(t, who, 'gorila'); assert.equal(t.dianas, 1); assert.equal(t.mut, ''); assert.equal(o('zorro').cast.length, 2); for (let d = 0; d < 7; d++) assert.equal(A.prueba(2990, d).dianas, d === A.RING ? 1 : 0);
  const a = escuela({ type: 'gym', balls: 15 }, bien, { seed: 1, dice: o('zorro').rule.dice }), b = escuela({ type: 'gym', balls: 15 }, () => ({ f: .3, a: 0, k: 'hit' }), { seed: 2, dice: o('toro').rule.dice }); assert.equal(a.zonas.length, 15); assert.deepEqual(a.zonas, b.zonas); assert.notDeepEqual(a.zonas, escuela({ type: 'gym', balls: 15 }, bien, { dice: A.setup(A.prueba(2974, A.RING), 'zorro', 'gorila').rule.dice }).zonas);
  for (const { id } of S.CAST) assert.notEqual(o(id).cast[0], o(id).cast[1]);
});

// ---------- Partidos sin ayudas y fuerza que se puede rebajar ----------
test('la fuerza sube sola, se puede rebajar y se queda donde la dejas', () => {
  const m = new S.Match({ cast: ['zorro', 'toro'], home: 1, pure: 1, rng: A.dice('f') }), H = 1 / 120, b = m.men[0]; m.phase = 'point'; m.phaseT = 99;
  for (let i = 0; i < 96; i++) m.step(H, [{ hit: true }, {}]); assert.ok(Math.abs(m.force(b) - 1) < .03, `${m.force(b)}`); const at = (f, n) => { for (let i = 0; i < n; i++) m.step(H, [{ hit: true, ch: f * S.FULL, flat: 1 }, {}]); return m.force(b); };
  assert.ok(Math.abs(at(.4, 60) - .4) < .001); assert.equal(b.flat, true); assert.ok(at(.4, 1) < m.sweet(b)); m.step(H, [{}, {}]); assert.ok(Math.abs(m.force(b) - .4) < .02); // al soltar sale con esa
  const largo = (f) => { b.want = 'hit'; b.wantT = 0; b.charge = f * S.FULL; b.x = 0; b.z = 8; return -m.shot(b).z; }; assert.ok(largo(.2) < largo(.6) && largo(.6) < largo(1) && largo(1) < S.L);
});

test('en un partido nadie apunta por ti ni te tira a por la bola; en el tutorial sí hay ayuda y al final se quita', () => {
  const go = (pure, mx) => { const m = new S.Match({ cast: ['zorro', 'toro'], home: 1, pure, rng: A.dice('g') }), b = m.men[0], c = m.men[1]; m.phase = 'play'; c.x = 4; b.ax = null; b.want = 'hit'; const aim = m.aimX(b); let dive = 0; b.x = 0; b.z = 8; m.last = 1; m.bounces = 1; m.serve = false; m.ball.p = [2.4, 1.1, 6.9]; m.ball.v = [0, -1.5, 5]; m.hitAt = m.t; m.redo(); b.prev.hit = true; b.charge = 1; for (let i = 0; i < 60 && m.phase === 'play'; i++) { m.step(1 / 120, [{ hit: true, mx, mz: 0 }, {}]); for (const e of m.events) if (e.type === 'dive' && !e.id) dive++; m.events.length = 0; } return { aim, dive }; };
  assert.ok(go(0, 0).aim < 0); assert.equal(Math.abs(go(1, 0).aim), 0); assert.equal(go(0, 0).dive, 1); assert.equal(go(1, 0).dive, 0); assert.equal(go(1, 1).dive, 1);
  assert.equal(S.LESSON.at(-1).k, 'run'); const m = new S.Match({ cast: ['zorro', 'gorila'], home: 1, items: [], rng: A.dice('h'), rule: { type: 'gym', steps: S.LESSON, to: 11 } }); assert.equal(m.pure, 0); m.gym.i = S.LESSON.length - 1; m.feed(); assert.equal(m.pure, 1); assert.ok(Math.abs(m.gym.x) > 2.5);
});

test('saque en dos toques: uno bota y otro golpea; arriba sale fuerte, y pronto o tarde, flojo', () => {
  /** Saca una persona: un toque corto para botar y otro en el momento at (0: no pulsa), apuntando a ax con la bola en el aire. largo: no suelta el primer toque hasta el momento at. */
  const saca = (at, { cast = ['zorro', 'toro'], ax = .4, largo = false, k = 'hit' } = {}) => { const m = new S.Match({ cast, home: cast.length / 2, pure: 1, items: [], rng: seeded(4) }), out = []; let n = 0, top = 0, bota = 0; m.sv = 0; for (let i = 0; i < 7 / H && m.phase === 'serve' && !n; i++) { const b = m.men[0], x = b.x; m.step(H, [{ mx: m.toss >= 0 ? 1 : 0, mz: 0, ax: m.toss > .3 ? ax : 0, [k]: m.toss < 0 ? m.phaseT > .6 && m.phaseT < .7 : largo ? m.toss < at : at > 0 && m.toss >= at && m.toss < at + .05 }]); if (m.toss >= 0) { top = Math.max(top, m.ball.p[1]); assert.equal(b.x, x, 'con la bola en el aire no se mueve'); } for (const e of m.events.splice(0)) { out.push(e); if (e.type === 'drop') n++; if (e.type === 'toss') bota++; } } return { m, out, top, bota, hit: out.find((e) => e.type === 'hit') }; };
  const { peak } = S.TOSS, bien = saca(peak), casi = saca(peak + .085), pronto = saca(.4), tarde = saca(.95), nada = saca(0);
  assert.ok(bien.hit.perfect && bien.hit.sv === 0 && bien.bota === 1); assert.ok(bien.top > .95 && bien.top < 1.1); assert.ok(casi.hit.sv === 0 && !casi.hit.perfect && casi.hit.v < bien.hit.v); assert.ok(pronto.hit.sv < 0 && tarde.hit.sv > 0 && !pronto.hit.perfect && !tarde.hit.perfect); assert.ok(bien.hit.v > pronto.hit.v + 1 && bien.hit.v > tarde.hit.v + 1);
  // Si no se golpea, sigue botando; al tercer bote vuelve a la mano sin perder el punto.
  assert.equal(nada.hit, undefined); assert.equal(nada.bota, S.TOSS.max); assert.equal(nada.m.phase, 'serve'); assert.equal(nada.m.toss, -1);
  // También vale mantener y soltar arriba; y se puede dirigir con la bola ya en el aire.
  const una = saca(peak, { largo: true }), dr = saca(peak, { ax: 1 }).m, iz = saca(peak, { ax: -1 }).m; assert.ok(una.hit.perfect && una.bota === 1); assert.ok(dr.path.land.p[0] > iz.path.land.p[0] + 2.5, `${dr.path.land.p} ${iz.path.land.p}`);
  // Todos los saques caen en el cuadro, apuntando a cualquier lado y en cualquier momento.
  for (const ax of [-1, 0, 1]) for (const k of ['hit', 'lob']) for (const at of [.34, .5, peak, .8, 1]) for (const cast of [['zorro', 'toro'], ['gorila', 'rana', 'toro', 'lobo']]) { const { m, hit } = saca(at, { cast, ax, k }); assert.ok(hit, `${ax} ${at}`); const l = m.path.land.p; assert.ok(l[2] < 0 && l[2] > -S.SERV && l[0] * m.boxX > 0, `${ax} ${at} ${l}`); }
  // Quien juega desde fuera dice cuándo la vio arriba; y quien no hace nada acaba sacando flojo.
  const m = new S.Match({ cast: ['zorro', 'toro'], home: 1, items: [], rng: seeded(4) }); let hit = null; for (let i = 0; i < 4 / H && !hit; i++) { m.step(H, [{ mx: 0, mz: 0, ax: 0, hit: m.toss < 0 ? m.phaseT > .6 && m.phaseT < .7 : m.toss > .85, st: m.toss > .85 ? peak : 0 }]); hit = m.events.splice(0).find((e) => e.type === 'hit'); } assert.equal(hit.sv, 0);
  const z = new S.Match({ cast: ['zorro', 'toro'], home: 1, items: [], rng: seeded(4) }); const ev = run(z, 9.5, [{}, {}]).find((e) => e.type === 'hit'); assert.ok(ev && ev.sv === undefined);
});

test('saque ganador: cuenta si no lo tocan o si la devolución se falla, y el cortado bota más bajo', () => {
  const go = (last, rally, team) => { const m = new S.Match({ cast: FOUR, rng: seeded(2), rule: { type: 'points', to: 5 }, items: [] }); Object.assign(m, { phase: 'play', last: last < 2 ? 0 : 1, lastId: last, rally, hitAt: 0 }); m.point(team, 'double'); return [m.events.find((e) => e.type === 'point').ace, m.men[0].stats.ace | 0]; };
  assert.equal(new S.Match({ cast: FOUR }).serverId, 0); assert.deepEqual(go(0, 1, 0), [1, 1]); assert.deepEqual(go(2, 2, 0), [1, 1]); assert.deepEqual(go(0, 3, 0), [0, 0]); assert.deepEqual(go(0, 1, 1), [0, 0]); assert.deepEqual(go(2, 2, 1), [0, 0]);
  const bote = (k) => { const m = new S.Match({ cast: ['zorro', 'toro'], home: 1, items: [], rng: seeded(4), pure: 1 }); let top = 0, dos = false; for (let i = 0; i < 6 / H && m.bounces < 2 && m.phase !== 'point'; i++) { const inp = { mx: 0, mz: 0, ax: 0 }; inp[k] = m.toss < 0 ? m.phaseT > .6 && m.men[0].charge < .74 : m.toss >= S.TOSS.peak; m.step(H, [inp]); if (m.phase === 'play' && m.bounces === 1) { dos = true; top = Math.max(top, m.ball.p[1]); } } assert.ok(dos); return top; }; assert.ok(bote('lob') < bote('hit') * .75, `${bote('lob')} ${bote('hit')}`);
});

// ---------- Copa del día y rivales que vuelven ----------
import * as K from '../juegos/palazoo/src/copa.mjs';
import { conocidos, apuntaRival, vuelve, rivales as sacaRivales } from '../juegos/palazoo/src/gente.mjs';
test('copa del día: mismo cuadro para todos ese día, y los cruces casan de cuartos a la final', () => {
  const a = K.cuadro('2026-12-25', 0), b = K.cuadro('2026-12-25', 900), names = (q) => q.teams.slice(1).map((t) => [t.n, t.w]); assert.deepEqual(names(a), names(b)); assert.deepEqual(a.rondas, b.rondas); assert.notDeepEqual(names(a), names(K.cuadro('2026-12-26', 0)));
  const campeones = new Set(); for (let d = 1; d <= 28; d++) { const q = K.cuadro(`2027-02-${String(d).padStart(2, '0')}`, 300, ['Finn']); assert.deepEqual(q.rondas.map((l) => l.length), [4, 2, 1]); assert.equal(new Set(q.teams.slice(1).flatMap((t) => t.n)).size, 14); for (const t of q.teams.slice(1)) { assert.notEqual(t.w[0], t.w[1]); assert.ok(!t.n.includes('Finn')); assert.equal(t.c.length, 2); assert.deepEqual(t.c.map((c) => c.w), t.w); }
    const [r1, r2, r3] = q.rondas; assert.equal(r2[0].b, r1[1].g); assert.deepEqual([r2[1].a, r2[1].b], [r1[2].g, r1[3].g]); assert.equal(r3[0].b, r2[1].g); for (const m of [...r1, ...r2, ...r3]) if (m.a) { assert.ok(m.g === m.a || m.g === m.b); assert.ok(m.s >= 0 && m.s < K.PUNTOS); } else assert.ok(m.b); campeones.add(r3[0].b); } assert.ok(campeones.size > 2);
  for (const cup of [0, 300, 1400, 5000]) { assert.ok(K.nivel(cup, 0) <= K.nivel(cup, 1) && K.nivel(cup, 1) <= K.nivel(cup, 2) && K.nivel(cup, 2) <= .98); }
});
test('copa del día: premio una vez al día, si se pierde se vuelve a cuartos y al día siguiente hay otra', () => {
  const c = K.hoy(null, '2026-12-25'); assert.deepEqual(K.apunta(c, true, [5, 2]), { coins: 10, copa: false }); assert.deepEqual(K.apunta(c, false, [3, 5]), { coins: 0, copa: false }); assert.equal(c.out, 1); K.deCero(c); assert.deepEqual([c.i, c.out, c.s.length, c.n], [0, 0, 0, 0]);
  const g = [1, 2, 3].map(() => K.apunta(c, true, [5, 1])); assert.ok(g[2].copa && g[2].coins === 60); assert.deepEqual([c.i, c.n, c.got], [3, 1, 1]); K.deCero(c); const h = [1, 2, 3].map(() => K.apunta(c, true, [5, 1]).coins); assert.deepEqual(h, [0, 0, 0]); assert.equal(c.n, 1, 'la segunda copa del mismo día no suma');
  assert.deepEqual(K.hoy(c, '2026-12-25'), c); assert.deepEqual(K.hoy(c, '2026-12-26'), { d: '2026-12-26', i: 0, s: [], out: 0, got: 0, n: 1 }); assert.equal(K.hoy({ d: 'x', i: 99, s: 'roto', n: -4 }, 'x').i, 3); assert.deepEqual(K.hoy({ d: 'x', s: 'roto', n: -4 }, 'x').s, []);
});
test('los rivales de la Liga se acuerdan de ti y vuelven a por la revancha', () => {
  const r = seeded(8), f = sacaRivales(2, { cup: 200, r }); let l = apuntaRival([], f, true); assert.deepEqual(l.map((c) => [c.g, c.u]), [[[1, 0], 1], [[1, 0], 1]]); l = apuntaRival(l, [f[0]], false); assert.deepEqual([l[0].n, l[0].g, l[0].u, l.length], [f[0].n, [1, 1], 0, 2]); assert.deepEqual(conocidos(JSON.parse(JSON.stringify(l))), l); assert.deepEqual(conocidos([null, { n: '<b>', w: 'zorro', g: [1, 1] }, { n: 'Finn', w: 'dragón', g: [1, 1] }, 3]), []);
  assert.equal(vuelve(l, { cup: 200, r, p: 0 }), null); assert.equal(vuelve(l, { cup: 200, r, p: 1, skip: f.map((c) => c.w) }), null); assert.equal(vuelve(l, { cup: 2000, r, p: 1 }), null, 'los de otro nivel ya no'); assert.equal(vuelve(l, { cup: 200, r, p: 1 }).n, f[0].n, 'quien te acaba de ganar repite; a quien acabas de ganar, no');
  for (let i = 0; i < 30; i++) l = apuntaRival(l, sacaRivales(2, { cup: 200, r }), i % 2); assert.ok(l.length <= 14); assert.equal(new Set(l.map((c) => c.n)).size, l.length);
});

// ---------- Regalo de cada día ----------
import * as Reg from '../juegos/palazoo/src/regalo.mjs';
test('regalo diario: uno al día, sube toda la semana, saltarse un día no quita nada y al séptimo llega la pala', () => {
  const o = Reg.revisa(null); assert.deepEqual(o, { d: '', n: 0 }); assert.equal(Reg.toca(o, '2026-12-25', 0), false, 'quien acaba de llegar juega antes'); assert.ok(Reg.toca(o, '2026-12-25', 1));
  const got = []; for (const d of [1, 2, 3, 5, 9, 10, 30]) { const day = `2027-01-${String(d).padStart(2, '0')}`; assert.ok(Reg.toca(o, day, 4)); const r = Reg.cobra(o, day); got.push(r.coins); assert.equal(r.pala, got.length === 7); assert.equal(Reg.toca(o, day, 4), false); } assert.deepEqual(got, Reg.SEMANA); assert.ok(got.every((v, i) => !i || v > got[i - 1]));
  assert.equal(Reg.casilla(o), 0); assert.deepEqual(Reg.cobra(o, '2027-02-01'), { coins: 20, i: 0, pala: false }); assert.deepEqual(Reg.revisa({ d: 7, n: -3 }), { d: '', n: 0 }); assert.deepEqual(Reg.revisa(JSON.parse(JSON.stringify(o))), o);
});

// ---------- Botón de remate ----------
/** Una bola que cae desde alto sobre quien juega, con el botón key. */
function caer(key, { y = 3.4, x = 0, pure = 1, f = .7, mx = 0, vy = 0 } = {}) {
  const m = new S.Match({ cast: ['zorro', 'toro'], home: 1, pure, items: [], rng: seeded(3) }), b = m.men[0], out = []; m.phase = 'play'; m.last = 1; m.lastId = 1; m.serve = false; m.bounces = 0; Object.assign(b, { x: 0, z: 5 }); m.men[1].z = -11; m.ball.held = 0; m.ball.p = [x, y, 2.2]; m.ball.v = [0, vy, 5]; m.hitAt = m.t; m.redo(); let jump = 0;
  for (let i = 0; i < 1.6 / H && !out.length && m.phase === 'play'; i++) { m.step(H, [{ [key]: b.charge < f * S.FULL || !b.want, mx, mz: 0, ax: .3 }, {}]); for (const e of m.events.splice(0)) { if (e.type === 'jump' && !e.id) jump++; if (e.type === 'hit' && !e.id) out.push(e); } } return { m, b, hit: out[0], jump, y: out[0] && out[0].p[1] };
}
test('remate: es un botón aparte, salta a por la bola alta y va más fuerte que Golpe', () => {
  const r = caer('smash'), g = caer('hit'); assert.ok(r.hit && /smash|kick/.test(r.hit.kind), r.hit && r.hit.kind); assert.equal(r.jump, 1); assert.ok(r.y > 1.95); assert.equal(g.jump, 0, 'con Golpe no salta solo'); assert.ok(g.hit && !/smash|kick/.test(g.hit.kind), g.hit && g.hit.kind); assert.ok(r.hit.v > g.hit.v * 1.15, `${r.hit.v} ${g.hit.v}`); assert.equal(r.b.stats.smash, 1); assert.equal(g.b.stats.smash, 0);
});
test('remate con la bola baja: dejada en la pista y, pegado al cristal, contra tu propia pared', () => {
  const l = caer('smash', { y: 1.5, vy: 1.4 }); assert.equal(l.hit.kind, 'drop'); assert.ok(!l.hit.perfect); assert.equal(l.b.stats.smash, 0);
  // Desde muchos sitios del fondo: la bola va a tu cristal, pasa la red y bota en el campo rival
  const r = seeded(5); for (let k = 0; k < 60; k++) {
    const m = new S.Match({ cast: ['zorro', 'toro'], home: 1, pure: 1, items: [], rng: r }), b = m.men[0]; m.phase = 'play'; m.last = 1; m.lastId = 1; m.serve = false; m.bounces = 1; Object.assign(b, { x: (r() - .5) * 9, z: S.GLASS + .2 + r() * 2.4 }); m.men[1].z = -11; Object.assign(m.ball, { p: [b.x + .5, .5 + r() * 1.2, b.z - .2], v: [0, 1, 1], held: 0, n: 1 }); m.hitAt = m.t; m.redo(); const ev = [];
    for (let i = 0; i < 4 / H && !ev.some((e) => e.type === 'bounce'); i++) { m.step(H, [{ smash: i < 30 + r() * 60, ax: r() * 2 - 1 }, {}]); ev.push(...m.events.splice(0)); }
    const h = ev.find((e) => e.type === 'hit'), n = ev.findIndex((e) => e.type === 'hit'), w = ev.findIndex((e, i) => i > n && e.type === 'wall'), o = ev.find((e) => e.type === 'bounce'); assert.equal(h && h.kind, 'pared', JSON.stringify(ev)); assert.ok(w > 0 && ev[w].p[2] > 12, 'toca su cristal'); assert.ok(o && o.side === 1, 'bota en el otro campo'); assert.ok(!ev.some((e) => e.type === 'point'));
  }
});
test('un golpe se cambia por otro sin soltar y conserva la fuerza', () => {
  const m = new S.Match({ cast: ['zorro', 'toro'], home: 1, pure: 1, items: [], rng: seeded(3) }), b = m.men[0]; m.phase = 'play'; m.last = 1; m.ball.held = 0; m.ball.p = [0, 3, -9]; m.ball.v = [0, 0, 0]; m.redo(); for (let i = 0; i < 60; i++) { m.ball.p = [0, 3, -9]; m.ball.v = [0, 0, 0]; m.step(H, [{ hit: true }, {}]); } const c = b.charge; assert.ok(c > .4); m.step(H, [{ lob: true }, {}]); assert.equal(b.want, 'lob'); assert.ok(b.charge >= c); m.step(H, [{}, {}]); m.step(H, [{}, {}]); m.step(H, [{ hit: true }, {}]); assert.ok(b.charge < .05, 'si se suelta y se vuelve a pulsar, empieza de cero');
});
/** Una bola que ya ha botado en el campo de quien juega y se va por el lado sx. */
function salida(o = {}, sx = 1) {
  const m = new S.Match({ cast: FOUR, pure: 1, items: [], rng: seeded(8), rule: { type: 'points', to: 9 }, ...o }); m.phase = 'play'; m.last = 1; m.lastId = 2; m.serve = false; m.rally = 4; m.bounces = 1; Object.assign(m.ball, { p: [sx * 5.8, 3.7, 6], v: [sx * 8, 4, 4], held: 0, n: 1 }); Object.assign(m.men[0], { x: sx * 3, z: 7 }); m.men[1].x = -sx * 3; m.hitAt = m.t; m.redo(); return m;
}
test('la bola que bota y sale por un lado sigue viva: se sale por la puerta y se devuelve', () => {
  for (const sx of [1, -1]) {
    let m = salida({}, sx), ev = []; for (let i = 0; i < 4 / H && m.phase === 'play'; i++) { m.step(H, [{}, {}, {}, {}]); ev.push(...m.events.splice(0)); } assert.ok(ev.some((e) => e.type === 'fuera' && e.team === 0)); const p = ev.find((e) => e.type === 'point'); assert.equal(p.team, 1, 'si nadie sale, el punto es de quien remató'); assert.equal(p.why, 'over');
    m = salida({}, sx); ev = []; const b = m.men[0]; let paso = null, x0 = b.x; for (let i = 0; i < 6 / H && m.phase === 'play' && !ev.some((e) => e.type === 'bounce'); i++) { const f = Math.abs(b.x) > S.W; m.step(H, [{ mx: f && Math.abs(b.x) > Math.abs(m.ball.p[0]) ? 0 : sx, mz: f ? Math.sign(m.ball.p[2] - b.z) * .8 : 0, hit: f && m.ball.p[1] < 3 }, {}, {}, {}]); if (Math.abs(x0) <= S.W && Math.abs(b.x) > S.W) paso = b.z; x0 = b.x; ev.push(...m.events.splice(0)); }
    assert.ok(paso !== null && paso >= S.DOOR[0] - .01 && paso <= S.DOOR[1] + .01, `sale por la puerta: ${paso}`); const h = ev.find((e) => e.type === 'hit' && !e.id); assert.equal(h && h.kind, 'fuera'); assert.equal(ev.find((e) => e.type === 'bounce').side, 1, 'cae en el campo rival'); assert.ok(m.phase === 'play');
    for (let i = 0; i < 4 / H && Math.abs(b.x) > S.W; i++) { m.phase = 'play'; m.phaseT = 9; m.ball.p = [0, 5, -8]; m.ball.v = [0, 0, 0]; m.hitAt = m.t; m.step(H, [{ mx: -sx, mz: 0 }, {}, {}, {}]); } assert.ok(Math.abs(b.x) < S.W, 'y se vuelve a entrar');
  }
  const c = salida({ cerrada: 1 }), ev = []; for (let i = 0; i < 2 / H && c.phase === 'play'; i++) { c.step(H, [{}, {}, {}, {}]); ev.push(...c.events.splice(0)); } assert.ok(!ev.some((e) => e.type === 'fuera'), 'en el metro no se sale'); assert.ok(ev.some((e) => e.type === 'point' && e.team === 1));
  const n = new S.Match({ cast: FOUR, pure: 1, items: [], rng: seeded(8) }); n.phase = 'play'; n.last = 1; n.ball.held = 0; n.ball.p = [0, 5, -8]; n.redo(); n.men[0].x = 5; n.men[0].z = 3; for (let i = 0; i < 1 / H; i++) { n.ball.p = [0, 5, -8]; n.ball.v = [0, 0, 0]; n.hitAt = n.t; n.step(H, [{ mx: 1 }, {}, {}, {}]); } assert.ok(n.men[0].x < S.W, 'sin bola fuera la puerta no deja salir');
});
test('los rivales buenos sacan bolas por el lado, salen a por ellas y juegan contra su pared', () => {
  let fuera = 0, salva = 0, pared = 0; for (let k = 1; k < 7; k++) { const r = seeded(k * 13), m = new S.Match({ cast: FOUR, rng: r, rule: { type: 'points', to: 9 }, pure: 1 }), B = m.men.map((b) => new Bot(b.id, .7, r)); for (let i = 0; i < 200 / H && !m.over; i++) { m.step(H, B.map((b) => b.think(m, H))); for (const e of m.events.splice(0)) { if (e.type === 'fuera') fuera++; if (e.type === 'hit' && e.kind === 'fuera') salva++; if (e.type === 'hit' && e.kind === 'pared') pared++; } for (const b of m.men) assert.ok(Math.abs(b.x) <= S.W + S.OUTW && Math.abs(b.z) < S.L); } } assert.ok(fuera >= 4 && salva >= 1 && salva < fuera && pared >= 4, JSON.stringify({ fuera, salva, pared }));
});
test('remate: viaja por la red y lo ve quien juega contigo', () => {
  const o = E.read({ ...E.press({ mx: 0, mz: 0, smash: true, ax: .2 }, 1, 1), at: performance.now() }); assert.equal(o.smash, true); assert.equal(o.hit, false); const m = new S.Match({ cast: FOUR, items: [], rng: seeded(2) }), c = new S.Match({ cast: FOUR, items: [], rng: seeded(2) }); m.men[2].want = 'smash'; const s = E.turn(E.pack(m), 2); E.put(c, s, s, 0); assert.equal(c.men[0].want, 'smash');
});

test('la pareja hace caso: a la red o atrás, y a su aire si no se le pide nada', () => {
  const lejos = (ord) => {
    const r = seeded(77), m = new S.Match({ cast: ['zorro', 'lobo', 'rana', 'toro'], rng: r }), bots = m.men.map((b) => new Bot(b.id, .6, r)); bots[1].ord = ord; let t = 0, z = 0, n = 0;
    while (t < 90 && m.phase !== 'end') { m.step(H, bots.map((b) => b.think(m, H))); m.events.length = 0; t += H; if (m.phase === 'play' && m.rally > 2) { z += Math.abs(m.men[1].z); n++; } } assert.ok(n > 500); return z / n;
  };
  const red = lejos(1), libre = lejos(0), atras = lejos(-1); assert.ok(red < 5 && atras > 7.4 && red < libre && libre < atras, `${red.toFixed(1)} ${libre.toFixed(1)} ${atras.toFixed(1)}`);
});

test('cada personaje tiene su manera de correr, de esperar, de celebrar y de enfadarse', async () => {
  const { ESTILO, FIESTA, ENFADO, ESPERA } = await import('../juegos/palazoo/src/gestos.js'), src = readFileSync(new URL('../juegos/palazoo/src/anima.js', import.meta.url), 'utf8') + readFileSync(new URL('../juegos/palazoo/src/gestos.js', import.meta.url), 'utf8'), poses = new Set([...src.matchAll(/(\w+)(?::| =) P\(/g)].map((m) => m[1])), kinds = S.CAST.map((c) => c.id), seen = new Set();
  for (const k of kinds) {
    assert.ok(ESTILO[k], k); for (const [t, set] of [['fiesta', FIESTA], ['enfado', ENFADO]]) { assert.equal(set[k].length, 2); for (const f of set[k]) for (let u = 0; u < 2.4; u += .05) { const o = f(u); assert.ok(poses.has(o.p), `${k} ${t} ${o.p}`); for (const v of Object.values(o)) if (typeof v === 'number') assert.ok(Number.isFinite(v)); assert.ok((o.y || 0) >= -.001 && (o.y || 0) < 1.4); } assert.ok(!seen.has(set[k]), k); seen.add(set[k]); }
    for (const g of ESPERA[k]) for (let u = 0; u <= 1; u += .1) { const o = g.f(u); assert.ok(!o.p || poses.has(o.p), `${k} ${o.p}`); }
  }
  assert.equal(new Set(kinds.map((k) => JSON.stringify(ESTILO[k]))).size, 12, 'ninguno corre igual que otro');
});

import * as Q from '../juegos/palazoo/src/misiones.mjs';
import { mejor, une } from '../juegos/palazoo/src/guardado.mjs';
test('primera vez: se elige entre tres, otro es la pareja y el tercero, el rival que se une al pasar el nivel 3', () => {
  for (const k of Q.INI) { const p = Q.PAREJA[k], r = Q.rivalDe(k); assert.deepEqual([k, p, r].sort(), [...Q.INI].sort()); assert.equal(Q.unido(k, []), false); assert.equal(Q.unido(k, [1, 1, 1]), true);
    for (const i of [0, 2]) { const o = N.setup(N.levelAt(i), k, p, POOL, r); assert.equal(o.cast[2], r, `rival del nivel ${i + 1}`); assert.equal(new Set(o.cast).size, o.cast.length); } assert.ok(!N.setup(N.levelAt(5), k, p, POOL, r).cast.includes(r), 'en el jefe no sale'); }
  assert.equal(Q.rivalDe(''), ''); assert.equal(Q.unido('', []), true, 'quien ya jugaba conserva a los tres'); const vacia = { ini: '', games: 0, st: [], tips: {} }; assert.equal(Q.nuevo(vacia), true); for (const o of [{ ini: 'rana' }, { games: 2 }, { st: [0, 1] }, { tips: { gym: 1 } }]) assert.equal(Q.nuevo({ ...vacia, ...o }), false);
  for (const l of Object.values(TXT)) { assert.deepEqual(Object.keys(l.ini.k).sort(), [...Q.INI].sort()); for (const id of ['hCup', 'hLiga', 'hNet', 'hAmi', 'hQuick', 'hGym', 'hDay']) assert.ok(l.que[id].length > 10 && l.que[id].length < 130, id); }
});
test('misiones: tres por personaje, avanzan, pagan una vez y las tres dan el color Cromo', () => {
  assert.deepEqual(Object.keys(Q.MIS).sort(), [...POOL].sort()); for (const [k, o] of Object.entries(Q.MIS)) { assert.equal(Object.keys(o).length, 3, k); for (const id of Object.keys(o)) for (const l of Object.values(TXT)) assert.match((l.mis[id] || l.reto[id])(12), /12/, id); }
  const m = Q.limpia({ zorro: [3, 'x', 1e9], otro: [1], gorila: 7 }); assert.deepEqual(m.zorro, [3, 0, Q.MIS.zorro.win]); assert.deepEqual(m.gorila, [0, 0, 0]); assert.equal(Object.keys(m).length, 12); assert.deepEqual(Q.limpia(m), m); assert.equal(Q.hechas(m, 'zorro'), 1);
  let r = Q.suma(m, 'zorro', { edge: 5, win: 1 }); assert.deepEqual(r, { moved: [{ id: 'edge', n: 8, goal: 25, done: false }], coins: 0, all: false }); r = Q.suma(m, 'zorro', { edge: 99, powpt: 99 }); assert.equal(r.coins, 2 * Q.PAGA); assert.equal(r.all, true); assert.equal(Q.hechas(m, 'zorro'), 3); assert.deepEqual(Q.suma(m, 'zorro', { edge: 9, win: 1 }), { moved: [], coins: 0, all: false }); assert.deepEqual(m.rana, [0, 0, 0], 'las de los demás no se tocan');
});
test('partida guardada: entre la del portal y la del aparato gana la que lleva más jugado', () => {
  const a = JSON.stringify({ games: 4, st: [3, 2] }), b = JSON.stringify({ games: 4, st: [3, 3] }); assert.equal(mejor(a, b), b); assert.equal(mejor(b, a), b); assert.equal(mejor(a, ''), a); assert.equal(mejor(null, a), a); assert.equal(mejor('{roto', a), a); assert.equal(mejor(null, ''), ''); assert.equal(mejor('[]', '3'), '[]');
});
test('partida guardada: al entrar en una cuenta o jugar en dos pestañas no se pierde nada de ninguna de las dos', () => {
  const J = JSON.stringify, P = (o) => ({ v: 2, lang: 'es', who: 'zorro', games: 5, st: [3, 2], open: 0, coins: 50, cup: 0, xp: { zorro: 40 }, hats: [], tips: { gym: 1 }, seen: ['intro'], ami: { id: 'a' }, copa: { d: '2026-12-29', i: 1, n: 0 }, sea: { m: 5, p: 3, got: [] }, ...o });
  const inv = P({ cup: 32, run: 1, wins: 3, xp: { zorro: 90, rana: 5 }, hats: ['gorro'], tips: { gym: 1, live: 1 }, ami: { id: 'b' }, lang: 'en' }), cta = P({ games: 25, st: [3, 1, 2], open: 1, coins: 400, hats: ['banda'], copa: { d: '2026-12-28', i: 3, n: 2 }, sea: { m: 5, p: 9, got: ['trail:jade'] } });
  for (const [a, b] of [[inv, cta], [cta, inv]]) { const u = JSON.parse(une(J(a), J(b))); assert.equal(u.cup, 32, 'los trofeos ganados antes de entrar en la cuenta siguen'); assert.deepEqual(u.st, [3, 2, 2]); assert.deepEqual(u.xp, { zorro: 90, rana: 5 }); assert.deepEqual([...u.hats].sort(), ['banda', 'gorro']); assert.equal(u.coins, 400); assert.equal(u.open, 1); assert.equal(u.games, 25); assert.equal(u.lang, 'es', 'los ajustes, de la que lleva más jugado'); assert.equal(u.tips.live, 0, 'un partido en línea a medias de la otra no cuenta como derrota'); assert.deepEqual(u.copa, { d: '2026-12-29', i: 1, n: 2 }); assert.deepEqual(u.sea, { m: 5, p: 9, got: ['trail:jade'] }); assert.equal(u.ami.id, 'a'); }
  const antes = P({ games: 9, cup: 60, coins: 300 }), luego = P({ games: 10, cup: 54, coins: 20, hats: ['gorro'] }); for (const [a, b] of [[antes, luego], [luego, antes]]) { const u = JSON.parse(une(J(a), J(b))); assert.equal(u.cup, 54, 'la misma partida más tarde: perder trofeos o gastar monedas vale'); assert.equal(u.coins, 20); assert.deepEqual(u.hats, ['gorro']); }
  const u = JSON.parse(une(J(P({ games: 5 })), J(P({ games: 5, cup: 32 })), true)); assert.equal(u.cup, 32, 'dos pestañas a la vez: vale lo mejor'); assert.equal(une(J(inv), null), J(inv)); assert.equal(une('', J(inv)), J(inv)); assert.equal(une(null, ''), ''); assert.equal(une('{roto', J(inv)), J(inv)); assert.equal(une(J(inv), J(inv)), J(inv));
});
/** Partido con una regla concreta y ya en juego. */
const regla = (rule, cast = FOUR) => new S.Match({ cast, rule, rng: seeded(3) }), juega = (m, last = 0) => { Object.assign(m, { phase: 'play', last, lastId: last ? 2 : 0, bounces: 0, rally: 1, serve: false, hitAt: m.t }); Object.assign(m.ball, { held: 0, team: last }); };
test('pintar el campo, racha y golpes perfectos: se cuentan y se ganan', () => {
  let m = regla({ type: 'paint', to: 2, time: 60 }); const bota = (x, z) => { juega(m); m.ball.p = [x, .15, z]; m.ball.v = [0, -4, 0]; run(m, .05); }; bota(-3, -4); assert.equal(m.count, 1); bota(-3.1, -4); assert.equal(m.count, 1, 'la misma casilla cuenta una vez'); juega(m, 0); m.point(1, 'net'); assert.equal(m.count, 0, 'perder el punto borra una'); bota(-3, -4); bota(3, -8); assert.equal(m.count, 2); assert.ok(m.over && m.win === 0);
  m = regla({ type: 'streak', to: 3, time: 90 }); for (const t of [0, 0, 1]) { juega(m, 0); m.point(t, 'double'); } assert.equal(m.count, 0, 'un punto perdido y se vuelve a empezar'); for (let i = 0; i < 3; i++) { assert.ok(!m.over); juega(m, 0); m.point(0, 'double'); } assert.ok(m.over && m.win === 0);
  m = regla({ type: 'perf', to: 2, time: 80 }); for (const [ok, n] of [[true, 1], [false, 1], [true, 2]]) { juega(m, 1); m.launch(m.men[0], [0, 5, -9], [.7, .8], 'drive', '', ok, 1); assert.equal(m.count, n); } assert.ok(m.over && m.win === 0);
});
test('poderes nuevos: el remolino arrastra, el caparazón salva un punto, la bola de la hiena tuerce y la bandada deja bolas falsas', () => {
  let m = live(['tiburon', 'toro', 'gorila', 'rana'], 0); m.men[0].energy = 100; m.power(m.men[0]); m.ball.p = [0, 6, -2]; m.ball.v = [0, 3, 0]; const f = m.fx.find((k) => k.type === 'vortex'), b = m.men[2]; b.x = f.x + 4; b.z = f.z; const d = () => Math.hypot(b.x - f.x, b.z - f.z), d0 = d(); run(m, .5); assert.ok(d() < d0 - .3, `arrastra a quien está cerca: ${d0} -> ${d()}`);
  m = live(['cocodrilo', 'toro', 'gorila', 'rana'], 1); m.men[0].energy = 100; m.power(m.men[0]); m.bounces = 1; m.ball.p = [0, .2, 6]; m.ball.v = [0, -4, 1]; const ev = run(m, .1); assert.ok(ev.some((e) => e.type === 'shell'), 'devuelve la bola que iba a botar dos veces'); assert.ok(!ev.some((e) => e.type === 'point')); assert.equal(m.fx.filter((k) => k.type === 'shell').length, 0, 'y se gasta'); assert.ok(m.ball.v[2] < 0);
  m = live(['hiena', 'toro', 'gorila', 'rana'], 0); m.ball.p = [2, 1.6, 0]; m.ball.v = [3, 2, -9]; m.ball.pow = 'hiena'; run(m, .15); assert.ok(m.ball.cut && m.ball.v[0] < 0, 'cambia de lado al pasar la red');
  m = live(['cuervo', 'toro', 'gorila', 'rana'], 0); m.flock([0, 1, 6], 0, -8, 1, .3); const deco = m.fx.filter((k) => k.type === 'deco'); assert.equal(deco.length, 2); assert.equal(new Set(deco.map((k) => Math.sign(k.vx))).size, 2, 'una a cada lado');
});

// ---------- Premios: botes, logros, eventos y mejoras ----------
import * as BO from '../juegos/palazoo/src/cofres.mjs';
import * as LO from '../juegos/palazoo/src/logros.mjs';
import * as EV from '../juegos/palazoo/src/eventos.mjs';
const azar = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
test('botes: el primero llega con la primera victoria y luego uno cada tres; nunca sale algo repetido y se acaban todas las cosas', () => {
  const b = BO.limpiaBotes(null); assert.deepEqual([BO.gana(b), BO.gana(b), BO.gana(b), BO.gana(b)], [true, false, false, true]); assert.equal(BO.cuantos(b), 2); const r = azar(7), tiene = new Set(); let n = 0, abiertos = 0;
  for (; abiertos < 400 && tiene.size < BO.COSAS.length; abiertos++) { const t = BO.TIPOS[abiertos % 3]; BO.suma(b, t); for (const c of BO.abre(b, t, { tiene, gente: ['zorro'], r })) { if (c.k === 'cosa') { assert.ok(!tiene.has(`${c.t}:${c.id}`)); tiene.add(`${c.t}:${c.id}`); n++; } else assert.ok(c.n > 0); } }
  assert.equal(n, BO.COSAS.length); assert.ok(abiertos < 200, String(abiertos)); BO.suma(b, 'oro'); const l = BO.abre(b, 'oro', { tiene, r }); assert.ok(l.every((c) => c.k === 'coins')); assert.equal(BO.abre(BO.limpiaBotes({ c: [0, 0, 0] }), 'oro'), null);
});
test('botes: las probabilidades que se enseñan son las de verdad y como mucho hay dos de bronce seguidos sin nada', () => {
  for (const k of BO.TIPOS) assert.equal(BO.PROB[k].reduce((a, v) => a + v, 0), 100); const r = azar(99), v = [0, 0, 0, 0], N = 6000, b = BO.limpiaBotes({}); let seco = 0, peor = 0; for (let i = 0; i < N; i++) { BO.suma(b, 'plata'); const c = BO.abre(b, 'plata', { r }).find((q) => q.k === 'cosa'); v[c.r]++; } BO.PROB.plata.forEach((p, i) => assert.ok(Math.abs(v[i] / N * 100 - p) < 2.5, `${i}: ${v[i] / N}`));
  for (let i = 0; i < 300; i++) { BO.suma(b, 'bronce'); seco = BO.abre(b, 'bronce', { r }).some((q) => q.k === 'cosa') ? 0 : seco + 1; peor = Math.max(peor, seco); } assert.ok(peor <= 2);
});
test('colección: todo tiene dibujo, nombre en los tres idiomas y precio si solo sale ahí', async () => {
  const { TXT } = await import('../juegos/palazoo/src/textos.js'), src = (f) => readFileSync(new URL(`../juegos/palazoo/src/${f}`, import.meta.url), 'utf8'), an = src('anima.js'), bailes = an.slice(an.indexOf('export const DANCE')), en = { hat: ['gorros.js', (k) => `'${k}'`, 'hats'], skin: ['arcilla.js', (k) => `${k}: [`, 'skins'], trail: ['magia.js', (k) => `${k}: `, 'trails'], pala: ['palas.js', (k) => `id: '${k}'`, 'palas'] };
  assert.equal(new Set(BO.COSAS.map((c) => c.t + c.id)).size, BO.COSAS.length); for (const c of BO.COSAS) { if (c.t === 'dance') assert.ok(new RegExp(`\\b${c.id}[:(]`).test(bailes), c.id); else assert.ok(src(en[c.t][0]).includes(en[c.t][1](c.id)), `${c.t} ${c.id}`); for (const l of ['es', 'ca', 'en']) assert.ok(TXT[l][c.t === 'dance' ? 'dance' : en[c.t][2]][c.id], `${l} ${c.t} ${c.id}`); }
  for (const k in BO.PRECIO) assert.ok(BO.COSAS.some((c) => c.id === k), k); for (const l of ['es', 'ca', 'en']) { for (const e of EV.EVENTOS) { assert.ok(TXT[l].skins[e.id] && TXT[l].evt.n[e.id] && TXT[l].place[e.place], e.id); if (e.mut) assert.ok(TXT[l].mut[e.mut], e.mut); } for (const k in LO.LOGROS) { const [n, f] = TXT[l].log.id[k]; assert.ok(n && LO.LOGROS[k].every((v) => f(v).length > 5), k); } }
});
test('logros: se llenan solos, cada medalla cae una vez y lo guardado roto no rompe nada', () => {
  const l = LO.limpiaLogros(null); LO.apuntaLogros(l, { perfect: 30, long: 16, smash: 2 }, 3); const a = LO.nuevos(l, { win: 40 }); assert.deepEqual(a.map((k) => k.id + k.t).sort(), ['long1', 'perfect1', 'racha1', 'win1', 'win2']); assert.equal(LO.nuevos(l, { win: 40 }).length, 0); assert.equal(LO.medallas(l), 5); LO.apuntaLogros(l, { long: 4 }, 0); assert.equal(l.n.long, 16);
  assert.equal(LO.lista(l, { win: 40 }).length, Object.keys(LO.LOGROS).length); for (const v of Object.values(LO.LOGROS)) assert.ok(v[0] < v[1] && v[1] < v[2]); assert.deepEqual(LO.limpiaLogros({ n: 'x', m: { win: 99 } }).m.win, 3);
});
test('eventos: siempre hay uno, cambia el viernes y el lunes, y el premio del anterior se cobra una vez', () => {
  const d = (a, m, q, h = 12) => new Date(a, m, q, h), l = EV.actual(d(2026, 11, 28)), v = EV.actual(d(2027, 0, 1)); assert.equal(v.i, l.i + 1); assert.equal(EV.actual(d(2026, 11, 31, 23)).i, l.i); assert.equal(EV.actual(d(2027, 0, 4)).i, l.i + 2); assert.ok(l.fin === v.ini && l.u > 0 && l.u < 1); assert.deepEqual(EV.queda(v, d(2027, 0, 3, 22)), { d: 0, h: 2, m: 0 });
  let s = EV.abreEv(null, d(2026, 11, 28)); assert.equal(EV.apuntaEv(s, true, 'a').n, 6); assert.equal(EV.apuntaEv(s, true, 'a').n, 3); assert.equal(EV.apuntaEv(s, false, 'b').n, 1); assert.equal(s.p, 10); assert.equal(s.g, 2); for (let i = 0; i < 9; i++) EV.apuntaEv(s, true, 'a'); assert.ok(s.skins.includes(l.e.id)); const p = s.p; s = EV.abreEv(JSON.parse(JSON.stringify(s)), d(2027, 0, 1)); assert.equal(s.p, 0); assert.ok(s.fin && s.fin.p === p && s.fin.pos >= 1); assert.ok(s.skins.includes(l.e.id)); const r = EV.cobraFin(s); assert.ok(r.coins > 0); assert.equal(EV.cobraFin(s), null); s = EV.abreEv(s, d(2027, 0, 1)); assert.equal(s.fin, null); assert.ok(s.t >= 5);
});
test('eventos: en la tabla los puntos suben con los días, sin repetir nombres, y se puede llegar arriba', () => {
  const yo = (p) => ({ n: 'Yo', w: 'zorro', lv: 1, cup: 0, p }), a = EV.tablaEv(101, .3, yo(0)), b = EV.tablaEv(101, 1, yo(0)); assert.equal(a.length, 40); assert.equal(new Set(b.map((k) => k.n)).size, 40); assert.ok(b[0].p > a[0].p); assert.ok(b[0].p < 130); assert.equal(EV.tablaEv(101, 1, yo(200))[0].n, 'Yo');
});
test('mejoras: un punto por nivel, tres opciones distintas, y las partidas de antes no pierden nada', () => {
  for (const c of S.CAST) { const m = [0, 0, 0, 0, 0]; let n = 0; for (let l = 1; l <= 10; l++) while (V.libres(l, m)) { const o = V.opciones(c.id, m); assert.equal(new Set(o).size, 3); assert.equal(o[0], V.consejo(c.id, m)); assert.ok(V.gasta(m, o[0], l)); n++; } assert.equal(n, V.puntos(10)); assert.equal(V.gasta(m, 0, 10), false); assert.deepEqual(V.sumaPuntos(m, 2), V.mejoras(c.id, 10, 2)); const v = V.limpiaPuntos(null, [c.id], () => 6); assert.deepEqual(V.sumaPuntos(v[c.id], 1), V.mejoras(c.id, 6, 1)); }
  assert.deepEqual(V.limpiaPuntos({ zorro: [9, 9, 9, 9, 9] }, ['zorro'], () => 2).zorro.reduce((a, b) => a + b, 0), 1);
});
import { limpiaAj, CAL, ZOOM, LENGUAS } from '../juegos/palazoo/src/ajustes.js';
test('ajustes: lo guardado roto vuelve a lo normal, quien jugaba sin sonido sigue sin sonido, y todo está en los tres idiomas', async () => {
  const { TXT } = await import('../juegos/palazoo/src/textos.js'), n = limpiaAj(null); assert.deepEqual(limpiaAj({ mu: 'x', so: 99, zur: -3, cam: 1.4, cal: NaN }), { ...n, so: 10, zur: 0 }); assert.deepEqual([limpiaAj(null, true).mu, limpiaAj(null, true).so], [0, 0]); assert.equal(limpiaAj({ mu: 4 }, true).mu, 4);
  for (const l of Object.keys(LENGUAS)) { const t = TXT[l].aj; assert.deepEqual([t.zurV.length, t.camV.length, t.calV.length, t.btsV.length], [2, ZOOM.length, CAL.length, 2]); assert.deepEqual(Object.keys(t), Object.keys(TXT.es.aj)); }
});

test('música: cada pista tiene su canción, los archivos están y duran la vuelta exacta más lo que se solapa', async () => {
  const { DISCOS, GRADA, DE_PISTA } = await import('../juegos/palazoo/src/discos.js'), dir = new URL('../juegos/palazoo/', import.meta.url), py = readFileSync(new URL('musica/canciones.py', dir), 'utf8'), pistas = [...readFileSync(new URL('src/pista.js', dir), 'utf8').matchAll(/^ {2}(\w+): \{ sky: .*\btr: -?\d/gm)].map((m) => m[1]);
  assert.deepEqual(Object.keys(DE_PISTA).sort(), pistas.sort()); for (const k of Object.values(DE_PISTA)) assert.ok(DISCOS[k], k);
  for (const [k, d] of Object.entries(DISCOS)) {
    const [, bpm, n] = py.match(new RegExp(`def ${k}\\(\\):[^]*?Cancion\\((\\d+), (\\d+)`)); assert.ok(Math.abs(d - (bpm ? (n * 240) / bpm : 0)) < 1e-9, k);
    const b = readFileSync(new URL(`musica/${k}.mp3`, dir)); assert.ok(Math.abs((b.length * 8) / 112000 - (d + 0.36)) < 0.2, `${k}: ${(b.length * 8) / 112000} s`); assert.ok(b.length < 1e6);
  }
  for (const k of GRADA) assert.ok(readFileSync(new URL(`musica/${k}.mp3`, dir)).length > 5000);
});

test('tocadiscos: espera a la canción, no abre dos veces la misma, suelta las viejas y avisa si no se puede bajar', async () => {
  const { discos, DISCOS } = await import('../juegos/palazoo/src/discos.js'), log = [], par = () => ({ value: 1, setValueAtTime() {}, linearRampToValueAtTime() {}, setTargetAtTime(v) { this.value = v; }, cancelScheduledValues() {} }), nodo = (x = {}) => ({ gain: par(), frequency: par(), Q: par(), playbackRate: par(), connect(n) { return n; }, start(t, o) { log.push(['suena', this.buffer.k, this.loop ? +(this.loopEnd - this.loopStart).toFixed(3) : 0, o]); }, stop() { log.push(['para', this.buffer.k]); }, ...x });
  const ac = { currentTime: 1, createGain: () => nodo(), createBiquadFilter: () => nodo(), createBufferSource: () => nodo(), decodeAudioData: (b, ok) => { log.push(['abre', b.k]); ok({ k: b.k }); } }, f0 = globalThis.fetch, falla = new Set(['metro']); let pedidas = 0;
  globalThis.fetch = async (u) => { pedidas++; const k = u.match(/(\w+)\.mp3/)[1]; return { ok: !falla.has(k), arrayBuffer: async () => { const b = { k, slice: () => b }; return b; } }; };
  try {
    const d = discos(ac, nodo(), nodo()), pon = (k) => new Promise((r) => { d.pon(k, r); }), un = () => new Promise((r) => { setTimeout(r, 5); });
    assert.equal(await pon('menu'), true); assert.equal(d.suena, 'menu'); assert.deepEqual(log, [['abre', 'menu'], ['suena', 'menu', DISCOS.menu, 0.12]]); assert.equal(await pon('menu'), true); assert.equal(log.length, 2);
    d.pon('calle', () => assert.fail('ya no se quería')); assert.equal(await pon('liga'), true); await un(); assert.equal(d.suena, 'liga'); assert.ok(!log.some((l) => l[0] === 'suena' && l[1] === 'calle')); assert.ok(d.abiertas().length <= 2);
    assert.equal(await pon('metro'), false); assert.equal(d.suena, ''); falla.clear(); assert.equal(await pon('metro'), true); d.pon(''); assert.equal(d.suena, ''); const n = pedidas; await pon('liga'); assert.equal(pedidas, n, 'lo bajado no se vuelve a pedir');
  } finally { globalThis.fetch = f0; }
});

test('el mapa de la aventura tiene foto de cada pista y un dibujo para cada nivel', async () => {
  const { SIGNOS, signo, signoDe } = await import('../juegos/palazoo/src/signos.js'), { WORLDS } = await import('../juegos/palazoo/src/niveles.mjs'), fsm = await import('node:fs'), dir = new URL('../juegos/palazoo/', import.meta.url), emp = fsm.readFileSync(new URL('empaquetar.mjs', dir), 'utf8');
  let peso = 0; const usados = new Set();
  for (const w of WORLDS) {
    const f = fsm.readFileSync(new URL(`mapa-${w.place}.webp`, dir)); assert.equal(f.toString('latin1', 8, 12), 'WEBP', w.place); peso += f.length; assert.ok(emp.includes(`'${w.place}'`), `${w.place} no va en el paquete`);
    for (const lv of w.lv) if (lv.t !== 'boss') { const k = signoDe(lv); usados.add(k); assert.ok(SIGNOS[k], `falta el dibujo de ${k}`); assert.match(signo(k), /^<svg[^>]+aria-hidden="true">.+<\/svg>$/); }
  }
  assert.ok(peso < 600000, `las fotos pesan ${peso}`); assert.ok(usados.size > 12, 'hay poca variedad de dibujos'); for (const k in SIGNOS) assert.ok(!/NaN|undefined/.test(SIGNOS[k]), k);
});

test('en teclados de otros países se enseñan las letras que llevan pintadas', async () => {
  const { planoDe, planoPor, pon, tecla, conTeclas, teclado } = await import('../juegos/palazoo/src/teclas.js'), { TXT } = await import('../juegos/palazoo/src/textos.js');
  assert.deepEqual(['fr-FR', 'fr', 'fr-BE', 'fr-CA', 'fr-CH', 'de-DE', 'es-ES', 'ca', 'en-US', ''].map(planoDe), ['azerty', 'azerty', 'azerty', 'qwerty', 'qwertz', 'qwertz', 'qwerty', 'qwerty', 'qwerty', 'qwerty']);
  assert.equal(planoPor('KeyQ', 'a'), 'azerty'); assert.equal(planoPor('KeyW', 'z'), 'azerty'); assert.equal(planoPor('KeyY', 'z'), 'qwertz'); assert.equal(planoPor('KeyQ', 'q'), 'noazerty'); assert.equal(planoPor('KeyY', 'Y'), 'noqwertz'); assert.equal(planoPor('Space', ' '), ''); assert.equal(planoPor('KeyE', 'e'), ''); assert.equal(planoPor('KeyQ', 'й'), '');
  const claves = (o) => (o && typeof o === 'object' ? Object.keys(o).map((k) => k + '{' + claves(o[k]) + '}').join() : typeof o), todo = (o) => (typeof o === 'string' ? o : o && typeof o === 'object' ? Object.values(o).map(todo).join('\n') : '');
  try {
    for (const l in TXT) {
      pon('qwerty'); assert.equal(conTeclas(TXT[l]), TXT[l]); pon('azerty'); const f = conTeclas(TXT[l]); assert.equal(claves(f), claves(TXT[l])); assert.ok(!/\bQ\b|W A S D/.test(todo(f).replaceAll('Z Q S D', '')), l); assert.ok(todo(f).includes('Z Q S D')); assert.equal(f.lvl(3), TXT[l].lvl(3)); assert.equal(tecla('Q'), 'A'); assert.equal(tecla('E'), 'E');
      pon('qwertz'); assert.equal(tecla('Y'), 'Z'); const g = conTeclas(TXT[l]); assert.ok(todo(g).includes('W A S D')); assert.equal(todo(g).split('\n').filter((s, i) => s !== todo(TXT[l]).split('\n')[i] && !/\bZ:/.test(s)).length, 0);
    }
  } finally { pon('qwerty'); } assert.equal(teclado(), 'qwerty');
});

// ---------- Los primeros minutos ----------
test('primer partido: quien no ha jugado nunca casi no lo puede perder, y con la segunda victoria evoluciona', () => {
  const juega = (i, n) => { const r = A.dice('primero' + i + n), lv = N.levelAt(i), o = N.setup(lv, 'zorro', 'gorila', S.CAST.map((c) => c.id), 'rana'), M = new S.Match({ ...o, pure: 1, ease: S.easeOf(lv.sk), rng: r }); M.men.forEach((b) => { if (b.team) b.speed *= .84; else if (!b.id) { b.speed *= 1.08; b.reach += .12; } });
    const bots = M.men.map((b) => (b.id ? new Bot(b.id, b.team ? lv.sk : .55, r) : null)), g = new Bot(0, .72, r), inp = {}; bots.forEach((b) => { if (b && M.men[b.id].team) b.suave = N.SUAVE[i]; }); let plan = null, path = null, t = 0, ve = 0, ox = 0;
    while (M.phase !== 'end' && t < 300) { t += H; const b = M.men[0], now = M.t - M.hitAt - M.pathT; if (path !== M.path) { path = M.path; plan = M.phase === 'play' && M.last === 1 ? g.choose(M, b, M.men[1]) : null; ve = t + .42; ox = (r() - .5) * 2.2; } /* tarda en reaccionar, se coloca mal y no apunta */
      Object.assign(inp, { mx: 0, mz: 0, hit: false, lob: false, smash: false, power: false, ax: null }); if (M.phase === 'serve') inp.hit = M.serverId === 0 && Math.floor(t * 1.6) % 2 === 0; else if (plan && plan.mine) { const dx = plan.x + ox - b.x, dz = plan.z - b.z; if (t > ve) { inp.mx = Math.abs(dx) > .5 ? Math.sign(dx) : 0; inp.mz = Math.abs(dz) > .5 ? Math.sign(dz) : 0; } inp.hit = plan.t - now < .4 && plan.t - now > -.1; }
      M.step(H, M.men.map((_, k) => (k ? bots[k].think(M, H) : inp))); M.events.length = 0; } return M.win === 0 ? 1 : 0; };
  let g = 0; for (let n = 0; n < 40; n++) g += juega(0, n); assert.ok(g >= 34, `gana ${g} de 40`);
  assert.ok(G.levelOf(2 * G.earn(true, {})) < 3 && G.levelOf(G.earn(true, { hits: 5 }) + G.earn(true, { hits: 5 })) >= 3, 'dos victorias, primera evolución'); assert.deepEqual(G.result(20, false, { mine: 0, theirs: 5 }), { cup: 20, d: 0, up: 0 }, 'en Barrio no se pierden trofeos'); assert.ok(G.result(180, false).d < 0);
});
test('elegir personaje después del primer partido no pierde la experiencia ganada', () => { const xp = { zorro: 48, gorila: 24 }; Q.pasa(xp, 'zorro', 'rana'); assert.deepEqual(xp, { zorro: 0, gorila: 24, rana: 48 }); Q.pasa(xp, 'rana', 'rana'); assert.equal(xp.rana, 48); });
test('ningún punto es eterno: si la persona no toca la bola, el ordenador falla antes de 25 segundos, y con la bola bomba también', () => {
  for (const [mut, seed] of [['', 5], ['bomb', 6], ['', 7], ['bomb', 8]]) {
    const m = new S.Match({ cast: FOUR, rng: seeded(seed), rule: { type: 'points', to: 4 }, mut, items: [] }), bots = m.men.map((b) => (b.id ? new Bot(b.id, b.team ? .4 : .7, seeded(seed + b.id)) : null)); let t = 0, ini = 0, peor = 0, n = 0;
    while (m.phase !== 'end' && t < 400) { const f = m.phase; m.step(H, m.men.map((b, k) => (k ? bots[k].think(m, H) : { mx: 0, mz: 0, hit: m.phase === 'serve' && m.serverId === 0 && Math.floor(t * 1.6) % 2 === 0 }))); t += H; if (f !== 'play' && m.phase === 'play') ini = t; if (m.phase === 'play') peor = Math.max(peor, t - ini); for (const e of m.events.splice(0)) if (e.type === 'point') n++; }
    assert.equal(m.phase, 'end', `${mut || 'normal'} no acaba en ${t.toFixed(0)} s`); assert.ok(n >= 4); assert.ok(peor < 25, `un punto ha durado ${peor.toFixed(1)} s`);
  }
});
test('el cansancio va con el reloj de verdad: en un aparato lento, que juega a cámara lenta, llega en los mismos segundos', () => {
  const [a, b] = [1, 4].map((ritmo) => { const m = live(); m.ritmo = ritmo; for (let i = 0; i < 12 * 120 / ritmo; i++) { m.ball.p = [0, 4, 0]; m.ball.v = [0, 0, 0]; m.hitAt = m.t; m.step(H, []); } return m.cans; }); assert.ok(a > .4 && a < .7); assert.ok(Math.abs(a - b) < .02);
  const m = live(); for (let i = 0; i < 3 * 120; i++) { m.ball.p = [0, 4, 0]; m.ball.v = [0, 0, 0]; m.hitAt = m.t; m.step(H, []); } assert.equal(m.cans, 0); /* un punto normal ni se entera */
});
test('si solo hay personas y el peloteo no acaba, la bola se enciende, avisa y explota', () => {
  const m = live(); m.ritmo = 4; let av = 0, bum = 0, t = 0; while (m.phase === 'play' && t < 100) { m.ball.p = [0, 4, 3]; m.ball.v = [0, 0, 0]; m.hitAt = m.t; m.step(H, []); t += H * 4; for (const e of m.events.splice(0)) { if (e.type === 'mecha') av = t; if (e.type === 'boom') bum = t; } } assert.ok(av > S.FIN - 1 && av < S.FIN + 1); assert.ok(bum - av > S.MECHA - 1 && bum - av < S.MECHA + 1); assert.deepEqual(m.pts, [0, 1]);
});
