import test from 'node:test';
import { nivell } from '../logica.js';
import { comprova } from './comprova.mjs';

test('els nivells 151 a 300 tenen solució', () => {
  for (let n = 151; n <= 300; n++) comprova(nivell(n), `nivell ${n}`);
});
