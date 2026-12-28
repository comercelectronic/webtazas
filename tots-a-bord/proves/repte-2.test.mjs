import test from 'node:test';
import { repte } from '../logica.js';
import { comprova } from './comprova.mjs';

const DES = 183;
test(`el repte del dia té solució (dies ${DES} a ${DES + 182})`, () => {
  for (let d = DES; d < DES + 183; d++) {
    const x = new Date(Date.UTC(2027, 0, 1 + d));
    comprova(repte(x.getUTCFullYear() * 1e4 + (x.getUTCMonth() + 1) * 100 + x.getUTCDate()), x.toISOString());
  }
});
