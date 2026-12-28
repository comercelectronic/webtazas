import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../logica.js';

// Reprodueix les paraules amb què s'ha calculat l'objectiu: el nivell es pot superar.
const comprova = (g, nom) => {
  const e = L.copia(g.e);
  for (const m of g.cami) {
    if (e.final) break;
    for (const c of m.cami) assert.ok(c.moll === undefined ? L.puja(e, c.i) : L.pujaDelMoll(e, c.moll), `${nom}: ${m.p}`);
    assert.equal(L.text(e.barca), m.p);
    assert.equal(L.salpa(e).v, m.v);
  }
  assert.equal(e.final, 'guanyat', nom);
};
const t = (id, l, c = 0) => ({ id, l, c, ou: false });
const estat = (o) => ({ w: 3, h: 1, caselles: [null, null, null], moll: Array(L.MOLL).fill(null), barca: [], barques: [0, 1], actual: 0, punts: 0, objectiu: 99, final: null, ...o });

test('els 300 primers nivells es poden superar', () => { for (let n = 1; n <= 300; n++) comprova(L.nivell(n), `nivell ${n}`); });
test('el repte del dia es pot superar durant un any', () => {
  for (let k = 0; k < 365; k++) { const x = new Date(Date.UTC(2027, 0, 1 + k)); comprova(L.repte(x.getUTCFullYear() * 1e4 + (x.getUTCMonth() + 1) * 100 + x.getUTCDate()), x.toISOString()); }
});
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
