/** Plays the whole campaign with a bot and prints when things happen. `npm run balance [skill] [seed]` */
import { UPGRADES, type UpgradeId } from '../src/config/balance';
import { WORLDS } from '../src/config/worlds';
import { Bot } from '../src/sim/bot';
import { Sim } from '../src/sim/sim';
import type { Profile } from '../src/sim/types';

const skill = Number(process.argv[2] ?? 0.6), seed = Number(process.argv[3] ?? 1);
const prof: Profile = { level: 1, xp: 0, coins: 0, vehicle: 'racer', prestige: 0, upgrades: Object.fromEntries(UPGRADES.map((u) => [u.id, 0])) as Record<UpgradeId, number> };
let total = 0;
const mm = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
for (let w = 0; w < WORLDS.length; w++) {
  const sim = new Sim({ mode: 'campaign', world: w, seed: seed + w }, prof), bot = new Bot(skill);
  const marks: string[] = []; const start = prof.level;
  let firsts = '';
  let bossAt = 0;
  while (sim.time < 900 && !sim.bossDone) {
    sim.step(1 / 60, bot.act(sim, 1 / 60));
    for (const e of sim.drain()) {
      if (e.t === 'evolve') marks.push(`${e.k}@${mm(total + sim.time)}`);
      if (e.t === 'objective') marks.push(`obj${e.n}@${mm(sim.time)}`);
      if (e.t === 'bossIn') bossAt = sim.time;
      if (w === 0 && (e.t === 'level' || (e.t === 'smash' && sim.stats.smashed === 1))) firsts += ` ${e.t}${e.n ?? ''}@${sim.time.toFixed(1)}s`;
    }
  }
  total += sim.time;
  const ups = Object.values(prof.upgrades).reduce((a, b) => a + b, 0);
  console.log(`W${w + 1} ${WORLDS[w].id.padEnd(10)} lv ${start}→${prof.level} ${mm(sim.time)} boss ${mm(sim.time - bossAt)} deaths ${sim.stats.deaths} smash/min ${(sim.stats.smashed / sim.time * 60).toFixed(0)} combo ${sim.stats.bestCombo} ups ${ups} ${sim.bossDone ? '' : 'STUCK obj' + sim.objective + ' ' + sim.objCount} | ${marks.join(' ')}`);
  if (firsts) console.log('   first minute:' + firsts);
}
console.log('campaign', mm(total));
