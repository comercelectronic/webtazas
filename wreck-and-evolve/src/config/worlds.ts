export type Mechanic = 'ramps' | 'geysers' | 'traffic' | 'domino' | 'conveyor' | 'tornado' | 'boost' | 'ice' | 'lava' | 'lowgrav';

export type Objective =
  | { t: 'smash'; id: string; n: number }
  | { t: 'tier'; n: number; tier: number }
  | { t: 'any'; n: number }
  | { t: 'combo'; n: number }
  | { t: 'sell'; n: number }
  | { t: 'enemy'; n: number }
  | { t: 'mech'; n: number }
  | { t: 'level'; n: number };

export interface WorldDef {
  id: string;
  layout: 'scatter' | 'grid';
  mech: Mechanic;
  /** object id → how many */
  mix: Record<string, number>;
  /** ids used to dress the border */
  border: string;
  sky: [number, number];
  fog: number;
  ground: { base: string; alt: string; line: string; pattern: 'planks' | 'grass' | 'asphalt' | 'plates' | 'sand' | 'neon' | 'snow' | 'ash' | 'moon' };
  sun: number; ambient: number; intensity: number;
  dust: number;
  objectives: Objective[];
  boss: string;
  music: { bpm: number; root: number; scale: number[]; lead: OscillatorType };
}

const MAJ = [0, 2, 4, 7, 9], MIN = [0, 3, 5, 7, 10], PHR = [0, 1, 4, 5, 7], LYD = [0, 2, 4, 6, 7, 11];

