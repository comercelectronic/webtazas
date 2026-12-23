/** Every tunable number of the economy and game feel lives here. */

export const MAX_LEVEL = 100;

export const BAL = {
  /** Power grows geometrically: this is what turns walls into confetti. */
  powerBase: 10,
  powerGrowth: 1.115,

  /** Object tiers 0..5: hit points relative to the power expected on entering the world. */
  tierHp: [0.35, 0.85, 1.7, 3.4, 7.5, 18],
  /** XP and coins relative to the world value. */
  tierReward: [1, 2, 4.5, 10, 26, 80],

  /** Value of "one small thing" in each world. */
  worldValue: [1, 2.6, 6, 13, 28, 60, 125, 260, 540, 1100],
  worldStart: [1, 8, 14, 20, 27, 35, 44, 54, 66, 80],

  /** XP per level, in units of world value. First entries shape the first minute. */
  xpFirstLevels: [14, 80, 280, 450, 600, 750, 900],
  xpBase: 1080,
  xpPerLocalLevel: 45,

  coinShare: 0.35,

  combo: {
    window: 2.8,
    steps: [
      { at: 3, mult: 1.5, key: 'combo1' },
      { at: 5, mult: 2, key: 'combo2' },
      { at: 10, mult: 2.5, key: 'combo3' },
      { at: 20, mult: 3, key: 'combo4' },
      { at: 50, mult: 4, key: 'combo5' },
      { at: 100, mult: 5, key: 'combo6' },
    ],
  },

  player: {
    baseHp: 100,
    regenDelay: 5,
    regenPerSec: 7,
    baseRadius: 1.15,
    sizeMin: 1,
    sizeGain: 1.5,
    sizeMax: 4.2,
    energyMax: 100,
    energyRegen: 11,
    energyPerSmash: 3,
    turboDrain: 34,
    turboSpeed: 1.55,
    turboPower: 1.4,
    gravity: 34,
    respawnTime: 1.6,
    invulnerable: 2.5,
  },

  /** the heap you wear: each piece adds power and costs speed; `min` pieces make a volley */
  pile: { max: 40, min: 4, power: 0.035, slow: 0.006, turn: 0.007, reach: 0.012 },
  cargo: { base: 60, sellBonus: 0.8 },
  magnetBase: 4.2,

  arena: 96,
  respawnDelay: 34,
  respawnMinDist: 48,

  boss: { hits: 24, maxHitShare: 0.07, weakMult: 3, coinReward: 260, ducks: 5 },
  enemy: { contactDamage: 9, eliteEvery: 5 },

  modes: {
    timetrialSeconds: 90,
    dailySeconds: 120,
    endlessGrowth: 1.045, // enemy hp per 10 s
  },

  prestige: { minLevel: 50, coinBonus: 0.25 },
  offlineGift: { hours: 8, value: 60 },
};

export const UPGRADES = [
  { id: 'engine', per: 0.024, base: 8, growth: 1.37 },
  { id: 'turbo', per: 0.05, base: 14, growth: 1.37 },
  { id: 'wheels', per: 0.03, base: 12, growth: 1.37 },
  { id: 'armor', per: 0.1, base: 16, growth: 1.37 },
  { id: 'impact', per: 0.05, base: 10, growth: 1.39 },
  { id: 'cargo', per: 0.14, base: 12, growth: 1.4 },
  { id: 'magnet', per: 0.1, base: 10, growth: 1.4 },
  { id: 'coins', per: 0.055, base: 22, growth: 1.41 },
  { id: 'energy', per: 0.07, base: 14, growth: 1.37 },
  { id: 'ability', per: 0.038, base: 20, growth: 1.39 },
] as const;
export type UpgradeId = (typeof UPGRADES)[number]['id'];
export const UPGRADE_MAX = 40;

export const upgradeCost = (id: UpgradeId, lvl: number): number => {
  const u = UPGRADES.find((x) => x.id === id)!;
  return Math.round(u.base * Math.pow(u.growth, lvl));
};

export const powerAt = (level: number): number => BAL.powerBase * Math.pow(BAL.powerGrowth, level - 1);

export const worldOfLevel = (level: number): number => {
  let w = 0;
  for (let i = 0; i < BAL.worldStart.length; i++) if (level >= BAL.worldStart[i]) w = i;
  return w;
};
export const worldEnd = (w: number): number => BAL.worldStart[w + 1] ?? MAX_LEVEL;

export const xpNeed = (level: number): number => {
  const w = worldOfLevel(level);
  const local = level - BAL.worldStart[w];
  const units = BAL.xpFirstLevels[level - 1] ?? BAL.xpBase + local * BAL.xpPerLocalLevel;
  return Math.round(BAL.worldValue[w] * units);
};

/** Visual and physical size inside a world: tiny on arrival, a menace on departure. */
export const sizeAt = (level: number, world: number): number => {
  const s = BAL.worldStart[world];
  const t = (level - s) / (worldEnd(world) - s);
  return Math.max(BAL.player.sizeMin, Math.min(BAL.player.sizeMax, 1 + BAL.player.sizeGain * t));
};
