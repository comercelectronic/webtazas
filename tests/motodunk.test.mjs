import test from 'node:test';
import assert from 'node:assert';
import * as S from '../juegos/motodunk/src/sim.mjs';

const DT = 1 / 120;
const azar = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
/** Partida con una sola moto en juego: el resto queda fuera de combate. */
function solo() {
  const m = new S.Match({ size: 1, rng: azar(3), count: 0 }); m.step(DT, []); m.events.length = 0;
  Object.assign(m.bikes[1], { p: [-20, 0, -20], stun: 999 });
  return m;
}
const avanza = (m, inp, fin, max = 720) => { for (let i = 0; i < max && !fin(); i++) m.step(DT, [inp(), {}]); };

test('Moto Dunk: soltar en verde encesta desde cualquier punto y vale 3 desde lejos', () => {
  for (const [x, z] of [[0, 20], [10, 24], [-15, 10], [8, -5], [0, -25], [17, 29]]) {
    const m = solo(), b = m.bikes[0]; b.p = [x, 0, z]; m.ball.holder = 0; m.ball.lastT = 0;
    const lejos = m.zone(b).d > S.THREE; b.charge = m.zone(b).c * .75; m.shoot(b);
    avanza(m, () => ({}), () => m.score[0]);
    assert.strictEqual(m.score[0], lejos ? 3 : 2, `desde ${x},${z}`);
  }
});

test('Moto Dunk: ir al aro y saltar dos veces es un mate', () => {
  const m = solo(), b = m.bikes[0]; b.p = [2, 0, 5]; b.f = [0, 0, 1]; m.ball.holder = 0;
  avanza(m, () => ({ throttle: 1, jump: b.ground ? S.RIM_Z - b.p[2] < 10 : b.jumps === 1 && b.v[1] < 4 }), () => m.score[0]);
  assert.ok(m.score[0] >= 3); assert.strictEqual(b.stats.dunk, 1);
});

test('Moto Dunk: con turbo se sube por la pared sin salirse del estadio', () => {
  const m = solo(), b = m.bikes[0]; m.ball.p = [0, 3, -20]; Object.assign(b, { p: [0, 0, 0], f: [1, 0, 0], boost: 100 }); let alto = 0;
  avanza(m, () => ({ throttle: 1, boost: true }), () => { alto = Math.max(alto, b.p[1]); assert.ok(S.surface(b.p).d > -.05); return false; }, 360);
  assert.ok(alto > 9, 'altura ' + alto);
});

test('Moto Dunk: las partidas acaban y el equipo mejor gana más', () => {
  const rng = azar(9); let gana = 0;
  for (let i = 0; i < 14; i++) {
    const m = new S.Match({ size: 2, rng }), bots = m.bikes.map((b) => new S.Bot(b.id, b.team ? .15 : .8, rng)); let t = 0;
    while (!m.over && t < 500) { m.step(DT, bots.map((b) => b.think(m, DT))); m.events.length = 0; t += DT; }
    assert.ok(m.over && m.score[0] !== m.score[1]); if (m.score[0] > m.score[1]) gana++;
  }
  assert.ok(gana >= 11, `gana ${gana} de 14`);
});
