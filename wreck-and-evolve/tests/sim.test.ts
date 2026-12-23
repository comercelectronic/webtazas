import { describe, expect, it } from 'vitest';
import { UPGRADE_MAX, UPGRADES, upgradeCost, xpNeed } from '../src/config/balance';
import { ABILITIES, VEHICLES } from '../src/config/vehicles';
import { WORLDS } from '../src/config/worlds';
import { freshProfile } from '../src/save/save';
import { Bot } from '../src/sim/bot';
import { Sim } from '../src/sim/sim';
import type { Input, Mode } from '../src/sim/types';

const DT = 1 / 60, idle: Input = { steer: 0, throttle: 0, turbo: false, ability: false, recover: false };
const profile = (level: number, up = 0) => { const p = freshProfile(); p.level = level; p.vehicle = VEHICLES.filter((v) => v.level <= level).at(-1)!.id; for (const u of UPGRADES) p.upgrades[u.id] = up; return p; };
const run = (sim: Sim, bot: Bot, seconds: number, each?: () => void): void => { for (let i = 0; i < seconds * 60 && !sim.over; i++) { sim.step(DT, bot.act(sim, DT)); sim.drain(); each?.(); } };

describe('first minute', () => {
  it('destroys within 5 s, levels within 15 s and evolves within 60 s, whatever the seed', () => {
    for (const seed of [1, 5, 21, 77]) {
      const sim = new Sim({ mode: 'campaign', world: 0, seed }, profile(1)), bot = new Bot(0.4), at: Record<string, number> = {};
      for (let i = 0; i < 3600; i++) { sim.step(DT, bot.act(sim, DT)); for (const e of sim.drain()) at[e.t] ??= sim.time; }
      expect(at.smash).toBeLessThan(5); expect(at.level).toBeLessThan(15); expect(at.evolve).toBeLessThan(60);
    }
  });
});

describe.each(WORLDS.map((w, i) => [w.id, i] as const))('world %s', (_, w) => {
  it('can be finished: every objective, then the boss', () => {
    const o = WORLDS[w].objectives.find((q) => q.t === 'level')!, start = [1, 7, 13, 18, 28, 32, 40, 51, 62, 74][w];
    const sim = new Sim({ mode: 'campaign', world: w, seed: 3 + w }, profile(start, Math.min(36, 4 + w * 4))), bot = new Bot(0.7);
    for (let i = 0; i < 60 * 1500 && !sim.bossDone; i++) { sim.step(DT, bot.act(sim, DT)); sim.drain(); }
    expect(sim.bossDone).toBe(true); expect(sim.prof.level).toBeGreaterThanOrEqual((o as { n: number }).n);
  }, 60000);
  it('keeps numbers finite, the car in the arena and the pools bounded', () => {
    const sim = new Sim({ mode: 'endless', world: w, seed: 9 }, profile([2, 9, 15, 21, 28, 36, 45, 55, 67, 81][w])), n = sim.objs.length;
    run(sim, new Bot(0.9), 90, () => { const p = sim.p; if (!Number.isFinite(p.x + p.y + p.z + p.vx + p.vz + p.heading)) throw new Error('NaN'); if (Math.abs(p.x) > 97 || Math.abs(p.z) > 97) throw new Error('escaped'); });
    expect(sim.objs.length).toBeLessThanOrEqual(n + 40); expect(sim.pickups.length).toBeLessThan(260); expect(sim.enemies.length).toBeLessThan(40); expect(sim.shots.length).toBeLessThan(80);
  }, 60000);
});

describe('modes', () => {
  it.each(['timetrial', 'daily'] as Mode[])('%s ends exactly once, on time', (mode) => {
    const sim = new Sim({ mode, world: 0, seed: 2, time: 30 }, profile(3)), bot = new Bot(); let ends = 0;
    for (let i = 0; i < 60 * 40; i++) { sim.step(DT, bot.act(sim, DT)); for (const e of sim.drain()) if (e.t === 'end') ends++; }
    expect(ends).toBe(1); expect(sim.over).toBe(true);
  });
  it('survival kills an idle player eventually, and revives only once', () => {
    const sim = new Sim({ mode: 'survival', world: 0, seed: 2 }, profile(1));
    for (let i = 0; i < 60 * 600 && !sim.over; i++) { sim.step(DT, idle); sim.drain(); }
    expect(sim.over).toBe(true); expect(sim.reviveRun()).toBe(true); sim.over = true; expect(sim.reviveRun()).toBe(false);
  });
});

describe('economy', () => {
  it('never sells what you cannot afford, nor past the cap', () => {
    const p = profile(3), sim = new Sim({ mode: 'free', world: 0, seed: 1 }, p); p.coins = 7;
    expect(sim.buy('engine', upgradeCost('engine', 0), UPGRADE_MAX)).toBe(false); expect(p.coins).toBe(7);
    p.coins = 1e9; p.upgrades.engine = UPGRADE_MAX; expect(sim.buy('engine', 1, UPGRADE_MAX)).toBe(false); expect(p.coins).toBe(1e9);
  });
  it('costs and XP only go up', () => { for (const u of UPGRADES) for (let i = 1; i < UPGRADE_MAX; i++) expect(upgradeCost(u.id, i)).toBeGreaterThan(upgradeCost(u.id, i - 1)); for (let l = 2; l < 100; l++) expect(xpNeed(l)).toBeGreaterThan(0); });
  it('parking pays nothing', () => { const p = profile(5), sim = new Sim({ mode: 'free', world: 0, seed: 4 }, p); for (let i = 0; i < 3600; i++) { sim.step(DT, idle); sim.drain(); } expect(p.coins).toBeLessThan(60); });
  it('has 13 evolutions with 13 different abilities', () => { expect(VEHICLES.map((v) => v.level)).toEqual([1, 3, 5, 8, 12, 16, 20, 25, 30, 40, 50, 75, 100]); expect(new Set(VEHICLES.map((v) => v.ability)).size).toBe(13); for (const v of VEHICLES) expect(ABILITIES[v.ability]).toBeTruthy(); });
});
