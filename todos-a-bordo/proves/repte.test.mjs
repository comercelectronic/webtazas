import test from 'node:test';
import * as L from '../logica.js';
import { comprova } from './comprova.mjs';

test('el repte del dia es pot superar durant un any', () => {
  for (let k = 0; k < 365; k++) { const x = new Date(Date.UTC(2027, 0, 1 + k)); comprova(L.repte(x.getUTCFullYear() * 1e4 + (x.getUTCMonth() + 1) * 100 + x.getUTCDate()), x.toISOString()); }
});
