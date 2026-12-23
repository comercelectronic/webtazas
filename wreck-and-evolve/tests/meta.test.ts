import { describe, expect, it } from 'vitest';
import { TROPHIES } from '../src/config/meta';
import { OBJECTS } from '../src/config/objects';
import { VEHICLES } from '../src/config/vehicles';
import { WORLDS } from '../src/config/worlds';
import { allKeys, setLang, tr } from '../src/localization/i18n';
import { absorb, claim, dailyConfig, refreshMissions } from '../src/progression/missions';
import { fresh, sanitize, SaveSystem, type Store } from '../src/save/save';
import { Sim } from '../src/sim/sim';

const mem = (): Store & { m: Map<string, string> } => { const m = new Map<string, string>(); return { m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) }; };

describe('save', () => {
  it('round-trips', () => { const s = mem(), a = new SaveSystem(s); a.data.prof.level = 12; a.data.prof.upgrades.engine = 38; a.data.ducks = 7; a.write(); const b = new SaveSystem(s); expect(b.isNew).toBe(false); expect(b.data.prof.level).toBe(12); expect(b.data.prof.upgrades.engine).toBe(38); expect(b.data.ducks).toBe(7); });
  it('falls back to the backup when the main copy is corrupt', () => { const s = mem(), a = new SaveSystem(s); a.data.prof.level = 9; a.write(); a.data.prof.level = 10; a.write(); s.m.set('wreck-evolve', '{"v":1,"pro'); expect(new SaveSystem(s).data.prof.level).toBe(9); });
  it('survives nonsense', () => { for (const x of [null, 1, 'x', [], {}, { v: 1 }, { v: 1, prof: 3 }]) expect(sanitize(x)).toBeNull(); const d = sanitize({ v: 1, prof: { level: 1e9, coins: -5, xp: NaN, vehicle: 'planet', upgrades: { engine: 'a' } }, objective: 'no', owned: [1, 'paint:x', 'paint:x'] })!; expect(d.prof.level).toBe(100); expect(d.prof.coins).toBe(0); expect(d.prof.xp).toBe(0); expect(d.owned).toEqual(['paint:x']); expect(d.objective).toHaveLength(10); });
  it('cannot equip a vehicle above the level', () => { expect(sanitize({ v: 1, prof: { level: 2, vehicle: 'planet' } })!.prof.vehicle).toBe('racer'); });
  it('plays on without storage', () => { const a = new SaveSystem(null); a.write(); a.erase(); expect(a.data.prof.level).toBe(1); });
});

describe('missions and trophies', () => {
  it('counts a run once, however often it is folded in', () => { const s = fresh(); refreshMissions(s); const sim = new Sim({ mode: 'free', world: 0, seed: 1 }, s.prof), prev = {}; sim.stats.smashed = 40; absorb(s, sim.stats, prev); absorb(s, sim.stats, prev); absorb(s, sim.stats, prev); expect(s.totals.smashed).toBe(40); });
  it('pays each mission and trophy once', () => { const s = fresh(); refreshMissions(s); const m = s.daily.list[0]; expect(claim(s, m)).toBe(false); m.v = m.n; expect(claim(s, m)).toBe(true); const d = s.ducks; expect(claim(s, m)).toBe(false); expect(s.ducks).toBe(d); s.totals.smashed = 1e7; const sim = new Sim({ mode: 'free', world: 0, seed: 1 }, s.prof); const a = absorb(s, sim.stats, {}); expect(a.length).toBeGreaterThan(0); expect(absorb(s, sim.stats, {})).toHaveLength(0); });
  it('refreshes by date without touching the current list', () => { const s = fresh(), day = new Date('2027-03-04T10:00:00Z'); refreshMissions(s, day); s.daily.list[0].v = 3; refreshMissions(s, day); expect(s.daily.list[0].v).toBe(3); refreshMissions(s, new Date('2027-03-05T00:00:01Z')); expect(s.daily.list[0].v).toBe(0); expect(new Set(s.daily.list.map((m) => m.k)).size).toBe(3); });
  it('gives everybody the same daily run', () => { const t = new Date('2027-01-01T05:00:00Z'); expect(dailyConfig(9, t)).toEqual(dailyConfig(9, new Date('2027-01-01T23:00:00Z'))); });
});

describe('localisation', () => {
  it('has every string in both languages', () => { for (const l of ['en', 'es']) { setLang(l); for (const k of Object.keys(allKeys)) { expect(allKeys[k][l === 'en' ? 0 : 1], `${l}:${k}`).toBeTruthy(); expect(tr(k)).toBeTruthy(); } } });
  it('names every vehicle, ability, world, boss and mechanic', () => { for (const l of ['en', 'es']) { setLang(l); for (const v of VEHICLES) for (const k of ['v_' + v.id, 'vd_' + v.id, 'a_' + v.ability, 'ad_' + v.ability]) expect(tr(k)).not.toBe(k); for (const w of WORLDS) for (const k of ['w_' + w.id, 'wd_' + w.id, 'm_' + w.mech, 'b_' + w.boss, 'bd_' + w.boss]) expect(tr(k)).not.toBe(k); } for (const o of OBJECTS) expect(o.en && o.es).toBeTruthy(); for (const t of TROPHIES) expect(t.en[0] && t.es[1]).toBeTruthy(); });
});
