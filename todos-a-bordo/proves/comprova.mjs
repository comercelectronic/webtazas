import assert from 'node:assert/strict';
import * as L from '../logica.js';

// Reprodueix les paraules amb què s'ha calculat l'objectiu: el nivell es pot superar.
export const comprova = (g, nom) => {
  const e = L.copia(g.e);
  for (const m of g.cami) {
    if (e.final) break;
    for (const c of m.cami) assert.ok(c.moll === undefined ? L.puja(e, c.i) : L.pujaDelMoll(e, c.moll), `${nom}: ${m.p}`);
    assert.ok(L.paraula(e.barca), m.p);
    assert.equal(L.salpa(e).v, m.v);
  }
  assert.equal(e.final, 'guanyat', nom);
};
