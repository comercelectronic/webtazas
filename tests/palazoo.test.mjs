import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as S from '../juegos/palazoo/src/sim.mjs';
import { Bot } from '../juegos/palazoo/src/bots.mjs';
import { TXT } from '../juegos/palazoo/src/textos.js';
import * as N from '../juegos/palazoo/src/niveles.mjs';

const seeded = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
const H = 1 / 120, FOUR = ['zorro', 'panda', 'gorila', 'rana'];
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
    const m = live([id, 'panda', 'gorila', 'rana']), b = m.men[0]; b.energy = 99; assert.equal(m.power(b), false); b.energy = 100; assert.equal(m.power(b), true); assert.equal(b.energy, 0);
    assert.ok(b.sup || b.fast > 0 || m.fx.length > 0, id); if (m.fx.length) assert.ok(m.fx.every((f) => f.team === 1));
  }
});
test('la pala mejora solo a quien juega', () => {
  const a = new S.Match({ cast: FOUR }), b = new S.Match({ cast: FOUR, mod: 'power' }); assert.equal(b.men[0].power, a.men[0].power + 1); assert.equal(b.men[1].power, a.men[1].power);
});
test('los rivales terminan los partidos, sin valores raros, y el mejor gana más', () => {
  let good = 0; const N = 12, ids = S.CAST.map((c) => c.id), rng = seeded(21);
  for (let i = 0; i < N; i++) {
    const per = i % 3 ? 2 : 1, cast = Array.from({ length: per * 2 }, (_, k) => ids[(i * 3 + k) % 8]), m = new S.Match({ cast, rng }), bots = m.men.map((b) => new Bot(b.id, b.team ? .15 : .9, rng)); let t = 0;
    while (m.phase !== 'end' && t < 1200) { m.step(H, bots.map((b) => b.think(m, H))); m.events.length = 0; t += H; for (const b of m.men) assert.ok(Math.abs(b.x) <= S.W && Math.abs(b.z) <= S.L && b.z * S.side(b.team) > 0); }
    assert.equal(m.phase, 'end'); assert.ok(m.ball.p.every(Number.isFinite)); good += m.games[0] > m.games[1];
  }
  assert.ok(good >= N * .7, `gana ${good} de ${N}`);
});
test('los tres idiomas tienen los mismos textos', () => {
  const shape = (o) => (Array.isArray(o) ? o.map(shape) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, shape(o[k])])) : typeof o); assert.deepEqual(shape(TXT.en), shape(TXT.es)); assert.deepEqual(shape(TXT.ca), shape(TXT.es));
});
test('la página carga lo que hay en la carpeta', () => {
  const dir = new URL('../juegos/palazoo/', import.meta.url), html = readFileSync(new URL('index.html', dir), 'utf8'); assert.match(html, /<script src="game\.js">/); for (const f of ['game.js', 'caras.webp', 'animales.json', 'three.LICENSE.txt']) assert.ok(readFileSync(new URL(f, dir)).length > 500, f);
  const { head } = JSON.parse(readFileSync(new URL('animales.json', dir), 'utf8')); assert.deepEqual(Object.keys(head).sort(), S.CAST.map((c) => c.id).sort());
});
test('la estrella llena media barra a quien pasa la bola por ella y caduca si nadie la toca', () => {
  let m = live(FOUR, 0); m.men[0].energy = 20; m.star = { x: 0, y: 2, z: 0, t: 9 }; m.ball.p = [0, 2, .1]; m.ball.v = [0, 0, -6]; let ev = run(m, H);
  assert.equal(m.star, null); assert.ok(m.men[0].energy >= 70 && m.men[0].energy < 72); assert.equal(ev.filter((e) => e.type === 'star').length, 1);
  m = live(FOUR, 0); m.star = { x: 4, y: 2, z: 0, t: H / 2 }; m.ball.p = [-4, 3, 6]; m.ball.v = [0, 0, 0]; ev = run(m, H); assert.equal(m.star, null); assert.ok(!ev.some((e) => e.type === 'star'));
});

const POOL = ['gorila', 'rana', 'zorro', 'panda', 'pulpo', 'camaleon', 'pinguino', 'elefante'];
/** Juega un partido entero con bots en los dos lados. */
const whole = (o, sk, seed, max = 400) => {
  const r = seeded(seed), m = new S.Match({ ...o, rng: r }), bots = m.men.map((b) => new Bot(b.id, b.team ? sk : .7, r)), ev = []; let t = 0;
  while (m.phase !== 'end' && t < max) { m.step(H, bots.map((b) => b.think(m, H))); ev.push(...m.events.splice(0)); t += H; for (const b of m.men) assert.ok(Number.isFinite(b.x + b.z + b.energy + b.sz), 'posición'); assert.ok(m.ball.p.every(Number.isFinite), 'bola'); }
  return { m, ev, t };
};
test('aventura: 24 niveles con rivales, regla y textos propios', () => {
  assert.equal(N.TOTAL, 24); assert.equal(new Set(N.WORLDS.map((w) => w.prize)).size, 4);
  for (let i = 0; i < N.TOTAL; i++) { const lv = N.levelAt(i); assert.equal(lv.t === 'boss', i % N.PER === N.PER - 1, `jefe en ${i}`); for (const l of Object.values(TXT)) { assert.ok(l.goal[lv.t] && l.type[lv.t] && l.place[lv.place]); if (lv.mut) assert.equal(l.mut[lv.mut].length, 2); }
    for (const who of POOL) { const mate = POOL[(POOL.indexOf(who) + 1) % 8], o = N.setup(lv, who, mate, POOL); if (lv.t !== 'boss') assert.equal(new Set(o.cast).size, o.cast.length, `repetidos en ${i} con ${who}`); assert.ok(o.cast.every((k) => POOL.includes(k))); } }
});
for (const w of [0, 1, 2, 3]) test(`mundo ${w + 1}: todos los niveles terminan y sin valores raros`, () => {
  for (let i = w * N.PER; i < (w + 1) * N.PER; i++) { const lv = N.levelAt(i), { m, t } = whole(N.setup(lv, 'zorro', 'panda', POOL), lv.sk, 31 + i); assert.equal(m.phase, 'end', `nivel ${i + 1} no acaba en ${Math.round(t)} s`); assert.ok(m.win === 0 || m.win === 1); assert.ok(m.stars >= 0 && m.stars <= 3); }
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