export const WORLDS: WorldDef[] = [
  { id: 'bedroom', layout: 'scatter', mech: 'ramps', mix: { block: 70, crayon: 44, duckling: 34, sock: 26, domino: 60, mug: 24, robot: 20, books: 18, piggy: 8, lamp: 12, chair: 9, dollhouse: 6, nightstand: 5, wardrobe: 2 }, border: 'nightstand', sky: [0xffd9a8, 0xff9e7a], fog: 0xffe4cc, ground: { base: '#d9935a', alt: '#cf8649', line: '#a9642f', pattern: 'planks' }, sun: 0xfff0cf, ambient: 0xffc6a8, intensity: 2.5, dust: 0xffe2c0, objectives: [{ t: 'any', n: 25 }, { t: 'sell', n: 1 }, { t: 'smash', id: 'chair', n: 3 }, { t: 'level', n: 6 }], boss: 'vacuum', music: { bpm: 126, root: 48, scale: MAJ, lead: 'square' } },
  { id: 'backyard', layout: 'scatter', mech: 'geysers', mix: { gnome: 60, flamingo: 40, pot: 44, chicken: 18, wateringcan: 28, birdhouse: 22, bbq: 18, lawnchair: 20, pumpkin: 26, tree: 20, doghouse: 8, shed: 5, greenhouse: 2 }, border: 'tree', sky: [0x5cc8ff, 0xc8f4ff], fog: 0xb4ecff, ground: { base: '#76c858', alt: '#68ba4c', line: '#58b03a', pattern: 'grass' }, sun: 0xfff6d8, ambient: 0xb8e8ff, intensity: 2.7, dust: 0xe8ffd0, objectives: [{ t: 'smash', id: 'gnome', n: 20 }, { t: 'mech', n: 3 }, { t: 'smash', id: 'bbq', n: 5 }, { t: 'level', n: 11 }], boss: 'digger', music: { bpm: 130, root: 50, scale: MAJ, lead: 'triangle' } },
  { id: 'suburbs', layout: 'grid', mech: 'traffic', mix: { cone: 56, mailbox: 44, trash: 44, hydrant: 26, cow: 14, hedge: 38, streetlamp: 26, car: 26, icecream: 7, house: 16, watertower: 2 }, border: 'house', sky: [0x4a9cff, 0xffe0c0], fog: 0xd8e4ff, ground: { base: '#8fd86a', alt: '#83cc5e', line: '#6fb84c', pattern: 'grass' }, sun: 0xffe8c0, ambient: 0xc0d0ff, intensity: 2.7, dust: 0xffffff, objectives: [{ t: 'smash', id: 'car', n: 10 }, { t: 'combo', n: 20 }, { t: 'smash', id: 'house', n: 4 }, { t: 'level', n: 18 }], boss: 'shredder', music: { bpm: 132, root: 45, scale: MAJ, lead: 'square' } },
  { id: 'downtown', layout: 'grid', mech: 'domino', mix: { meter: 56, pigeon: 34, trash: 30, phonebooth: 26, newsstand: 26, taxi: 22, hotdog: 16, bus: 8, billboard: 14, donutshop: 10, office: 22, skyscraper: 5 }, border: 'office', sky: [0x6a5cff, 0xffb0a0], fog: 0xe0b8d8, ground: { base: '#b9bfd6', alt: '#aeb4cc', line: '#969cb8', pattern: 'plates' }, sun: 0xffd8b0, ambient: 0xb8b0ff, intensity: 2.6, dust: 0xf0f0ff, objectives: [{ t: 'smash', id: 'taxi', n: 12 }, { t: 'mech', n: 12 }, { t: 'enemy', n: 6 }, { t: 'level', n: 24 }], boss: 'fortress', music: { bpm: 122, root: 43, scale: MIN, lead: 'sawtooth' } },
  { id: 'industrial', layout: 'scatter', mech: 'conveyor', mix: { crate: 60, barrel: 50, pallet: 40, forklift: 14, pipes: 30, container: 34, silo: 9, crane: 8, chimney: 6, factory: 2 }, border: 'container', sky: [0x8a7a9c, 0xffc890], fog: 0xe8b890, ground: { base: '#9a8f94', alt: '#8f848a', line: '#756a72', pattern: 'plates' }, sun: 0xffc890, ambient: 0xb0a0c8, intensity: 2.6, dust: 0xe0d0c0, objectives: [{ t: 'smash', id: 'barrel', n: 25 }, { t: 'mech', n: 5 }, { t: 'smash', id: 'silo', n: 4 }, { t: 'level', n: 31 }], boss: 'hrbot', music: { bpm: 118, root: 41, scale: MIN, lead: 'sawtooth' } },
  { id: 'desert', layout: 'scatter', mech: 'tornado', mix: { cactus: 62, skull: 40, tumbleweed: 22, roadsign: 26, bigcactus: 32, rv: 18, motelsign: 14, ufo: 8, dino: 8, gasstation: 5, bigtoaster: 2 }, border: 'bigcactus', sky: [0x2a9cec, 0xbfe8f2], fog: 0xffe2c4, ground: { base: '#f2b878', alt: '#e8a868', line: '#d09c4c', pattern: 'sand' }, sun: 0xfff0c0, ambient: 0xffd8b0, intensity: 2.9, dust: 0xffe0a0, objectives: [{ t: 'smash', id: 'ufo', n: 4 }, { t: 'mech', n: 3 }, { t: 'sell', n: 4 }, { t: 'level', n: 40 }], boss: 'cactusking', music: { bpm: 120, root: 40, scale: PHR, lead: 'square' } },
  { id: 'neon', layout: 'grid', mech: 'boost', mix: { holocone: 60, robodog: 22, noodles: 50, arcade: 34, vending: 34, hovercar: 22, speaker: 22, catsign: 12, neontower: 20, discoball: 3 }, border: 'neontower', sky: [0x1a0c4a, 0xd02a9a], fog: 0x6a1f8c, ground: { base: '#2a1c5c', alt: '#251852', line: '#18e0f0', pattern: 'neon' }, sun: 0xd0b8ff, ambient: 0xa060ff, intensity: 2.6, dust: 0xff9af0, objectives: [{ t: 'mech', n: 12 }, { t: 'smash', id: 'catsign', n: 5 }, { t: 'combo', n: 50 }, { t: 'level', n: 50 }], boss: 'djball', music: { bpm: 136, root: 45, scale: MIN, lead: 'sawtooth' } },
  { id: 'frozen', layout: 'scatter', mech: 'ice', mix: { snowman: 60, penguin: 26, icecube: 50, pine: 46, sled: 24, fridge: 22, igloo: 18, mammoth: 10, icecastle: 6, giantcone: 2 }, border: 'pine', sky: [0x6ac0f0, 0xf0faff], fog: 0xe0f4ff, ground: { base: '#dcf2fc', alt: '#cdeaf8', line: '#a8d8f0', pattern: 'snow' }, sun: 0xffffff, ambient: 0xb0dcff, intensity: 2.4, dust: 0xffffff, objectives: [{ t: 'smash', id: 'snowman', n: 30 }, { t: 'mech', n: 20 }, { t: 'smash', id: 'mammoth', n: 5 }, { t: 'level', n: 61 }], boss: 'penguin', music: { bpm: 128, root: 48, scale: LYD, lead: 'triangle' } },
  { id: 'volcano', layout: 'scatter', mech: 'lava', mix: { tiki: 56, coconut: 50, crab: 24, palm: 42, lavalamp: 26, moai: 26, hut: 16, banana: 9, trex: 7, temple: 6, minivolcano: 3 }, border: 'moai', sky: [0x4a1f78, 0xff7a6a], fog: 0xe8787a, ground: { base: '#7a5a64', alt: '#6e505a', line: '#5a404c', pattern: 'ash' }, sun: 0xffd8b0, ambient: 0xc8a0e8, intensity: 2.8, dust: 0xffb080, objectives: [{ t: 'smash', id: 'moai', n: 10 }, { t: 'mech', n: 2 }, { t: 'smash', id: 'trex', n: 5 }, { t: 'level', n: 74 }], boss: 'volcanolegs', music: { bpm: 134, root: 41, scale: PHR, lead: 'sawtooth' } },
  { id: 'orbital', layout: 'scatter', mech: 'lowgrav', mix: { o2: 44, spacecow: 24, alienplant: 50, satellite: 32, rover: 16, cabinet: 40, cheese: 20, dome: 10, dish: 10, rocket: 6, ministry: 3 }, border: 'satellite', sky: [0x0c0828, 0x4a3a9c], fog: 0x3a2c7c, ground: { base: '#b0b0cc', alt: '#a6a6c4', line: '#8888ac', pattern: 'moon' }, sun: 0xffffff, ambient: 0x9088e0, intensity: 2.7, dust: 0xe0e0ff, objectives: [{ t: 'smash', id: 'cabinet', n: 25 }, { t: 'mech', n: 6 }, { t: 'smash', id: 'ministry', n: 2 }, { t: 'level', n: 90 }], boss: 'machine', music: { bpm: 124, root: 43, scale: LYD, lead: 'square' } },
];

