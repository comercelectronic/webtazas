/** npx vite-node dev/battle.ts : how matches end when the house bot plays them. */
import { BAL } from '../src/config/balance'; import { bestVehicleAt } from '../src/config/vehicles'; import { freshProfile } from '../src/save/save'; import { Bot } from '../src/sim/bot'; import { Sim } from '../src/sim/sim';
for (const skill of [0.1, 0.4, 0.8]) for (const world of [0, 3]) {
  const pl: number[] = [], T: number[] = [], K: number[] = [], P: number[] = [], first: number[] = []; let line = '';
  for (let seed = 1; seed <= 8; seed++) { const p = freshProfile(); p.level = BAL.worldStart[world]; p.vehicle = bestVehicleAt(p.level).id; const s = new Sim({ mode: 'battle', world, seed, skill }, p), b = new Bot(0.6); let f = 0; for (let i = 0; i < 60 * 300 && !s.over; i++) { s.step(1 / 60, b.act(s, 1 / 60)); for (const e of s.drain()) { if (e.t === 'elim') { f ||= s.time; if (seed === 1) line += `${Math.round(s.time)}s:${e.k}→${e.n} `; } } } pl.push(s.battle!.place); T.push(Math.round(s.time)); K.push(s.battle!.kills); P.push(s.stats.bestPile); first.push(Math.round(f)); }
  console.log('skill', skill, 'world', world, 'place', pl.join(), 'time', T.join(), 'kills', K.join(), 'pile', P.join(), 'first elim', first.join(), '\n  ', line);
}
