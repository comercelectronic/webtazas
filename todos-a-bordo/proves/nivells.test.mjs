import test from 'node:test';
import * as L from '../logica.js';
import { comprova } from './comprova.mjs';

test('els 300 primers nivells es poden superar', () => { for (let n = 1; n <= 300; n++) comprova(L.nivell(n), `nivell ${n}`); });
