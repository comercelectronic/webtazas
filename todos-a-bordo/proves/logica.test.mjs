import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../logica.js';
import { TOTES } from '../diccionari.js';

const t = (id, l, c = 0) => ({ id, l, c, ou: false });
const estat = (o) => ({ w: 3, h: 1, seients: 7, premis: [[], []], caselles: [null, null, null], moll: Array(L.MOLL).fill(null), barca: [], barques: [0, 1], actual: 0, punts: 0, objectiu: 99, final: null, ...o });

test('el mateix nivell surt sempre igual', () => assert.deepEqual(L.nivell(23).e, L.nivell(23).e));
test('el diccionari coneix paraules corrents, la ñ i no els invents', () => {
  for (const p of ['sol', 'barco', 'camion', 'niño', 'queso', 'perros', 'zarpar']) assert.ok(L.esParaula(p), p);
  for (const p of ['xyz', 'barcx', 'aaa', 'ferroca']) assert.ok(!L.esParaula(p), p);
});
test('puntuació: color doble i paraules llargues', () => {
  assert.equal(L.punts([t(1, 's'), t(2, 'o'), t(3, 'l')], 0), 6);
  assert.equal(L.punts([t(1, 's'), t(2, 'o', 1), t(3, 'l', 1)], 0), 4);
  assert.equal(L.punts([...'barco'].map((l, i) => t(i, l, 1)), 0), 9 + 5);
});
test('els premis dels seients', () => {
  const b = [t(1, 'm', 1), t(2, 'a', 1), t(3, 'r', 1)];
  assert.equal(L.punts(b, 0, ['L3', '', '']), 11);
  assert.equal(L.punts(b, 0, ['', '', 'P2']), 10);
  assert.equal(L.punts(b, 0, ['', '', '', 'P2']), 5);
  assert.equal(L.punts(b, 1, ['L2', 'P2', '']), 32);
});
test('el comodí', () => {
  assert.equal(L.paraula([t(1, 'q'), t(2, '*'), t(3, 'e')]), 'que');
  assert.equal(L.paraula([t(1, 'x'), t(2, '*'), t(3, 'x')]), null);
  assert.equal(L.punts([t(1, 'q', 1), t(2, '*', 0), t(3, 'e', 1)], 0), 6);
  const e = estat({ caselles: [t(1, 'q', 1), t(2, '*'), t(3, 'e', 1)] });
  assert.equal(L.cerca(e, TOTES).p, 'que');
});
test('una lletra envoltada no puja, i amb el salt sí', () => {
  const { e } = L.nivell(14), l = new Set(L.lliures(e));
  const i = e.caselles.findIndex((c, k) => c && c !== L.MUR && !c.cua && !l.has(k));
  assert.equal(L.puja(L.copia(e), i), false);
  assert.ok(L.puja(L.copia(e), i, true));
});
test('del vaixell al moll i tornar', () => {
  const e = estat({ barca: [t(1, 's'), t(2, 'x'), t(3, 'o')] });
  assert.ok(L.baixaAlMoll(e, 1)); assert.equal(L.text(e.barca), 'so');
  assert.ok(L.pujaDelMoll(e, 0)); assert.equal(L.text(e.barca), 'sox');
});
test('sense cap paraula possible, encallat; i remenar ho arregla', () => {
  const e = estat({ caselles: [t(1, 'x'), t(2, 'a'), t(3, 'x')], barca: [t(4, 's'), t(5, 'o'), t(6, 'l')] });
  L.salpa(e); assert.equal(e.final, 'encallat');
  const f = estat({ caselles: [t(1, 'l'), t(2, 's'), t(3, 'l')], final: 'encallat' });
  assert.ok(L.remena(f, L.atzar(3))); assert.ok(L.cerca(f, L.COMUNES_ORD, { una: true }));
});
test('sense barques i sense arribar a l\'objectiu, perdut', () => {
  const e = estat({ barques: [0], barca: [t(4, 's'), t(5, 'o'), t(6, 'l')] });
  L.salpa(e); assert.equal(e.final, 'perdut');
});
