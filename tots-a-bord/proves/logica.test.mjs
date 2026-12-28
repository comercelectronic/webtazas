import test from 'node:test';
import assert from 'node:assert/strict';
import { nivell, agafa, copia, lliures, recepta, encallat, MUR, MOLL } from '../logica.js';

test('el mateix nivell surt sempre igual', () => {
  assert.deepEqual(nivell(23), nivell(23));
});

test('cada color surt en múltiples de tres i coincideix amb les barques', () => {
  for (const n of [1, 8, 20, 40]) {
    const { e } = nivell(n);
    const q = {};
    const suma = (t) => { q[t.c] = (q[t.c] || 0) + 1; };
    for (const c of e.caselles) if (c && c !== MUR) c.cua ? c.cua.forEach(suma) : suma(c);
    const s = {};
    for (const c of e.barques) s[c] = (s[c] || 0) + 3;
    assert.deepEqual(q, s);
  }
});

test('un bitxo envoltat no es pot agafar, i amb el salt sí', () => {
  const { e } = nivell(12);
  const l = new Set(lliures(e));
  const i = e.caselles.findIndex((c, k) => c && c !== MUR && !c.cua && !l.has(k));
  assert.equal(agafa(copia(e), i), null);
  assert.ok(agafa(copia(e), i, true));
});

test('amb el moll ple i cap bitxo bo, la partida queda encallada', () => {
  const t = (id, c) => ({ id, c, ou: false });
  const e = { w: 3, h: 1, caselles: [t(1, 1), t(2, 1), t(3, 1)], moll: Array.from({ length: MOLL }, (_, k) => t(10 + k, 2)), barques: [0, 1], actual: 0, plenes: 0, final: null };
  assert.ok(encallat(e));
  assert.equal(agafa(e, 0), null);
});

test('la dificultat puja', () => {
  const mitja = (a, b) => { let s = 0; for (let n = a; n <= b; n++) s += nivell(n).taxa; return s / (b - a + 1); };
  assert.ok(mitja(1, 8) > mitja(40, 60) + 0.15);
  assert.ok(recepta(60).colors > recepta(1).colors);
});
