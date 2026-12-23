/** Thirteen vehicles, every one of them named far too literally. */
export type AbilityId =
  | 'hop' | 'dash' | 'wave' | 'hammer' | 'magnet' | 'giant' | 'shield'
  | 'thrusters' | 'lowgrav' | 'multi' | 'shred' | 'caffeine' | 'worldbreak';

export interface AbilityDef { id: AbilityId; dur: number; cd: number; color: number }

export const ABILITIES: Record<AbilityId, AbilityDef> = {
  hop: { id: 'hop', dur: 0, cd: 2.4, color: 0xffd21f },
  dash: { id: 'dash', dur: 0.7, cd: 4.5, color: 0xff7a1a },
  wave: { id: 'wave', dur: 0, cd: 6, color: 0x3fc8ff },
  hammer: { id: 'hammer', dur: 0, cd: 4, color: 0xff4d5e },
  magnet: { id: 'magnet', dur: 7, cd: 14, color: 0xd061ff },
  giant: { id: 'giant', dur: 6, cd: 18, color: 0x6fe04a },
  shield: { id: 'shield', dur: 6, cd: 15, color: 0x7fb4ff },
  thrusters: { id: 'thrusters', dur: 1.6, cd: 8, color: 0xffa531 },
  lowgrav: { id: 'lowgrav', dur: 6, cd: 13, color: 0x55f0e0 },
  multi: { id: 'multi', dur: 8, cd: 18, color: 0xffe14a },
  shred: { id: 'shred', dur: 7, cd: 15, color: 0xb8c4ff },
  caffeine: { id: 'caffeine', dur: 8, cd: 16, color: 0xc98a4b },
  worldbreak: { id: 'worldbreak', dur: 7, cd: 20, color: 0xff5df0 },
};

export interface VehicleDef {
  id: string;
  level: number;
  speed: number; accel: number; turn: number; grip: number;
  mass: number; impact: number; res: number; size: number; cargo: number;
  ability: AbilityId;
  engine: { freq: number; type: OscillatorType; wobble: number };
  turboColor: number;
  paint: number;
  /** Handling quirk. */
  trait: 'nimble' | 'drift' | 'splash' | 'punchy' | 'bouncy' | 'heavy' | 'plow' | 'walker' | 'roller' | 'float';
}

const v = (
  id: string, level: number,
  speed: number, accel: number, turn: number, grip: number,
  mass: number, impact: number, res: number, size: number, cargo: number,
  ability: AbilityId, trait: VehicleDef['trait'],
  freq: number, type: OscillatorType, wobble: number, turboColor: number, paint: number,
): VehicleDef => ({ id, level, speed, accel, turn, grip, mass, impact, res, size, cargo, ability, trait, engine: { freq, type, wobble }, turboColor, paint });

export const VEHICLES: VehicleDef[] = [
  //  id        lvl  spd acc turn grip mass impact res size cargo
  v('racer', 1, 22, 26, 3.4, 9, 1, 1, 1, 1, 1, 'hop', 'nimble', 120, 'square', 14, 0xffc21f, 0xf0283c),
  v('kart', 3, 26, 30, 3.3, 3.2, 1.2, 1.08, 1, 1.05, 1.3, 'dash', 'drift', 95, 'sawtooth', 5, 0xffffff, 0xff3b3b),
  v('buggy', 5, 25, 30, 3.0, 6, 1.6, 1.15, 1.2, 1.1, 1.2, 'wave', 'splash', 80, 'sawtooth', 9, 0x3fc8ff, 0x2f8dff),
  v('muscle', 8, 30, 36, 2.8, 5, 2, 1.28, 1.2, 1.1, 1.1, 'hammer', 'punchy', 58, 'sawtooth', 4, 0xff5a1f, 0xff7a1a),
  v('sofa', 12, 27, 28, 2.9, 5.5, 2.4, 1.3, 1.5, 1.2, 2.2, 'magnet', 'bouncy', 66, 'triangle', 8, 0xd061ff, 0x8a3ffc),
  v('monster', 16, 29, 30, 2.8, 7, 3.5, 1.42, 1.6, 1.25, 1.5, 'giant', 'bouncy', 46, 'sawtooth', 10, 0x6fe04a, 0x57c93a),
  v('dozer', 20, 24, 24, 2.6, 12, 5, 1.7, 2, 1.3, 1.8, 'shield', 'plow', 38, 'square', 4, 0x9fc8ff, 0xffb81f),
  v('toaster', 25, 28, 30, 2.8, 8, 4.5, 1.6, 2.2, 1.25, 1.5, 'thrusters', 'heavy', 52, 'square', 12, 0xffa531, 0xb9c6d6),
  v('tank', 30, 26, 26, 3.4, 12, 6, 1.8, 2.2, 1.35, 2.4, 'lowgrav', 'heavy', 34, 'sawtooth', 7, 0x55f0e0, 0x1fb6c9),
  v('duck', 40, 34, 40, 3.2, 4, 4, 1.7, 1.8, 1.3, 1.6, 'multi', 'float', 140, 'triangle', 22, 0xff3df0, 0xffd21f),
  v('titan', 50, 28, 40, 4.4, 14, 8, 2.05, 2.6, 1.4, 2, 'shred', 'walker', 30, 'square', 16, 0xb8c4ff, 0xf2f5fb),
  v('coffee', 75, 33, 36, 3.2, 8, 9, 2.2, 2.8, 1.45, 2.4, 'caffeine', 'heavy', 28, 'sawtooth', 24, 0xffb36b, 0xc9302f),
  v('planet', 100, 32, 34, 3.4, 6, 20, 2.6, 3.2, 1.6, 3, 'worldbreak', 'roller', 22, 'sawtooth', 3, 0xff5df0, 0x2f8dff),
];

export const vehicleById = (id: string): VehicleDef => VEHICLES.find((x) => x.id === id) ?? VEHICLES[0];
/** Newest vehicle whose unlock level has been reached. */
export const bestVehicleAt = (level: number): VehicleDef => {
  let r = VEHICLES[0];
  for (const x of VEHICLES) if (level >= x.level) r = x;
  return r;
};
export const nextVehicleAfter = (level: number): VehicleDef | undefined => VEHICLES.find((x) => x.level > level);