export type EnemyId = 'chaser' | 'rammer' | 'defender' | 'collector' | 'drone' | 'guardian';
export interface EnemyDef { id: EnemyId; hp: number; speed: number; r: number; dmg: number; fromWorld: number; reward: number }
/** Ministry cleaning staff. hp is relative to the power of the moment. */
export const ENEMIES: EnemyDef[] = [
  { id: 'chaser', hp: 0.9, speed: 15, r: 1.2, dmg: 1, fromWorld: 0, reward: 6 },
  { id: 'collector', hp: 1.4, speed: 17, r: 1.3, dmg: 0, fromWorld: 0, reward: 16 },
  { id: 'rammer', hp: 1.6, speed: 12, r: 1.5, dmg: 1.8, fromWorld: 1, reward: 9 },
  { id: 'defender', hp: 1.8, speed: 10, r: 1.6, dmg: 1.1, fromWorld: 2, reward: 11 },
  { id: 'drone', hp: 0.7, speed: 14, r: 1.1, dmg: 1.1, fromWorld: 3, reward: 9 },
  { id: 'guardian', hp: 5, speed: 9, r: 2.4, dmg: 2.2, fromWorld: 4, reward: 34 },
];
export const enemyDef = (id: EnemyId): EnemyDef => ENEMIES.find((e) => e.id === id)!;

export type BossAttack = 'charge' | 'slam' | 'lob' | 'summon' | 'suck' | 'spin';
export interface BossDef { id: string; r: number; speed: number; attacks: BossAttack[][]; color: number }
export const BOSSES: Record<string, BossDef> = {
  vacuum: { id: 'vacuum', r: 3.4, speed: 9, attacks: [['charge'], ['charge', 'suck'], ['suck', 'charge', 'lob']], color: 0xf23b4b },
  digger: { id: 'digger', r: 4, speed: 8, attacks: [['slam'], ['slam', 'lob'], ['charge', 'slam', 'lob']], color: 0xffb81f },
  shredder: { id: 'shredder', r: 4, speed: 11, attacks: [['charge'], ['charge', 'summon'], ['charge', 'charge', 'lob']], color: 0x4cc94a },
  fortress: { id: 'fortress', r: 5, speed: 6, attacks: [['lob'], ['lob', 'summon'], ['lob', 'spin', 'summon']], color: 0x8a94a8 },
  hrbot: { id: 'hrbot', r: 4.2, speed: 9, attacks: [['summon', 'slam'], ['lob', 'slam'], ['spin', 'summon', 'slam']], color: 0x2f8dff },
  cactusking: { id: 'cactusking', r: 4, speed: 9, attacks: [['lob', 'slam'], ['spin', 'lob'], ['spin', 'charge', 'lob']], color: 0x3aa83a },
  djball: { id: 'djball', r: 4.4, speed: 12, attacks: [['spin'], ['spin', 'slam'], ['spin', 'charge', 'slam']], color: 0xff3df0 },
  penguin: { id: 'penguin', r: 4.4, speed: 12, attacks: [['charge', 'lob'], ['charge', 'slam'], ['charge', 'charge', 'summon']], color: 0x2a2140 },
  volcanolegs: { id: 'volcanolegs', r: 5, speed: 9, attacks: [['lob', 'slam'], ['lob', 'suck'], ['lob', 'spin', 'slam']], color: 0xff5a1f },
  machine: { id: 'machine', r: 5.4, speed: 9, attacks: [['summon', 'lob'], ['charge', 'suck', 'lob'], ['spin', 'slam', 'lob', 'charge']], color: 0x8a3ffc },
};
