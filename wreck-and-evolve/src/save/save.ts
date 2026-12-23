import { UPGRADE_MAX, UPGRADES, type UpgradeId } from '../config/balance';
import { VEHICLES } from '../config/vehicles';
import { WORLDS } from '../config/worlds';
import type { Cosmetics } from '../graphics/vehicles';
import type { Profile } from '../sim/types';

export interface Store { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }
export interface Mission { k: string; n: number; v: number; got: boolean; d: number }
export interface Totals { smashed: number; enemies: number; bosses: number; sells: number; secrets: number; bestCombo: number; airtime: number; deaths: number; tier4: number; time: number; runs: number; coins: number; levels: number; score: number }
export interface SaveData {
  v: number; prof: Profile;
  objective: number[]; cleared: boolean[]; secrets: number[];
  ducks: number; owned: string[]; cos: Cosmetics;
  totals: Totals; trophies: string[];
  daily: { key: string; list: Mission[] }; weekly: { key: string; list: Mission[] };
  best: Record<string, number>; dailyRun: { key: string; score: number; done: boolean };
  battles: number; wins: number; hints: string[]; lastSeen: number;
  settings: { music: number; sfx: number; quality: 'auto' | 'low' | 'medium' | 'high'; motion: boolean; assist: boolean; autoGas: boolean; sens: number; lang: string };
}
const KEY = 'wreck-evolve', BACKUP = KEY + '-backup', VERSION = 1;

export const freshProfile = (): Profile => ({ level: 1, xp: 0, coins: 0, vehicle: 'racer', prestige: 0, upgrades: Object.fromEntries(UPGRADES.map((u) => [u.id, 0])) as Record<UpgradeId, number> });
export const fresh = (): SaveData => ({
  v: VERSION, prof: freshProfile(),
  objective: WORLDS.map(() => 0), cleared: WORLDS.map(() => false), secrets: WORLDS.map(() => 0),
  ducks: 0, owned: [], cos: { paint: 'stock', wheels: 'stock', topper: 'none', spoiler: 'none', sticker: 'none', trail: 'none', fx: 'none' },
  totals: { smashed: 0, enemies: 0, bosses: 0, sells: 0, secrets: 0, bestCombo: 0, airtime: 0, deaths: 0, tier4: 0, time: 0, runs: 0, coins: 0, levels: 0, score: 0 }, trophies: [],
  daily: { key: '', list: [] }, weekly: { key: '', list: [] }, best: {}, dailyRun: { key: '', score: 0, done: false }, battles: 0, wins: 0, hints: [], lastSeen: 0,
  settings: { music: 0.6, sfx: 0.9, quality: 'auto', motion: false, assist: true, autoGas: true, sens: 1, lang: '' },
});

const num = (v: unknown, d: number, lo = 0, hi = 1e15): number => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
/** Accepts anything, returns a valid save: unknown keys are dropped, broken values replaced. */
export const sanitize = (raw: unknown): SaveData | null => {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<SaveData>, f = fresh();
  if (typeof r.v !== 'number' || !r.prof || typeof r.prof !== 'object') return null;
  const p = f.prof;
  p.level = Math.floor(num(r.prof.level, 1, 1, 100)); p.xp = num(r.prof.xp, 0); p.coins = Math.floor(num(r.prof.coins, 0)); p.prestige = Math.floor(num(r.prof.prestige, 0, 0, 999));
  for (const u of UPGRADES) p.upgrades[u.id] = Math.floor(num(r.prof.upgrades?.[u.id], 0, 0, UPGRADE_MAX));
  const v = VEHICLES.find((x) => x.id === r.prof!.vehicle); p.vehicle = v && v.level <= p.level ? v.id : 'racer';
  f.objective = f.objective.map((_, i) => Math.floor(num(r.objective?.[i], 0, 0, 4))); f.cleared = f.cleared.map((_, i) => r.cleared?.[i] === true); f.secrets = f.secrets.map((_, i) => Math.floor(num(r.secrets?.[i], 0, 0, 7)));
  f.ducks = Math.floor(num(r.ducks, 0));
  const strs = (a: unknown): string[] => (Array.isArray(a) ? [...new Set(a.filter((x): x is string => typeof x === 'string'))] : []);
  f.owned = strs(r.owned); f.trophies = strs(r.trophies); f.hints = strs(r.hints);
  for (const k of Object.keys(f.cos) as (keyof Cosmetics)[]) if (typeof r.cos?.[k] === 'string') f.cos[k] = r.cos[k];
  for (const k of Object.keys(f.totals) as (keyof Totals)[]) f.totals[k] = num(r.totals?.[k], 0);
  for (const k of ['daily', 'weekly'] as const) { const q = r[k]; if (q && typeof q.key === 'string' && Array.isArray(q.list)) f[k] = { key: q.key, list: q.list.filter((m) => m && typeof m.k === 'string').map((m) => ({ k: m.k, n: num(m.n, 1, 1), v: num(m.v, 0), got: m.got === true, d: num(m.d, 1, 0, 50) })) }; }
  if (r.best && typeof r.best === 'object') for (const [k, b] of Object.entries(r.best)) f.best[k] = num(b, 0);
  if (r.dailyRun && typeof r.dailyRun.key === 'string') f.dailyRun = { key: r.dailyRun.key, score: num(r.dailyRun.score, 0), done: r.dailyRun.done === true };
  f.lastSeen = num(r.lastSeen, 0); f.battles = Math.floor(num(r.battles, 0)); f.wins = Math.floor(num(r.wins, 0, 0, f.battles));
  const s = r.settings; if (s) { f.settings = { music: num(s.music, 0.6, 0, 1), sfx: num(s.sfx, 0.9, 0, 1), quality: ['auto', 'low', 'medium', 'high'].includes(s.quality) ? s.quality : 'auto', motion: s.motion === true, assist: s.assist !== false, autoGas: s.autoGas !== false, sens: num(s.sens, 1, 0.5, 1.6), lang: typeof s.lang === 'string' ? s.lang : '' }; }
  return f;
};

export class SaveSystem {
  data: SaveData = fresh(); isNew = true;
  constructor(private store: Store | null) { this.load(); }
  private load(): void {
    for (const k of [KEY, BACKUP]) {
      try { const s = this.store?.getItem(k); if (!s) continue; const d = sanitize(JSON.parse(s)); if (d) { this.data = d; this.isNew = false; return; } } catch { /* try the backup */ }
    }
  }
  write(): void {
    if (!this.store) return;
    try {
      this.data.lastSeen = Date.now();
      const s = JSON.stringify(this.data), old = this.store.getItem(KEY);
      if (old && old !== s) this.store.setItem(BACKUP, old);
      this.store.setItem(KEY, s);
    } catch { /* private mode or quota: the game keeps running in memory */ }
  }
  erase(): void { const s = this.data.settings; this.data = fresh(); this.data.settings = s; try { this.store?.removeItem(KEY); this.store?.removeItem(BACKUP); } catch { /* ignore */ } this.write(); }
}
