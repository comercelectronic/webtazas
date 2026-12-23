import { TROPHIES, type Trophy } from '../config/meta';
import { WORLDS } from '../config/worlds';
import { Rng } from '../core/rng';
import type { Mission, SaveData, Totals } from '../save/save';
import type { Mods, RunStats } from '../sim/types';

export const dayKey = (d = new Date()): string => d.toISOString().slice(0, 10);
export const weekKey = (d = new Date()): string => { const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7)); return x.toISOString().slice(0, 10); };
const hash = (s: string): number => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

const POOL: { k: string; day: number; week: number; max?: boolean }[] = [
  { k: 'smashed', day: 250, week: 2000 }, { k: 'enemies', day: 12, week: 80 }, { k: 'sells', day: 3, week: 18 }, { k: 'bestCombo', day: 40, week: 120, max: true },
  { k: 'levels', day: 2, week: 10 }, { k: 'tier4', day: 5, week: 40 }, { k: 'airtime', day: 20, week: 120 }, { k: 'bosses', day: 1, week: 4 }, { k: 'score', day: 8000, week: 30000, max: true },
];
const make = (key: string, week: boolean): Mission[] => {
  const r = new Rng(hash(key + week)), pool = POOL.slice(), out: Mission[] = [];
  for (let i = 0; i < 3; i++) { const m = pool.splice(r.int(0, pool.length - 1), 1)[0]; out.push({ k: m.k, n: week ? m.week : m.day, v: 0, got: false, d: week ? 6 : 2 }); }
  return out;
};
/** New lists appear by date. Missing a day costs nothing: there are no streaks. */
export const refreshMissions = (s: SaveData, now = new Date()): void => {
  const d = dayKey(now), w = weekKey(now);
  if (s.daily.key !== d) s.daily = { key: d, list: make(d, false) };
  if (s.weekly.key !== w) s.weekly = { key: w, list: make(w, true) };
};

const MAXED = new Set(['bestCombo', 'score']);
/** Folds what happened since the last call into the save. `prev` is mutated to the current run stats. */
export const absorb = (s: SaveData, run: RunStats, prev: Partial<RunStats>): Trophy[] => {
  for (const k of ['smashed', 'enemies', 'bosses', 'sells', 'secrets', 'airtime', 'deaths', 'tier4', 'time', 'coins', 'levels', 'bestCombo', 'score'] as (keyof Totals & keyof RunStats)[]) {
    const now = run[k] as number, before = (prev[k] as number | undefined) ?? 0, max = MAXED.has(k);
    if (max) s.totals[k] = Math.max(s.totals[k], now); else s.totals[k] += Math.max(0, now - before);
    for (const l of [s.daily.list, s.weekly.list]) for (const m of l) if (m.k === k) m.v = max ? Math.max(m.v, now) : m.v + Math.max(0, now - before);
    (prev as Record<string, number>)[k] = now;
  }
  const won = TROPHIES.filter((t) => !s.trophies.includes(t.id) && t.v(s) >= t.n);
  for (const t of won) { s.trophies.push(t.id); s.ducks += t.ducks; }
  return won;
};
export const claim = (s: SaveData, m: Mission): boolean => { if (m.got || m.v < m.n) return false; m.got = true; s.ducks += m.d; return true; };

export const dailyConfig = (unlocked: number, now = new Date()): { world: number; seed: number; mods: Mods; keys: string[]; goal: number } => {
  const r = new Rng(hash('run' + dayKey(now))), keys = ['giant', 'lowgrav', 'ice', 'fast', 'boomy', 'coins'];
  const a = keys.splice(r.int(0, 5), 1)[0], b = keys.splice(r.int(0, 4), 1)[0];
  return { world: Math.min(unlocked, r.int(0, WORLDS.length - 1)), seed: hash(dayKey(now)) % 100000, mods: { [a]: true, [b]: true }, keys: [a, b], goal: 6000 };
};
