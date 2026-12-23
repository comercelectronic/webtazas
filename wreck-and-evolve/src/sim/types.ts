import type { UpgradeId } from '../config/balance';
import type { AbilityId } from '../config/vehicles';
import type { BossAttack, BossDef, EnemyDef } from '../config/worlds';

export type Mode = 'campaign' | 'free' | 'timetrial' | 'survival' | 'daily' | 'endless' | 'battle';

export interface Mods { giant?: boolean; lowgrav?: boolean; ice?: boolean; fast?: boolean; boomy?: boolean; coins?: boolean }

export interface RunConfig { mode: Mode; world: number; seed: number; time?: number; mods?: Mods; scoreGoal?: number; cleared?: boolean; objective?: number; skill?: number }

/** The part of the save the simulation reads and writes. */
export interface Profile {
  level: number; xp: number; coins: number;
  upgrades: Record<UpgradeId, number>;
  vehicle: string;
  prestige: number;
}

export interface Input { steer: number; throttle: number; turbo: boolean; ability: boolean; recover: boolean }

export type ObjState = 'up' | 'punt' | 'shatter' | 'collapse' | 'topple' | 'gone';
export interface Obj {
  def: number; x: number; y: number; z: number; rot: number; sc: number;
  hp: number; maxHp: number; state: ObjState; t: number;
  dx: number; dz: number; vy: number; spin: number; shake: number; cd: number;
  heading: number; think: number; cell: number;
}

export type Zone =
  | { t: 'ramp'; x: number; z: number; dir: number; hl: number; hw: number; h: number }
  | { t: 'spring' | 'geyser' | 'mud' | 'lava' | 'warp'; x: number; z: number; r: number; cd: number; to?: number }
  | { t: 'conveyor' | 'boost'; x: number; z: number; dir: number; hl: number; hw: number; cd: number }
  | { t: 'tornado'; x: number; z: number; r: number; a: number; cd: number };

export interface Pickup { x: number; y: number; z: number; vx: number; vy: number; vz: number; value: number; t: number; kind: 'coin' | 'secret' | 'heart'; on: boolean; id: number }

export interface Enemy {
  id: number; def: EnemyDef; x: number; y: number; z: number; vx: number; vz: number; heading: number;
  hp: number; maxHp: number; st: 'move' | 'aim' | 'dash' | 'stun'; t: number; cd: number; elite: boolean; sc: number; loot: number; hitCd: number;
}

export interface Boss {
  def: BossDef; x: number; y: number; z: number; vx: number; vz: number; heading: number; hp: number; maxHp: number;
  st: 'intro' | 'chase' | 'tell' | 'act' | 'dizzy' | 'dying'; t: number; atk: BossAttack; n: number; hitCd: number; phase: number; r: number; dirX: number; dirZ: number;
}

/** Something you broke that is now part of you. Direction on the shell, layer, spin and size, all in hero radii. */
export interface Stuck { def: number; dx: number; dy: number; dz: number; shell: number; rx: number; ry: number; rz: number; s: number; t: number }
/** ...and is now somebody else's problem. */
export interface Junk { def: number; sx: number; sy: number; sz: number; x: number; z: number; t: number; T: number; s: number; dmg: number; spin: number; by: number }

export interface Shot { x: number; z: number; sx: number; sz: number; t: number; T: number; r: number; dmg: number; kind: 'boss' | 'meteor' }

/** One flat event shape: cheap to emit, easy to consume from view, audio, UI and tests. */
export interface Ev {
  t:
    | 'smash' | 'clank' | 'coin' | 'secret' | 'heart' | 'combo' | 'comboEnd' | 'level' | 'evolve' | 'ability' | 'land' | 'stomp' | 'boom' | 'topple'
    | 'spring' | 'geyser' | 'warp' | 'boost' | 'tornado' | 'hurt' | 'wreck' | 'respawn' | 'sell' | 'cargoFull' | 'objective' | 'bossIn' | 'bossTell' | 'bossAct'
    | 'bossDizzy' | 'bossPhase' | 'bossHit' | 'bossDown' | 'enemyIn' | 'enemyDown' | 'enemyHit' | 'shot' | 'wave' | 'end' | 'wall' | 'afford' | 'erupt' | 'quack' | 'abilityEnd' | 'stick' | 'launch' | 'fire' | 'junk' | 'drop' | 'storm' | 'elim' | 'dmg' | 'clash' | 'crown';
  x?: number; y?: number; z?: number; n?: number; v?: number; r?: number; k?: string; o?: Obj; ab?: AbilityId; big?: boolean;
}

export interface RunStats {
  time: number; score: number; smashed: number; coins: number; bestCombo: number; enemies: number; bosses: number; sells: number; secrets: number;
  byObj: Record<string, number>; mech: number; airtime: number; deaths: number; levels: number; topSpeed: number; tier4: number; bestPile: number;
}
