const test = require('node:test');
const assert = require('node:assert');
const { Match, Bot, RIM_X, RIM_Y } = require('../juegos/motobasket/sim.js');

const DT = 1 / 120;
function azar(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; }; }
function solo() {
  const m = new Match({ rng: azar(3) });
  Object.assign(m.bikes[1], { x: -14, stun: 999 });
  m.ball.holder = 0;
  return m;
}

test('Moto Dunk: soltar en verde siempre encesta, desde cualquier distancia', () => {
  for (let x = -12; x <= 9; x += 0.5) {
    const m = solo(), b = m.bikes[0];
    b.x = x; b.charge = m.zone(b).c * 0.62;
    m.shoot(b);
    for (let i = 0; i < 480 && !m.score[0]; i++) m.step(DT, [{}, {}]);
    assert.strictEqual(m.score[0], RIM_X - x > 13 ? 3 : 2, 'desde x=' + x);
  }
});

test('Moto Dunk: el mate con doble salto se puede hacer y vale 3', () => {
  const m = solo(), b = m.bikes[0];
  b.x = 0;
  for (let i = 0; i < 480 && !m.score[0]; i++) {
    const d = RIM_X - b.x;
    m.step(DT, [{ r: true, j: (b.ground && d < 6) || (!b.ground && b.jumps === 1 && b.vy < 3) }, {}]);
  }
  assert.strictEqual(m.score[0], 3);
  assert.ok(m.ball.y <= RIM_Y);
});

test('Moto Dunk: las partidas acaban siempre y el rival mejor gana más', () => {
  const rng = azar(9); let gana = 0;
  for (let i = 0; i < 40; i++) {
    const m = new Match({ rng }), a = new Bot(0, 0.9, rng), b = new Bot(1, 0.2, rng);
    let t = 0;
    while (!m.over && t < 400) { m.step(DT, [a.think(m, DT), b.think(m, DT)]); m.events.length = 0; t += DT; }
    assert.ok(m.over && m.score[0] !== m.score[1]);
    if (m.score[0] > m.score[1]) gana++;
  }
  assert.ok(gana > 28, 'gana ' + gana + ' de 40');
});
