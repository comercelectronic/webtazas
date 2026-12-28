import test from 'node:test';
import { nivell } from '../logica.js';
import { comprova } from './comprova.mjs';

test('els nivells 1 a 150 tenen solució', () => {
  for (let n = 1; n <= 150; n++) comprova(nivell(n), `nivell ${n}`);
});
