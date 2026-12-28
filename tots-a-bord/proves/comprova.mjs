import assert from 'node:assert/strict';
import { agafa, copia } from '../logica.js';

// Reprodueix la solució amb què s'ha fet el nivell.
export const comprova = (g, nom) => {
  const e = copia(g.e);
  for (const i of g.cami) assert.ok(agafa(e, i), `${nom}: la solució es trenca`);
  assert.equal(e.final, 'guanyat', nom);
};
